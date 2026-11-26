import { NextRequest, NextResponse } from "next/server";

import { PlaySessionCollection } from "@/utils/db";
import { auth } from "@/utils/auth";
import { redis } from "@/utils/redis";

//=================================
// GET Yearly Play Session Activity
// Returns yearly statistics and daily activity for the heatmap.
//=================================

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

    // Get the requested year.
    const { searchParams } = new URL(req.url);
    const yearParam = searchParams.get("year");

    const year = yearParam ? Number(yearParam) : new Date().getFullYear();

    // Validate the year.
    if (!Number.isInteger(year) || year < 2000 || year > 9999) {
      return NextResponse.json(
        { error: "Invalid year parameter" },
        { status: 400 },
      );
    }

    // Define the yearly date boundaries.
    const startDate = `${year}-01-01`;
    const endDate = `${year + 1}-01-01`;

    // Redis cache key for this user's yearly activity.
    const cacheKey = `session_activity:${userId}:${year}`;

    // Check Redis cache.
    const cachedActivity = await redis.get(cacheKey);

    if (cachedActivity) {
      return NextResponse.json(JSON.parse(cachedActivity));
    }

    // Match sessions belonging to the authenticated user and year.
    const matchQuery = {
      userId,
      date: {
        $gte: startDate,
        $lt: endDate,
      },
    };

    // Aggregate yearly statistics and daily activity.
    const result = await PlaySessionCollection.aggregate([
      {
        $match: matchQuery,
      },
      {
        $facet: {
          // Overall yearly statistics.
          summary: [
            {
              $group: {
                _id: null,
                totalSessions: { $sum: 1 },
                totalDuration: { $sum: "$duration" },
                longestSession: { $max: "$duration" },
              },
            },
            {
              $project: {
                _id: 0,
                totalSessions: 1,
                totalDuration: 1,
                longestSession: 1,
              },
            },
          ],

          // Group sessions by calendar date.
          dailyActivity: [
            {
              $group: {
                _id: "$date",
                sessionCount: { $sum: 1 },
                totalDuration: { $sum: "$duration" },
              },
            },
            {
              $sort: {
                _id: 1,
              },
            },
            {
              $project: {
                _id: 0,
                date: "$_id",
                sessionCount: 1,
                totalDuration: 1,
              },
            },
          ],

          // Find the most played game based on total duration.
          mostPlayedGame: [
            {
              $group: {
                _id: {
                  gameId: "$gameId",
                  gameName: "$gameName",
                  coverImage: "$coverImage",
                },
                totalDuration: { $sum: "$duration" },
              },
            },
            {
              $sort: {
                totalDuration: -1,
              },
            },
            {
              $limit: 1,
            },
            {
              $project: {
                _id: 0,
                gameId: "$_id.gameId",
                gameName: "$_id.gameName",
                coverImage: "$_id.coverImage",
                totalDuration: 1,
              },
            },
          ],
        },
      },
    ]).toArray();

    // Extract aggregation results.
    const aggregation = result[0] ?? {};

    const summary = aggregation.summary?.[0] ?? {
      totalSessions: 0,
      totalDuration: 0,
      longestSession: 0,
    };

    const dailyActivity = aggregation.dailyActivity ?? [];

    const mostPlayedGame = aggregation.mostPlayedGame?.[0] ?? null;

    // Build the final response.
    const activity = {
      year,

      summary: {
        totalSessions: summary.totalSessions,
        totalDuration: summary.totalDuration,
        activeDays: dailyActivity.length,
        longestSession: summary.longestSession,
        mostPlayedGame,
      },

      dailyActivity,
    };

    // Cache the activity for five minutes.
    await redis.set(cacheKey, JSON.stringify(activity), "EX", 60 * 5);

    return NextResponse.json(activity);
  } catch (error) {
    console.error("Error fetching yearly session activity:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
