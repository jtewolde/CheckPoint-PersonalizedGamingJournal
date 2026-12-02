import { NextRequest, NextResponse } from "next/server";
import { PlaySessionCollection, GameCollection } from "@/utils/db";

import { auth } from "@/utils/auth";
import { redis } from "@/utils/redis";

//=================================
// GET All PLAY SESSIONS for Heatmap(GET)
// This API route is used to fetch all play sessions for a game in the user's library or all play sessions for the user if no gameID is provided as a query parameter
//=================================
export async function GET(req: NextRequest) {
  try {
    // Get the authenticated user's session
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    // If user isn't authenticated, then return specific error
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get the gameID from the query parameters for optional filtering of play sessions by game
    const { searchParams } = new URL(req.url);
    const gameID = searchParams.get("gameId");

    // Cache key for play sessions, if the gameID is provided, then cache key is specific to that game, otherwise it's for all sessions of the user
    const cacheKey = gameID
      ? `play_sessions:${userId}:${gameID}`
      : `play_sessions:${userId}`;

    // Attempt to get play sessions from cache first
    const cachedSessions = await redis.get(cacheKey);

    if (cachedSessions) {
      return NextResponse.json(JSON.parse(cachedSessions));
    }

    // Build the query for fetching play sessions, if gameID is provided, then filter by that gameID, otherwise get all play sessions for the user
    const query: any = { userId };
    if (gameID) {
      query.gameId = gameID;
    }

    // Fetch play sessions from the database based on the query
    const playSessions = await PlaySessionCollection.find(query).toArray();

    // Cache the play sessions for future requests
    await redis.set(cacheKey, JSON.stringify(playSessions), "EX", 60 * 60); // Cache for 1 hour

    // Return json response with the play sessions
    return NextResponse.json(playSessions);
  } catch (error) {
    console.error("Error fetching play sessions:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
