import { NextRequest, NextResponse } from "next/server";
import { PlaySessionCollection, GameCollection } from "@/utils/db";

import { auth } from "@/utils/auth";
import { redis } from "@/utils/redis";

//=================================
// CREATE PLAY SESSION(POST)
// This API route is used to create a play session for a game in the user's library
//=================================
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      gameID,
      gameName,
      coverImage,
      date,
      duration,
      notes,
      sessionType,
      mood,
      platform,
    } = body;

    // Validate required fields for the play session object like gameID, date of session, and duration
    if (!gameID || !gameName || !date || !duration) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Get the authenticated user's session
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    // If user isn't authenticated, then return specific error
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Check if the instance of the game exists and belongs to the user and in their library
    const game = await GameCollection.findOne({
      gameId: gameID, // Query as a string
      userId: userId, // Query as a string
    });

    // Check if the game is in the user's library
    if (!game) {
      return NextResponse.json(
        { error: "Game not found in user's library" },
        { status: 404 },
      );
    }

    // Create play session object
    const playSession = {
      userId,
      gameId: gameID,
      gameName,
      coverImage,
      duration,
      date,
      notes,
      sessionType,
      mood,
      platform,
    };

    // Insert the play session into the playSession collection
    const result = await PlaySessionCollection.insertOne(playSession);
    const insertedSessionId = result.insertedId;

    // Clear cache (important for dashboard + game page)
    await redis.del(`user_library:${userId}`);
    await redis.del(`play_sessions:${userId}:${gameID}`);
    await redis.del(`play_sessions:${userId}`);

    // Return the json response for a successful creation of plays session
    return NextResponse.json({
      message: "Play session added successfully",
      playSessionId: insertedSessionId,
    });
  } catch (error) {
    console.error("Error adding play session:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

//=================================
// GET PLAY SESSIONS(GET)
// This API route is used to fetch all play sessions for a game in the user's library or all play sessions for the user if no gameID is provided as a query parameter
//=================================

export async function GET(req: NextRequest) {
  try {
    // Authenticate user
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Retrieve query parameters
    const { searchParams } = new URL(req.url);

    const page = Math.max(
      1,
      parseInt(searchParams.get("page") || "1", 10) || 1,
    );

    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") || "8", 10) || 8),
    );

    const gameId = searchParams.get("gameId") || "";
    const order = searchParams.get("order") === "asc" ? 1 : -1;

    const skip = (page - 1) * limit;

    // Get the current cache version for this user
    const cacheVersion =
      (await redis.get(`play_sessions_version:${userId}`)) || "0";

    // Create a unique cache key based on the request parameters
    const cacheKey = `play_sessions:${userId}:${cacheVersion}:${gameId || "all"}:${page}:${limit}:${order}`;

    // Check Redis cache
    const cachedSessions = await redis.get(cacheKey);

    if (cachedSessions) {
      console.log("Returning cached play sessions for: ", cacheKey);
      return NextResponse.json(JSON.parse(cachedSessions));
    }

    // Build MongoDB query
    const query: Record<string, any> = {
      userId,
    };

    if (gameId) {
      query.gameId = gameId;
    }

    // Count total sessions matching the filters
    const totalSessions = await PlaySessionCollection.countDocuments(query);

    // Calculate pagination
    const totalPages = Math.ceil(totalSessions / limit);

    // Fetch paginated and sorted sessions
    const playSessions = await PlaySessionCollection.find(query)
      .sort({
        date: order,
        _id: order,
      })
      .skip(skip)
      .limit(limit)
      .toArray();

    // Construct API response
    const response = {
      sessions: playSessions,
      pagination: {
        currentPage: page,
        totalPages,
        totalSessions,
        limit,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };

    // Cache response for five minutes (300 seconds)
    await redis.set(cacheKey, JSON.stringify(response), "EX", 60 * 5);

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching play sessions:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
