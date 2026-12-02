"use client";

import { useEffect, useMemo, useState } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { Heatmap } from "@mantine/charts";

import SessionDayModal from "../SessionDayModal/SessionDayModal";
import { PlaySession } from "@/app/types/PlaySession";
import PlaySessionModal from "../../Modals/SessionModal/SessionModal";

import { toast } from "react-toastify";

import classes from "./SessionHeatmap.module.css";

interface DailyActivity {
  date: string;
  sessionCount: number;
  totalDuration: number;
}

interface SessionHeatmapProps {
  sessions: PlaySession[];
  activity?: DailyActivity[];
  className?: string;
  days?: number;
  mobileDays?: number;
  rectSize?: number;
  rectGap?: number;
  dateRange?: "days" | "year" | "game";
  page?: "dashboard" | "gamePage" | "sessionsPage";
  year?: number;
  loading?: boolean;
  onActivityRefresh?: () => void;
}

export default function SessionHeatmap({
  sessions,
  activity = [],
  className,
  days = 90,
  mobileDays,
  dateRange = "days",
  rectSize,
  rectGap,
  page = "dashboard",
  year,
  loading = false,
  onActivityRefresh,
}: SessionHeatmapProps) {
  // Local session data is used by dashboard and game-page heatmaps.
  const [localSessions, setLocalSessions] = useState<PlaySession[]>(sessions);

  // Sessions belonging to the currently selected heatmap date.
  const [daySessions, setDaySessions] = useState<PlaySession[]>([]);
  const [dayLoading, setDayLoading] = useState(false);

  // Selected date and modal states.
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);

  // Edit session modal.
  const [editModalOpened, setEditModalOpened] = useState(false);
  const [selectedSession, setSelectedSession] = useState<PlaySession | null>(
    null,
  );

  // Responsive breakpoints.
  const isSmallMobile = useMediaQuery("(max-width: 500px)");
  const isTablet = useMediaQuery("(max-width: 768px)");
  const isLaptop = useMediaQuery("(max-width: 1000px)");

  const effectiveDays = isSmallMobile || isTablet ? (mobileDays ?? days) : days;

  const selectedYear = year ?? new Date().getFullYear();

  // Keep local sessions synchronized with parent props.
  useEffect(() => {
    setLocalSessions(sessions);
  }, [sessions]);

  // Determine heatmap date range.
  const today = new Date();

  let startDate = new Date(today);
  startDate.setDate(startDate.getDate() - effectiveDays + 1);

  let endDate = new Date(today);

  if (dateRange === "year") {
    startDate = new Date(selectedYear, 0, 1);
    endDate = new Date(selectedYear, 11, 31);
  } else if (dateRange === "game") {
    if (localSessions.length > 0) {
      const sessionDates = localSessions
        .map((session) => new Date(session.date))
        .sort((a, b) => a.getTime() - b.getTime());

      const firstSession = sessionDates[0];
      const lastSession = sessionDates[sessionDates.length - 1];

      const gameDuration =
        (lastSession.getTime() - firstSession.getTime()) /
        (1000 * 60 * 60 * 24);

      if (gameDuration < 90) {
        startDate = new Date(firstSession);
        endDate = new Date(firstSession);
        endDate.setDate(endDate.getDate() + 90);
      } else {
        startDate = firstSession;
        endDate = lastSession;
      }
    } else {
      startDate = today;
      endDate = today;
    }
  }

  // Efficient lookup for daily activity and tooltip information.
  const activityByDate = useMemo(() => {
    return Object.fromEntries(
      activity.map((item) => [item.date, item]),
    ) as Record<string, DailyActivity>;
  }, [activity]);

  // Build heatmap data.
  // Sessions page uses the aggregated yearly activity from its parent.
  // Dashboard and game pages continue using individual session objects.
  const heatmapData = useMemo(() => {
    if (page === "sessionsPage") {
      return Object.fromEntries(
        activity.map((item) => [item.date, item.totalDuration]),
      ) as Record<string, number>;
    }

    const durationByDate: Record<string, number> = {};

    localSessions.forEach((session) => {
      const dateKey = session.date;

      durationByDate[dateKey] =
        (durationByDate[dateKey] || 0) + session.duration;
    });

    return durationByDate;
  }, [activity, localSessions, page]);

  // Determine color scaling.
  const maxDuration = Math.max(...Object.values(heatmapData), 60);

  // Responsive heatmap sizing.
  const dashboardRectSize = isSmallMobile
    ? 23
    : isTablet
      ? 24
      : isLaptop
        ? 28
        : 32;

  const dashboardGap = isSmallMobile ? 6 : isTablet ? 7 : isLaptop ? 8 : 10;

  const gamePageRectSize = isSmallMobile
    ? 23
    : isTablet
      ? 24
      : isLaptop
        ? 28
        : 32;

  const gamePageGap = isSmallMobile ? 6 : isTablet ? 7 : isLaptop ? 8 : 12;

  const sessionPageRectSize =
    rectSize ?? (isSmallMobile ? 23 : isTablet ? 24 : isLaptop ? 28 : 32);

  const sessionPageGap =
    rectGap ?? (isSmallMobile ? 6 : isTablet ? 7 : isLaptop ? 8 : 10);

  // Format duration for tooltips.
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) return `${remainingMinutes}m`;
    if (remainingMinutes === 0) return `${hours}h`;

    return `${hours}h ${remainingMinutes}m`;
  };

  // Handle clicking a heatmap day.

  const handleDayClick = async (date: string, value: number) => {
    // Don't open dates without activity.
    if (!value) return;

    setSelectedDate(date);

    // Sessions page needs to fetch sessions for the selected date.
    if (page === "sessionsPage") {
      const toastId = toast.loading("Retrieving selected day's sessions...");

      try {
        setDayLoading(true);
        setDaySessions([]);

        const token = localStorage.getItem("bearer_token");

        const response = await fetch(
          `/api/playSession/day?date=${encodeURIComponent(date)}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch sessions for selected date");
        }

        const data = await response.json();

        setDaySessions(data.sessions ?? []);
        setOpened(true);

        // Dismiss loading toast when sessions are successfully retrieved.
        toast.dismiss(toastId);
      } catch (error) {
        console.error("Error fetching sessions for selected date:", error);

        // Replace loading toast with an error notification.
        toast.update(toastId, {
          render: "Failed to load sessions for selected day.",
          type: "error",
          isLoading: false,
          autoClose: 3000,
          closeOnClick: true,
        });
      } finally {
        setDayLoading(false);
      }

      return;
    }

    // Dashboard and game-page heatmaps already have their sessions.
    const sessionsForDate = localSessions.filter(
      (session) => session.date === date,
    );

    setDaySessions(sessionsForDate);
    setOpened(true);
  };

  // Handle an edited session.
  const handleSessionUpdated = (updatedSession: PlaySession) => {
    setLocalSessions((prev) =>
      prev.map((session) =>
        session._id === updatedSession._id ? updatedSession : session,
      ),
    );

    setDaySessions((prev) =>
      prev.map((session) =>
        session._id === updatedSession._id ? updatedSession : session,
      ),
    );

    // Ask the parent to refresh its yearly activity data.
    if (page === "sessionsPage") {
      onActivityRefresh?.();
    }
  };

  return (
    <div className={classes.heatmapContainer}>
      <Heatmap
        className={className}
        data={heatmapData}
        domain={[0, maxDuration]}
        startDate={startDate}
        endDate={endDate}
        withMonthLabels
        withWeekdayLabels
        withTooltip
        withLegend
        rectSize={
          page === "dashboard"
            ? dashboardRectSize
            : page === "gamePage"
              ? gamePageRectSize
              : sessionPageRectSize
        }
        gap={
          page === "dashboard"
            ? dashboardGap
            : page === "gamePage"
              ? gamePageGap
              : sessionPageGap
        }
        rectRadius={page === "dashboard" ? 4 : 2}
        colors={[
          "var(--mantine-color-yellow-1)",
          "var(--mantine-color-yellow-2)",
          "var(--mantine-color-yellow-3)",
          "var(--mantine-color-yellow-4)",
          "var(--mantine-color-yellow-5)",
        ]}
        getTooltipLabel={({ date, value }) => {
          const duration = formatDuration(value ?? 0);

          if (page === "sessionsPage") {
            const sessionCount = activityByDate[date]?.sessionCount ?? 0;

            return `${date}: ${sessionCount} ${
              sessionCount === 1 ? "session" : "sessions"
            } · ${duration}`;
          }

          return `${date}: ${duration}`;
        }}
        getRectProps={({ date, value }) => ({
          style: {
            cursor: value ? "pointer" : "default",
          },
          onClick: () => handleDayClick(date, value ?? 0),
        })}
        styles={{
          rect: {
            cursor: "pointer",
          },
        }}
      />

      {loading && (
        <div className={classes.loadingText}>Loading activity...</div>
      )}

      <PlaySessionModal
        opened={editModalOpened}
        onClose={() => {
          setEditModalOpened(false);
          setSelectedSession(null);
        }}
        session={selectedSession}
        onSuccess={handleSessionUpdated}
      />

      <SessionDayModal
        opened={opened}
        onClose={() => setOpened(false)}
        selectedDate={selectedDate}
        sessions={daySessions}
        onEditSession={(session) => {
          setOpened(false);
          setSelectedSession(session);
          setEditModalOpened(true);
        }}
      />
    </div>
  );
}
