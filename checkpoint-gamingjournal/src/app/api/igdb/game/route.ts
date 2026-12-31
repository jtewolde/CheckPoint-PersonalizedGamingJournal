// API Call for getting all necessary details of a specific game with id

import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/utils/redis";

const IGDB_URL = "https://api.igdb.com/v4/games";

let cachedAccessToken: string | null = null; // Store the access token
let tokenExpirationTime: number | null = null; // Store the token expiration time (in UNIX timestamp)

async function getAccessToken() {
  const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds

  // Check if the token is still valid
  if (
    cachedAccessToken &&
    tokenExpirationTime &&
    currentTime < tokenExpirationTime
  ) {
    return cachedAccessToken; // Return the cached token if it's still valid
  }

  // Fetch a new token if the current one is expired or not available
  const res = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.IGDB_API_CLIENT_ID!,
      client_secret: process.env.IGDB_API_CLIENT_SECRET!,
      grant_type: "client_credentials",
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(`Failed to fetch access token: ${data.message}`);
  }

  // Cache the new token and its expiration time
  cachedAccessToken = data.access_token;
  tokenExpirationTime = Math.floor(Date.now() / 1000) + data.expires_in; // Current time + token lifespan

  console.log("New Access Token Fetched:", cachedAccessToken);
  return cachedAccessToken;
}

// Export for GET Method for getting details of singular game
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    console.log("game ID passed", id);

    if (!id) {
      return NextResponse.json(
        { message: "Game ID is required " },
        { status: 400 },
      );
    }

    // Create unique cache key based on game ID
    const cacheKey = `igdb_game_details:${id}`;

    // // Try to get cached data from Redis
    const cachedData = await redis.get(cacheKey);
    if (cachedData) {
      console.log("Returning cached data of game details for: ", cacheKey);
      return NextResponse.json(JSON.parse(cachedData), { status: 200 });
    }

    const accessToken = await getAccessToken();

    // -----------------------------------------------------------
    // 1. Get game information like name, rating, screenshots, etc
    // -----------------------------------------------------------

    const igdbQuery = `
      fields
        name,
        summary,
        storyline,
        first_release_date,
        version_title,
        game_type.type,
        game_status.status,

        rating,
        rating_count,
        aggregated_rating,
        aggregated_rating_count,

        genres.name,
        themes.name,
        keywords.name,

        platforms.name,
        platforms.abbreviation,
        platforms.platform_logo.url,

        game_modes.name,
        player_perspectives.name,

        multiplayer_modes.campaigncoop,
        multiplayer_modes.dropin,
        multiplayer_modes.lancoop,
        multiplayer_modes.offlinecoop,
        multiplayer_modes.offlinecoopmax,
        multiplayer_modes.offlinemax,
        multiplayer_modes.onlinecoop,
        multiplayer_modes.onlinecoopmax,
        multiplayer_modes.onlinemax,
        multiplayer_modes.splitscreen,
        multiplayer_modes.splitscreenonline,
        multiplayer_modes.platform.name,

        involved_companies.company.name,
        involved_companies.company.logo.url,
        involved_companies.developer,
        involved_companies.publisher,

        franchises.name,
        collections.name,

        game_engines.name,

        age_ratings.rating_category.rating,
        age_ratings.rating_category.organization.name,

        release_dates.human,
        release_dates.platform.name,

        cover.url,
        screenshots.url,
        artworks.url,

        videos.name,
        videos.video_id,

        similar_games.name,
        similar_games.cover.url,
        similar_games.genres.name,
        similar_games.platforms.name,
        similar_games.game_type.type,
        similar_games.total_rating,
        similar_games.first_release_date,

        collections.games.name,
        collections.games.cover.url,
        collections.games.total_rating,
        collections.games.first_release_date,
        collections.games.genres.name,
        collections.games.platforms.name,
        collections.games.game_type.type,

        websites.url,
      websites.type.type,
      websites.trusted;

      where id = ${id};
    `;

    const igdbRes = await fetch(IGDB_URL, {
      method: "POST",
      headers: {
        "Client-ID": process.env.IGDB_API_CLIENT_ID!,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "text/plain",
      },
      body: igdbQuery,
    });

    if (!igdbRes.ok) {
      const errorData = await igdbRes.text();

      console.error("IGDB API Error:", {
        status: igdbRes.status,
        message: errorData,
        query: igdbQuery,
      });
      return NextResponse.json(
        { message: "Failed to fetch game details", error: errorData },
        { status: igdbRes.status },
      );
    }

    const game = await igdbRes.json();

    if (!game || game.length === 0) {
      return NextResponse.json(
        { message: "Game not found from IGDB." },
        { status: 404 },
      );
    }

    // -----------------------------------------------------
    // 2. Get time-to-beat information for the specific game
    // -----------------------------------------------------

    const timeToBeatRes = await fetch(
      "https://api.igdb.com/v4/game_time_to_beats",
      {
        method: "POST",
        headers: {
          "Client-ID": process.env.IGDB_API_CLIENT_ID!,
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "text/plain",
        },
        body: `fields completely, count, game_id, hastily, normally; where game_id = ${id};`,
      },
    );

    let timeToBeat = null;

    if (timeToBeatRes.ok) {
      const timeToBeatData = await timeToBeatRes.json();

      if (timeToBeatData.length > 0) {
        timeToBeat = timeToBeatData[0];
      }
    } else {
      console.error(
        "Failed to fetch time-to-beat data:",
        await timeToBeatRes.text(),
      );
    }

    // ----------------------------------------------------------------------
    // 3. Combine both responses from game infomation and time to beat stats
    // 4. Cache the combined result
    // ----------------------------------------------------------------------

    const gameDetails = {
      ...game[0],
      time_to_beats: timeToBeat,
    };

    // Cache the response in Redis for 5 minutes
    await redis.set(cacheKey, JSON.stringify(gameDetails), "EX", 300);

    return NextResponse.json(gameDetails, { status: 200 });
  } catch (err: any) {
    console.error("Error", err);
    return NextResponse.json(
      { message: "Something went wrong", error: err.message },
      { status: 500 },
    );
  }
}
