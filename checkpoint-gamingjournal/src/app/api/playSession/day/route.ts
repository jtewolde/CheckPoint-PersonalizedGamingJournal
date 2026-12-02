import { NextRequest, NextResponse } from "next/server";
import { PlaySessionCollection } from "@/utils/db";

import { auth } from "@/utils/auth";
import { redis } from "@/utils/redis";

export async function GET(req: NextRequest) {
  try {
    // Authenticate the user.
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get the requested date from the URL.
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");

    // Validate that a date was provided.
    if (!date) {
      return NextResponse.json(
        { error: "Date parameter is required" },
        { status: 400 },
      );
    }

    // Validate YYYY-MM-DD format and actual calendar date.
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    const parsedDate = new Date(`${date}T00:00:00.000Z`);

    if (
      !datePattern.test(date) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date
    ) {
      return NextResponse.json(
        { error: "Invalid date format. Expected YYYY-MM-DD" },
        { status: 400 },
      );
    }

    // Get the current cache version for this user.
    const cacheVersion =
      (await redis.get(`play_sessions_version:${userId}`)) || "0";

    // Create a unique cache key for the user and selected date.
    const cacheKey = `daily_sessions:${userId}:${cacheVersion}:${date}`;

    // Check Redis cache.
    const cachedSessions = await redis.get(cacheKey);

    if (cachedSessions) {
      console.log("Returning cached sessions for the day: ", cacheKey);
      return NextResponse.json(JSON.parse(cachedSessions), {
        status: 200,
      });
    }

    // Retrieve sessions belonging to this user on the selected date.
    const sessions = await PlaySessionCollection.find({
      userId,
      date,
    })
      .sort({ createdAt: -1 })
      .toArray();

    // Construct API response.
    const response = {
      sessions,
      total: sessions.length,
      date,
    };

    // Cache response for five minutes (300 seconds).
    await redis.set(cacheKey, JSON.stringify(response), "EX", 60 * 5);

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("Error fetching daily sessions:", error);

    return NextResponse.json(
      { error: "Failed to fetch daily sessions" },
      { status: 500 },
    );
  }
}
