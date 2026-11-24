"use client";

import {
  Modal,
  Stack,
  Group,
  Text,
  Image,
  Badge,
  Divider,
  Button,
  ScrollArea,
} from "@mantine/core";

import { CalendarDays, Clock, Gamepad2, Pencil, Smile } from "lucide-react";

import { PlaySession } from "@/app/types/PlaySession";
import { useMediaQuery } from "@mantine/hooks";

import classes from "./SessionDetailsModal.module.css";

// Props for the SessionDetailsModal component
interface SessionDetailsModalProps {
  opened: boolean;
  onClose: () => void;
  session: PlaySession | null;
  onEdit?: (session: PlaySession) => void;
}

export default function SessionDetailsModal({
  opened,
  onClose,
  session,
  onEdit,
}: SessionDetailsModalProps) {
  const isMobile = useMediaQuery("(max-width: 646px)");

  // If the session is null, return null to avoid rendering the modal
  if (!session) {
    return null;
  }

  // Normalize string and array values.
  const sessionTypes = Array.isArray(session.sessionType)
    ? session.sessionType
    : session.sessionType
      ? [session.sessionType]
      : [];

  const moods = Array.isArray(session.mood)
    ? session.mood
    : session.mood
      ? [session.mood]
      : [];

  // Format session date.
  const formattedDate = session.date
    ? new Date(session.date).toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Date unavailable";

  // Convert and format session duration to hours and minutes.
  const formattedDuration = session.duration
    ? `${Math.floor(session.duration / 60)}h ${session.duration % 60}m`
    : "Duration unavailable";

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="lg"
      fullScreen={isMobile}
      radius="lg"
      padding={0}
      title="Session Details"
      className={classes.modal}
      overlayProps={{
        backgroundOpacity: 0.65,
        blur: 3,
      }}
      styles={{
        header: {
          backgroundColor: "#15151c",
          color: "white",
          padding: "20px 24px",
          borderBottom: "1px solid #302b3b",
        },
        title: {
          fontSize: "18px",
          fontWeight: 600,
          fontFamily: "Noto Sans",
        },
        close: {
          color: "white",
        },
        content: {
          backgroundColor: "#15151c",
          color: "white",
        },
        body: {
          padding: 0,
        },
      }}
    >
      <ScrollArea.Autosize mah="75vh" scrollbarSize={10}>
        <Stack gap="lg" p="md">
          {/* Game Header */}
          <Group align="flex-start" gap="md" wrap="nowrap">
            <Image
              src={session.coverImage?.replace("t_thumb", "t_1080p")}
              alt={session.gameName}
              w={110}
              h={145}
              radius="md"
              fit="cover"
              fallbackSrc="/placeholder-game.png"
            />

            <Stack gap={6} style={{ flex: 1, minWidth: 0 }}>
              <Text fw={700} size="xl" c="white">
                {session.gameName}
              </Text>

              <Group gap={6} align="center">
                <CalendarDays size={16} color="#9995a5" />
                <Text size="sm" c="dimmed">
                  {formattedDate}
                </Text>
              </Group>

              <Group gap={6} align="center">
                <Clock size={16} color="#9995a5" />
                <Text size="sm" c="dimmed">
                  {formattedDuration}
                </Text>
              </Group>
            </Stack>
          </Group>

          {/* Session Types */}
          {sessionTypes.length > 0 && (
            <Stack gap="xs">
              <Group gap={8}>
                <Gamepad2 size={18} color="#a78bfa" />
                <Text fw={600} size="sm">
                  Session Types
                </Text>
              </Group>

              <Group gap={8}>
                {sessionTypes.map((type) => (
                  <Badge
                    key={type}
                    color="violet"
                    variant="light"
                    size="lg"
                    radius="sm"
                  >
                    {type}
                  </Badge>
                ))}
              </Group>
            </Stack>
          )}

          {/* Mood */}
          {moods.length > 0 && (
            <Stack gap="xs">
              <Group gap={8}>
                <Smile size={18} color="#4688e5" />
                <Text fw={600} size="sm">
                  Mood
                </Text>
              </Group>

              <Group gap={8}>
                {moods.map((mood) => (
                  <Badge
                    key={mood}
                    color="blue"
                    variant="light"
                    size="lg"
                    radius="sm"
                  >
                    {mood}
                  </Badge>
                ))}
              </Group>
            </Stack>
          )}

          <Divider color="dark.5" />

          {/* Session Notes */}
          <Stack gap="sm">
            <Text fw={600} size="md">
              Session Notes
            </Text>

            {session.notes ? (
              <Text
                size="sm"
                c="gray.3"
                lh={1.7}
                style={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                }}
              >
                {session.notes}
              </Text>
            ) : (
              <Text size="sm" c="dimmed" fs="italic">
                No notes were added for this session.
              </Text>
            )}
          </Stack>
        </Stack>
      </ScrollArea.Autosize>
    </Modal>
  );
}
