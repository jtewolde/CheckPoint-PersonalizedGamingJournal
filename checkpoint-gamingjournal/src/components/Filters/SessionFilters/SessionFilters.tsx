"use client";

import { useEffect, useState } from "react";
import {
  MultiSelect,
  Select,
  Modal,
  Stack,
  Button,
  ActionIcon,
  Tooltip,
  SegmentedControl,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Funnel, RotateCcw } from "lucide-react";

import classes from "./SessionFilters.module.css";

type SessionFiltersVariant = "default" | "small";

interface SessionFiltersProps {
  color: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  radius?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  variant: SessionFiltersVariant;
  buttonVariant: "outline" | "filled";

  availableGames: { id: string; name: string }[];
  availableSessionTypes: string[];
  availableMoods: string[];

  sortOption: "asc" | "desc";
  selectedGameId: string;
  selectedSessionTypes: string[];
  selectedMoods: string[];

  onSortChange: (value: "asc" | "desc") => void;
  onGameIdChange: (value: string) => void;
  onPlatformChange: (value: string) => void;
  onSessionTypesChange: (value: string[]) => void;
  onMoodsChange: (value: string[]) => void;
}

export default function SessionFilters({
  color,
  size = "lg",
  radius = "md",
  className,
  variant,
  buttonVariant,

  availableGames,
  availableSessionTypes,
  availableMoods,

  sortOption,
  selectedGameId,
  selectedSessionTypes,
  selectedMoods,

  onSortChange,
  onGameIdChange,
  onSessionTypesChange,
  onMoodsChange,
}: SessionFiltersProps) {
  const [opened, { toggle, close }] = useDisclosure(false);

  // Draft filter states
  const [draftSort, setDraftSort] = useState<"asc" | "desc">(sortOption);
  const [draftGameId, setDraftGameId] = useState(selectedGameId);
  const [draftSessionTypes, setDraftSessionTypes] =
    useState<string[]>(selectedSessionTypes);
  const [draftMoods, setDraftMoods] = useState<string[]>(selectedMoods);

  // Apply filters
  const handleApplyFilters = () => {
    onSortChange(draftSort);
    onGameIdChange(draftGameId);
    onSessionTypesChange(draftSessionTypes);
    onMoodsChange(draftMoods);

    close();
  };

  // Reset draft filters
  const handleClearFilters = () => {
    setDraftSort("desc");
    setDraftGameId("all");
    setDraftSessionTypes([]);
    setDraftMoods([]);
  };

  // Keep draft states synchronized with applied filters
  useEffect(() => {
    setDraftSort(sortOption);
    setDraftGameId(selectedGameId);
    setDraftSessionTypes(selectedSessionTypes);
    setDraftMoods(selectedMoods);
  }, [sortOption, selectedGameId, selectedSessionTypes, selectedMoods]);

  return (
    <div className={classes.filterContainer}>
      <div className={classes.filterTopRow}>
        {variant === "default" && (
          <Button
            className={className}
            size={size}
            radius={radius}
            color={color}
            variant={buttonVariant}
            leftSection={<Funnel size={30} />}
            onClick={toggle}
          >
            Filters
          </Button>
        )}

        {variant === "small" && (
          <Tooltip label="Apply Filters" position="top">
            <ActionIcon
              size={size}
              radius={radius}
              color={color}
              variant={buttonVariant}
              onClick={toggle}
            >
              <Funnel size={30} />
            </ActionIcon>
          </Tooltip>
        )}
      </div>

      <Modal
        opened={opened}
        onClose={close}
        centered
        size="lg"
        title="Sort and Filter Sessions"
        className={classes.drawer}
        styles={{
          header: {
            marginBottom: "10px",
          },
          body: {
            display: "flex",
            flexDirection: "column",
            height: "90%",
          },
          title: {
            fontSize: "24px",
            color: "white",
            fontFamily: "Noto Sans",
            fontWeight: 300,
          },
          close: {
            color: "white",
          },
        }}
      >
        <Stack justify="space-between" h="100%">
          <Stack gap="md">
            {/* Filter by Game */}
            <Select
              label="Filter by Game"
              placeholder="Select Game"
              checkIconPosition="right"
              data={[
                { value: "all", label: "All Games" },
                ...availableGames.map((game) => ({
                  value: game.id,
                  label: game.name,
                })),
              ]}
              value={draftGameId}
              onChange={(value) => setDraftGameId(value || "all")}
              className={classes.filterDropdown}
              size="md"
              mb="md"
            />

            {/* Filter by Session Type */}
            <MultiSelect
              label="Filter by Session Type"
              placeholder="Select Session Types"
              checkIconPosition="left"
              data={availableSessionTypes}
              value={draftSessionTypes}
              onChange={setDraftSessionTypes}
              scrollAreaProps={{
                type: "auto",
                scrollbarSize: 10,
                scrollbars: "y",
                classNames: { scrollbar: classes.scrollBar },
              }}
              className={classes.filterDropdown}
              size="md"
              mb="md"
              clearable
            />

            {/* Filter by Mood */}
            <MultiSelect
              label="Filter by Mood"
              placeholder="Select Moods"
              checkIconPosition="left"
              data={availableMoods}
              value={draftMoods}
              onChange={setDraftMoods}
              scrollAreaProps={{
                type: "auto",
                scrollbarSize: 10,
                scrollbars: "y",
                classNames: { scrollbar: classes.scrollBar },
              }}
              className={classes.filterDropdown}
              size="md"
              mb="md"
              clearable
            />

            {/* Sort by Date */}
            <SegmentedControl
              fullWidth
              value={draftSort}
              size="md"
              mb="md"
              onChange={(value) => setDraftSort(value as "asc" | "desc")}
              data={[
                { label: "Newest", value: "desc" },
                { label: "Oldest", value: "asc" },
              ]}
            />
          </Stack>

          {/* Filter Actions */}
          <div className={classes.buttonContainer}>
            <Button
              fullWidth
              variant="filled"
              radius="sm"
              color="red"
              leftSection={<RotateCcw size={18} />}
              onClick={handleClearFilters}
            >
              Clear Filters
            </Button>

            <Button
              fullWidth
              variant="filled"
              color="blue"
              radius="sm"
              onClick={handleApplyFilters}
            >
              Apply Filters
            </Button>
          </div>
        </Stack>
      </Modal>
    </div>
  );
}
