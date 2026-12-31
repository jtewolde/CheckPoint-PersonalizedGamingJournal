"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useDisclosure, useMediaQuery, useIntersection } from "@mantine/hooks";
import { calculateCurrentStreak } from "@/utils/dateUtils";
import { authClient } from "@/lib/auth-client";

import FindGameModal from "@/components/Modals/FindGameModal/FindGameModal";
import PlaySessionModal from "@/components/Modals/SessionModal/SessionModal";
import SessionFilters from "@/components/Filters/SessionFilters/SessionFilters";
import SessionHeatmap from "@/components/ActivityComponents/SessionHeatmap/SessionHeatmap";
import SessionCard from "@/components/Cards/SessionCard/SessionCard";
import JournalPageSearch from "@/components/JournalPageSearch/JournalPageSearch";

import {
  Button,
  Loader,
  SimpleGrid,
  Text,
  ThemeIcon,
  Stack,
  Select,
  Image,
} from "@mantine/core";

import {
  FilePlus,
  Gamepad2,
  Timer,
  Flame,
  Calendar,
  Gamepad,
  CalendarClock,
  Star,
} from "lucide-react";

import PlaceHolderImage from "../../../public/no-cover-image.png";
import classes from "./sessionsPage.module.css";

const PAGE_SIZE = 15;

// Define the DailyActivity and YearlyActivity interfaces for session heatmap data.
interface DailyActivity {
  date: string;
  sessionCount: number;
  totalDuration: number;
}

interface YearlyActivity {
  year: number;
  summary: {
    totalSessions: number;
    totalDuration: number;
    activeDays: number;
    longestSession: number;
    mostPlayedGame: {
      gameId: string;
      gameName: string;
      coverImage: string;
      totalDuration: number;
    } | null;
  };
  dailyActivity: DailyActivity[];
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [games, setGames] = useState<{ gameId: string; gameName: string }[]>(
    [],
  );
  const [libraryGames, setLibraryGames] = useState<any[]>([]);

  // Filter states
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [gameId, setGameId] = useState("all");
  const [platform, setPlatform] = useState("");
  const [sessionTypes, setSessionTypes] = useState<string[]>([]);
  const [moods, setMoods] = useState<string[]>([]);

  const [
    sessionModalOpened,
    { open: openSessionModal, close: closeSessionModal },
  ] = useDisclosure(false);

  const [findGameOpened, { open: openFindGame, close: closeFindGame }] =
    useDisclosure(false);

  const [selectedGame, setSelectedGame] = useState<any | null>(null);

  const isMobile = useMediaQuery("(max-width: 560px)");
  const router = useRouter();

  const currentYear = new Date().getFullYear();
  const currentStreak = calculateCurrentStreak(sessions);

  // State for session heatmap
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [yearlyActivity, setYearlyActivity] = useState<YearlyActivity | null>(
    null,
  );
  const [activityLoading, setActivityLoading] = useState(true);

  // Intersection observer for infinite scrolling.
  const { ref: loadMoreRef, entry } = useIntersection({
    root: null,
    threshold: 0,
    rootMargin: "300px",
  });

  // Prevent duplicate requests and ignore outdated responses.
  const requestIdRef = useRef(0);
  const loadingMoreRef = useRef(false);

  // Format duration in hours and minutes for display.
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) return `${remainingMinutes}m`;
    if (remainingMinutes === 0) return `${hours}h`;

    return `${hours}h ${remainingMinutes}m`;
  };

  // Check authentication.
  const checkAuth = async () => {
    const session = await authClient.getSession();

    if (!session.data?.user) {
      router.push("/auth/signin");
    }
  };

  // Fetch games that have sessions for the user.
  const fetchGames = async () => {
    try {
      const token = localStorage.getItem("bearer_token");

      const res = await fetch("/api/playSession/games", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch games with sessions");
      }

      const data = await res.json();
      setGames(data.games ?? []);
    } catch (error) {
      console.error("Error fetching games with sessions:", error);
    }
  };

  // Fetch the user's library games for the FindGameModal.
  const fetchLibraryGames = async () => {
    try {
      const token = localStorage.getItem("bearer_token");

      const res = await fetch("/api/library", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch user library");
      }

      const data = await res.json();
      setLibraryGames(data.games ?? []);
    } catch (error) {
      console.error("Error fetching user library:", error);
    }
  };

  // Fetch sessions with pagination.
  // Append results when loading additional pages.
  const fetchSessions = useCallback(
    async (pageNum: number, append = false) => {
      // Prevent duplicate infinite-scroll requests.
      if (append && loadingMoreRef.current) return;

      if (append) {
        loadingMoreRef.current = true;
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const requestId = append ? requestIdRef.current : ++requestIdRef.current;

      try {
        const token = localStorage.getItem("bearer_token");

        const params = new URLSearchParams({
          page: pageNum.toString(),
          limit: PAGE_SIZE.toString(),
          gameId: gameId !== "all" ? gameId : "",
          order: sortOrder,
        });

        const res = await fetch(`/api/playSession?${params.toString()}`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch sessions");
        }

        const data = await res.json();

        // Ignore results from an outdated filter request.
        if (requestId !== requestIdRef.current) return;

        const newSessions = data.sessions ?? [];
        const totalPages = data.pagination?.totalPages ?? 1;

        setSessions((prev) =>
          append ? [...prev, ...newSessions] : newSessions,
        );

        setPage(pageNum);
        setHasMore(pageNum < totalPages);
      } catch (error) {
        if (requestId !== requestIdRef.current) return;

        console.error("Error fetching sessions:", error);

        if (!append) {
          setSessions([]);
        }

        setHasMore(false);
      } finally {
        if (requestId === requestIdRef.current) {
          if (append) {
            loadingMoreRef.current = false;
            setLoadingMore(false);
          } else {
            setLoading(false);
          }
        }
      }
    },
    [gameId, sortOrder],
  );

  // Fetch yearly activity for the session heatmap.
  const fetchYearlyActivity = useCallback(async () => {
    try {
      setActivityLoading(true);

      const token = localStorage.getItem("bearer_token");

      const res = await fetch(
        `/api/playSession/activity?year=${selectedYear}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.ok) {
        throw new Error("Failed to fetch yearly activity");
      }

      const data: YearlyActivity = await res.json();

      setYearlyActivity(data);
    } catch (error) {
      console.error("Error fetching yearly activity:", error);
      setYearlyActivity(null);
    } finally {
      setActivityLoading(false);
    }
  }, [selectedYear]);

  useEffect(() => {
    fetchYearlyActivity();
  }, [fetchYearlyActivity]);

  // Initial fetch and refetch when server-side filters change.
  useEffect(() => {
    // Invalidate previous requests and reset the infinite scroll.
    requestIdRef.current++;
    loadingMoreRef.current = false;

    setSessions([]);
    setPage(1);
    setHasMore(true);
    setLoadingMore(false);

    fetchSessions(1, false);
  }, [fetchSessions]);

  // Load another page when the bottom sentinel enters the viewport.
  useEffect(() => {
    if (entry?.isIntersecting && !loading && !loadingMore && hasMore) {
      fetchSessions(page + 1, true);
    }
  }, [
    entry?.isIntersecting,
    loading,
    loadingMore,
    hasMore,
    page,
    fetchSessions,
  ]);

  // Fetch supporting data on mount.
  useEffect(() => {
    checkAuth();
    fetchGames();
    fetchLibraryGames();
  }, []);

  // Apply client-side filters and search to loaded sessions.
  const filteredSessions = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return sessions
      .filter((session) => {
        // Filter by game.
        if (gameId !== "all" && session.gameId !== gameId) {
          return false;
        }

        // Filter by platform.
        if (platform && session.platform !== platform) {
          return false;
        }

        // Normalize string/array values.
        const types = Array.isArray(session.sessionType)
          ? session.sessionType
          : session.sessionType
            ? [session.sessionType]
            : [];

        const sessionMoods = Array.isArray(session.mood)
          ? session.mood
          : session.mood
            ? [session.mood]
            : [];

        // Filter by session type.
        if (
          sessionTypes.length > 0 &&
          !sessionTypes.some((type) => types.includes(type))
        ) {
          return false;
        }

        // Filter by mood.
        if (
          moods.length > 0 &&
          !moods.some((mood) => sessionMoods.includes(mood))
        ) {
          return false;
        }

        // Search by game name, title, and session description.
        if (searchTerm) {
          const searchableContent = [
            session.gameName,
            session.title,
            session.sessionTitle,
            session.description,
            session.notes,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          if (!searchableContent.includes(searchTerm)) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();

        return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
      });
  }, [sessions, search, gameId, platform, sessionTypes, moods, sortOrder]);

  // Available filter options.
  const availablePlatforms = useMemo(
    () => [
      ...new Set(sessions.map((session) => session.platform).filter(Boolean)),
    ],
    [sessions],
  );

  const availableSessionTypes = useMemo(
    () => [
      ...new Set(
        sessions.flatMap((session) =>
          Array.isArray(session.sessionType)
            ? session.sessionType
            : session.sessionType
              ? [session.sessionType]
              : [],
        ),
      ),
    ],
    [sessions],
  );

  const availableMoods = useMemo(
    () => [
      ...new Set(
        sessions.flatMap((session) =>
          Array.isArray(session.mood)
            ? session.mood
            : session.mood
              ? [session.mood]
              : [],
        ),
      ),
    ],
    [sessions],
  );

  // Get the calendar date directly from the stored session date.
  // Avoid timezone conversions that can shift the date backward.
  const getSessionDateKey = (date: string) => {
    if (!date) return "";

    return date.split("T")[0];
  };

  // Group sessions by calendar date.
  const groupedSessions = useMemo(() => {
    return filteredSessions.reduce<Record<string, any[]>>((groups, session) => {
      if (!session.date) return groups;

      const dateKey = getSessionDateKey(session.date);

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }

      groups[dateKey].push(session);

      return groups;
    }, {});
  }, [filteredSessions]);

  const sortedDateGroups = useMemo(() => {
    return Object.entries(groupedSessions).sort(([a], [b]) =>
      sortOrder === "desc" ? b.localeCompare(a) : a.localeCompare(b),
    );
  }, [groupedSessions, sortOrder]);

  // Handle selecting a game for a new session.
  const handleGameSelected = (game: any) => {
    setSelectedGame(game);
    closeFindGame();
    openSessionModal();
  };

  // Refresh sessions after creating a new session.
  const handleSessionCreated = async () => {
    requestIdRef.current++;
    loadingMoreRef.current = false;

    setSessions([]);
    setPage(1);
    setHasMore(true);
    setLoadingMore(false);

    await fetchGames();
    await fetchSessions(1, false);
  };

  // Display dates as readable section headings.
  const formatDateHeading = (date: string) => {
    const parsedDate = new Date(`${date}T12:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const dateOnly = (value: Date) => value.toLocaleDateString("en-CA");

    if (date === dateOnly(today)) return "Today";
    if (date === dateOnly(yesterday)) return "Yesterday";

    return parsedDate.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className={classes.background}>
      <div className={classes.pageWrapper}>
        {/* Page heading */}
        <div className={classes.titleDescriptionSection}>
          <div className={classes.pageHeading}>
            <ThemeIcon
              className={classes.sectionIcon}
              size={isMobile ? 40 : 50}
              radius="md"
              style={{
                color: "#3899e8",
                backgroundColor: "rgba(45, 137, 222, 0.13)",
              }}
            >
              <Timer size={28} strokeWidth={2.2} />
            </ThemeIcon>

            <h1 className={classes.titleText}>Gaming Sessions</h1>
          </div>

          <Text className={classes.description}>
            Keep track of your gaming activity, playtime, and progress across
            all your games.
          </Text>
        </div>

        {/* Search and actions */}
        <div className={classes.toolbarContainer}>
          <div className={classes.toolbar}>
            <div className={classes.toolbarTop}>
              <div className={classes.searchContainer}>
                <JournalPageSearch
                  borderColor="border: 1px solid transparent"
                  size="lg"
                  radius="md"
                  value={search}
                  onChange={setSearch}
                />
              </div>

              <div className={classes.toolbarButtons}>
                <FindGameModal
                  opened={findGameOpened}
                  onClose={closeFindGame}
                  libraryGames={libraryGames}
                  onSelect={handleGameSelected}
                />

                <PlaySessionModal
                  opened={sessionModalOpened}
                  onClose={() => {
                    closeSessionModal();
                    setSelectedGame(null);
                  }}
                  selectedGame={selectedGame}
                  onSessionCreated={handleSessionCreated}
                />

                <Button
                  variant="outline"
                  color="#139609"
                  size="md"
                  radius="md"
                  className={classes.addButton}
                  onClick={openFindGame}
                  rightSection={<FilePlus />}
                >
                  Add Session
                </Button>

                <SessionFilters
                  className={classes.filterButton}
                  color="violet"
                  variant="default"
                  buttonVariant="outline"
                  size="md"
                  availableGames={games.map((game) => ({
                    id: game.gameId,
                    name: game.gameName,
                  }))}
                  availableSessionTypes={availableSessionTypes}
                  availableMoods={availableMoods}
                  sortOption={sortOrder}
                  selectedGameId={gameId}
                  selectedSessionTypes={sessionTypes}
                  selectedMoods={moods}
                  onSortChange={setSortOrder}
                  onGameIdChange={setGameId}
                  onPlatformChange={setPlatform}
                  onSessionTypesChange={setSessionTypes}
                  onMoodsChange={setMoods}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={classes.activitySection}>
          <div className={classes.activityHeader}></div>

          <section className={classes.statsSection}>
            <SimpleGrid
              className={classes.activityGrid}
              spacing="md"
              cols={{ base: 2, sm: 3, md: 6 }}
            >
              <div className={classes.statCard}>
                <Gamepad size={30} />

                <Stack gap={1}>
                  <Text className={classes.statValue}>{sessions.length}</Text>
                  <Text className={classes.statLabel}>Sessions</Text>
                </Stack>
              </div>

              <div className={classes.statCard}>
                <Calendar size={30} />

                <Stack gap={1}>
                  <Text className={classes.statValue}>
                    {yearlyActivity?.summary.activeDays ?? 0}
                  </Text>
                  <Text className={classes.statLabel}>Total Days Played</Text>
                </Stack>
              </div>

              <div className={classes.statCard}>
                <CalendarClock size={25} />

                <Stack gap={1}>
                  <Text className={classes.statValue}>
                    {yearlyActivity?.summary.totalDuration
                      ? formatDuration(yearlyActivity.summary.totalDuration)
                      : "0m"}
                  </Text>

                  <Text className={classes.statLabel}>Time Played</Text>
                </Stack>
              </div>

              <div className={classes.streakCard}>
                <Flame size={25} color="#ff8c00" fill="#ff8c00" />

                <Stack gap={1}>
                  <Text className={classes.statValue}>{currentStreak}</Text>
                  <Text className={classes.statLabel}>Day Streak</Text>
                </Stack>
              </div>

              <div className={classes.statCard}>
                <Star size={25} color="#f7d514" fill="#f7d514" />

                <Stack gap={1}>
                  <Text className={classes.mostPlayedGameValue}>
                    {yearlyActivity?.summary.mostPlayedGame?.gameName ?? "N/A"}
                  </Text>

                  <Text className={classes.statLabel}>Most Played Game</Text>
                </Stack>
              </div>

              <div className={classes.statCard}>
                <Timer size={30} />

                <Stack gap={1}>
                  <Text className={classes.statValue}>
                    {yearlyActivity?.summary.longestSession
                      ? formatDuration(yearlyActivity.summary.longestSession)
                      : "0m"}
                  </Text>
                  <Text className={classes.statLabel}>Longest Session</Text>
                </Stack>
              </div>
            </SimpleGrid>
          </section>

          {/* Yearly heatmap */}
          <div className={classes.heatmapPanel}>
            <div className={classes.heatmapContainer}>
              <Select
                mb="md"
                value={String(selectedYear)}
                onChange={(value) => {
                  if (value) setSelectedYear(Number(value));
                }}
                data={Array.from(
                  { length: currentYear - 2020 + 1 },
                  (_, index) => {
                    const year = currentYear - index;

                    return {
                      value: String(year),
                      label: String(year),
                    };
                  },
                )}
                allowDeselect={false}
                w={110}
                size="sm"
                aria-label="Select activity year"
              />

              <SessionHeatmap
                sessions={[]}
                activity={yearlyActivity?.dailyActivity ?? []}
                page="sessionsPage"
                dateRange="year"
                year={selectedYear}
                loading={activityLoading}
                rectSize={19}
                rectGap={7}
              />
            </div>
          </div>
        </div>

        {/* Session list */}
        <div className={classes.sessionsContainer}>
          {/* Initial loading */}
          {loading && sessions.length === 0 && (
            <div className={classes.loadingContainer}>
              <Loader color="violet" size="lg" />
              <Text c="dimmed" size="sm">
                Loading sessions...
              </Text>
            </div>
          )}

          {/* Empty state */}
          {!loading &&
            !loadingMore &&
            filteredSessions.length === 0 &&
            !hasMore && (
              <div className={classes.emptyState}>
                <Gamepad2 size={38} />

                <Text fw={600} c="white" mt="sm">
                  {search ||
                  gameId !== "all" ||
                  platform ||
                  sessionTypes.length > 0 ||
                  moods.length > 0
                    ? "No sessions found"
                    : "No gaming sessions yet"}
                </Text>

                <Text c="dimmed" size="sm">
                  {search ||
                  gameId !== "all" ||
                  platform ||
                  sessionTypes.length > 0 ||
                  moods.length > 0
                    ? "Try changing your search or filters."
                    : "Start tracking your gaming activity by adding your first session."}
                </Text>
              </div>
            )}

          {/* Date-grouped sessions */}
          {sortedDateGroups.map(([date, dateSessions]) => (
            <section key={date} className={classes.sessionDateGroup}>
              <div className={classes.dateHeading}>
                <Text className={classes.dateTitle}>
                  {formatDateHeading(date)}
                </Text>

                <Text className={classes.sessionCount}>
                  {dateSessions.length}{" "}
                  {dateSessions.length === 1 ? "session" : "sessions"}
                </Text>
              </div>

              <SimpleGrid
                cols={1}
                spacing="sm"
                className={classes.sessionsList}
              >
                {dateSessions.map((session) => (
                  <SessionCard key={session._id} session={session} />
                ))}
              </SimpleGrid>
            </section>
          ))}

          {/* Infinite scroll sentinel */}
          {hasMore && (
            <div ref={loadMoreRef} className={classes.loadMoreSentinel}>
              {loadingMore && (
                <div className={classes.loadingContainer}>
                  <Loader color="violet" size="md" />

                  <Text c="dimmed" size="sm">
                    Loading more sessions...
                  </Text>
                </div>
              )}
            </div>
          )}

          {/* End of session history */}
          {!loading && !loadingMore && !hasMore && sessions.length > 0 && (
            <Text className={classes.endMessage}>
              You've reached the end of your session history.
            </Text>
          )}
        </div>
      </div>
    </div>
  );
}
