import { NextRequest, NextResponse } from "next/server";
import { PlaySessionCollection } from "@/utils/db";

import { auth } from "@/utils/auth";
import { redis } from "@/utils/redis";

//=================================
// GET SESSION STATS & GAMES (GET)
// Returns:
// - List of games with recorded sessions
// - Total number of gaming sessions
// - Most played game (by session count)
// - Favorite session type
// - Total gaming time
//=================================
export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Unique cache key for this user's session statistics
    const cacheKey = `session_games:${userId}`;

    const cached = await redis.get(cacheKey);

    if (cached) {
      return NextResponse.json(JSON.parse(cached));
    }

    // -----------------------------------------
    // Games for the filter dropdown
    // -----------------------------------------
    const games = await PlaySessionCollection.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: "$gameId",
          gameName: { $first: "$gameName" },
          coverImage: { $first: "$coverImage" },
          sessionCount: { $sum: 1 },
          totalDuration: { $sum: "$duration" },
        },
      },
      {
        $project: {
          _id: 0,
          gameId: "$_id",
          gameName: 1,
          coverImage: 1,
          sessionCount: 1,
          totalDuration: 1,
        },
      },
      { $sort: { gameName: 1 } },
    ]).toArray();

    // -----------------------------------------
    // Most played game (by number of sessions)
    // -----------------------------------------
    const mostPlayed = await PlaySessionCollection.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: "$gameId",
          gameName: { $first: "$gameName" },
          coverImage: { $first: "$coverImage" },
          sessionCount: { $sum: 1 },
          totalDuration: { $sum: "$duration" },
        },
      },
      { $sort: { sessionCount: -1, totalDuration: -1 } },
      { $limit: 1 },
    ]).toArray();

    // -----------------------------------------
    // Favorite session type
    // -----------------------------------------
    const favoriteSessionType = await PlaySessionCollection.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: "$sessionType",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 1 },
    ]).toArray();

    // -----------------------------------------
    // Overall session statistics
    // -----------------------------------------
    const stats = await PlaySessionCollection.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: null,
          totalSessions: { $sum: 1 },
          totalDuration: { $sum: "$duration" },
        },
      },
    ]).toArray();

    const response = {
      games,
      mostPlayed,
      favoriteSessionType,
      totalSessions: stats[0]?.totalSessions ?? 0,
      totalDuration: stats[0]?.totalDuration ?? 0,
    };

    // Cache session data for 5 minutes
    await redis.set(cacheKey, JSON.stringify(response), "EX", 300);

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching session games and statistics:", error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
