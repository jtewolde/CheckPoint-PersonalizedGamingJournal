"use client";

import { useState, useEffect } from "react";
import {
  MultiSelect,
  Modal,
  Stack,
  Button,
  ActionIcon,
  Tooltip,
  Group,
  SimpleGrid,
  Divider,
  Box,
  Text,
  Badge,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { Funnel, RefreshCcw } from "lucide-react";

import classes from "./GameFilters.module.css";

type GameFiltersVariant = "default" | "small";

// Define the props for the GameFilter component
interface GameFilterProps {
  color?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "input-lg" | "input-xl";
  radius?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  variant: GameFiltersVariant;
  buttonVariant: "outline" | "filled";
  totalGames: number;
  sortOption: string;
  selectedType: string[];
  selectedGenres: string[];
  selectedModes: string[];
  selectedThemes: string[];
  selectedPlatforms: string[];
  onSortChange: (value: string | null) => void;
  onTypeChange: (values: string[]) => void;
  onGenresChange: (values: string[]) => void;
  onModesChange: (values: string[]) => void;
  onThemesChange: (values: string[]) => void;
  onPlatformsChange: (values: string[]) => void;
}

// Create the GameFilter component with the defined props to handle game filtering/sorting
export default function GameFilters({
  color,
  size = "lg",
  radius = "md",
  className,
  variant,
  buttonVariant,
  totalGames,
  sortOption,
  selectedType,
  selectedGenres,
  selectedModes,
  selectedThemes,
  selectedPlatforms,
  onSortChange,
  onTypeChange,
  onGenresChange,
  onModesChange,
  onThemesChange,
  onPlatformsChange,
}: GameFilterProps) {
  // States for managing the drawer visibility
  const [opened, { toggle, close }] = useDisclosure(false);
  const isMobile = useMediaQuery("(max-width: 646px)");

  // Determine if any filters are active and count them
  const activeFilters =
    selectedType.length > 0 ||
    selectedGenres.length > 0 ||
    selectedModes.length > 0 ||
    selectedThemes.length > 0 ||
    selectedPlatforms.length > 0;
  const numberOfActiveFilters =
    selectedGenres.length +
    selectedType.length +
    selectedModes.length +
    selectedThemes.length +
    selectedPlatforms.length;

  // Local draft state variables for keeping track of sorting and filters
  const [draftSort, setDraftSort] = useState(sortOption);
  const [draftType, setDraftType] = useState<string[]>(selectedType);
  const [draftGenres, setDraftGenres] = useState<string[]>(selectedGenres);
  const [draftModes, setDraftModes] = useState<string[]>(selectedModes);
  const [draftThemes, setDraftThemes] = useState<string[]>(selectedThemes);
  const [draftPlatforms, setDraftPlatforms] =
    useState<string[]>(selectedPlatforms);

  // Function to handle filters/sorting with the update filters button
  const handleApplyFilters = () => {
    onSortChange(draftSort);
    onTypeChange(draftType);
    onGenresChange(draftGenres);
    onModesChange(draftModes);
    onThemesChange(draftThemes);
    onPlatformsChange(draftPlatforms);
    close();
  };

  // Function to clear all of the filters/sorting to be used in clear filters button
  const handleClearFilters = () => {
    setDraftSort("");
    setDraftType([]);
    setDraftGenres([]);
    setDraftModes([]);
    setDraftThemes([]);
    setDraftPlatforms([]);
  };

  // Update local state when the modal opens to reflect the current filters and sorting option
  useEffect(() => {
    if (opened) {
      setDraftSort(sortOption);
      setDraftType(selectedType);
      setDraftGenres(selectedGenres);
      setDraftModes(selectedModes);
      setDraftThemes(selectedThemes);
      setDraftPlatforms(selectedPlatforms);
    }
  }, [opened]);

  return (
    <div className={classes.filterContainer}>
      <div className={classes.filterTopRow}>
        {variant === "default" && (
          <Tooltip label="Apply Filters" position="top">
            <Button
              className={className}
              size={size}
              radius={radius}
              variant={buttonVariant}
              color={color}
              leftSection={<Funnel size={25} />}
              onClick={toggle}
            >
              Filters ({numberOfActiveFilters})
            </Button>
          </Tooltip>
        )}

        {variant === "small" && (
          <Tooltip label="Apply Filters" position="top">
            <ActionIcon
              className={className}
              variant="outline"
              size={size}
              radius={radius}
              color={color}
              onClick={toggle}
            >
              <Funnel size={25} />
            </ActionIcon>
          </Tooltip>
        )}
      </div>

      {/* Modal component to hold the filter options, slides in from left */}
      <Modal
        opened={opened}
        onClose={close}
        size="xl"
        centered
        radius={isMobile ? 0 : "md"}
        title={
          <Stack gap={2}>
            <Group gap="xs">
              <Text fw={600} size={isMobile ? "lg" : "xl"}>
                Sort & Filter Games
              </Text>

              {numberOfActiveFilters > 0 && (
                <Badge color="blue" variant="light">
                  {numberOfActiveFilters} Active
                </Badge>
              )}
            </Group>

            <Text size="xs" c="dimmed">
              Customize how your game library is organized.
            </Text>
          </Stack>
        }
        className={classes.filterModal}
      >
        <Stack
          className={classes.drawerFilters}
          gap="xs"
          justify="center"
          mt="md"
        >
          <Box>
            <Text fw={600} size="sm" mb={4}>
              Game Attributes
            </Text>
            <Text size="xs" c="dimmed" mb="md">
              Filter games by their type, genre, and themes.
            </Text>

            <SimpleGrid
              cols={{ base: 1, sm: 2 }}
              spacing={{ base: "md", sm: "lg" }}
              verticalSpacing="md"
            >
              {/* Filter by Game Type with MultiSelect */}
              <MultiSelect
                size="md"
                label="Game Types"
                maxDropdownHeight={200}
                placeholder={selectedType.length === 0 ? "Choose a Type" : ""}
                checkIconPosition="left"
                scrollAreaProps={{
                  type: "auto",
                  scrollbarSize: 10,
                  scrollbars: "y",
                  classNames: { scrollbar: classes.scrollBar },
                }}
                styles={{
                  label: {
                    color: "white",
                    fontFamily: "Noto Sans",
                    fontSize: "16px",
                    fontWeight: 300,
                  },
                  pill: {
                    backgroundColor: "#b6becaff",
                    fontWeight: 500,
                    fontFamily: "Noto Sans",
                    color: "black",
                  },
                }}
                data={[
                  { value: "Main Game", label: "Main Game" },
                  { value: "Expansion", label: "Expansion" },
                  {
                    value: "Standalone Expansion",
                    label: "Standalone Expansions",
                  },
                  { value: "Remake", label: "Remake" },
                  { value: "Remaster", label: "Remaster" },
                  { value: "Bundle", label: "Bundle" },
                  { value: "Port", label: "Port" },
                  { value: "Spin-off", label: "Spin-off" },
                  { value: "Update", label: "Update" },
                ]}
                value={draftType}
                onChange={setDraftType}
                className={classes.filterSelect}
                mb="md"
              />

              {/* Filter by Game Genres with MultiSelect */}
              <MultiSelect
                size="md"
                label="Genres"
                maxDropdownHeight={200}
                placeholder={
                  selectedGenres.length === 0 ? "Choose a Genre" : ""
                }
                checkIconPosition="left"
                scrollAreaProps={{
                  type: "auto",
                  scrollbarSize: 10,
                  scrollbars: "y",
                  classNames: { scrollbar: classes.scrollBar },
                }}
                styles={{
                  label: {
                    color: "white",
                    fontFamily: "Noto Sans",
                    fontSize: "16px",
                    fontWeight: 300,
                  },
                  pill: {
                    backgroundColor: "#b6becaff",
                    fontWeight: 500,
                    fontFamily: "Noto Sans",
                    color: "black",
                  },
                }}
                data={[
                  { value: "adventure", label: "Adventure" },
                  { value: "arcade", label: "Arcade" },
                  { value: "card-and-board game", label: "Card & Board Game" },
                  { value: "fighting", label: "Fighting" },
                  {
                    value: "hack-and-slash-beat-em-up",
                    label: "Hack and Slash/Beat em Up",
                  },
                  { value: "indie", label: "Indie" },
                  { value: "moba", label: "MOBA" },
                  { value: "music", label: "Music" },
                  { value: "platform", label: "Platform" },
                  { value: "point-and-click", label: "Point and Click" },
                  { value: "puzzle", label: "Puzzle" },
                  { value: "quiz-trivia", label: "Quiz/Trivia" },
                  { value: "racing", label: "Racing" },
                  {
                    value: "real-time-strategy-rts",
                    label: "Real Time Strategy (RTS)",
                  },
                  { value: "role-playing-rpg", label: "Role-Playing (RPG)" },
                  { value: "shooter", label: "Shooter" },
                  { value: "simulator", label: "Simulator" },
                  { value: "sport", label: "Sports" },
                  { value: "strategy", label: "Strategy" },
                  { value: "tactical", label: "Tactical" },
                  {
                    value: "turn-based-strategy-tbs",
                    label: "Turn-Based Strategy (TBS)",
                  },
                ]}
                value={draftGenres}
                onChange={setDraftGenres}
                className={classes.filterSelect}
                mb="md"
              />
            </SimpleGrid>
          </Box>

          <Divider color="dark.4" />

          <Box>
            <Text fw={600} size="sm" mb={4}>
              Gameplay
            </Text>
            <Text size="xs" c="dimmed" mb="md">
              Choose your preferred game modes and platforms.
            </Text>

            <SimpleGrid
              cols={{ base: 1, sm: 2 }}
              spacing={{ base: "md", sm: "lg" }}
              verticalSpacing="md"
            >
              {/* Filter by Game Modes with MultiSelect */}
              <MultiSelect
                size="md"
                label="Game Modes"
                placeholder={selectedModes.length === 0 ? "Choose a Mode" : ""}
                maxDropdownHeight={200}
                checkIconPosition="left"
                scrollAreaProps={{
                  type: "auto",
                  scrollbarSize: 10,
                  scrollbars: "y",
                  classNames: { scrollbar: classes.scrollBar },
                }}
                styles={{
                  label: {
                    color: "white",
                    fontFamily: "Noto Sans",
                    fontSize: "16px",
                    fontWeight: 300,
                  },
                  pill: {
                    backgroundColor: "#b6becaff",
                    fontWeight: 500,
                    fontFamily: "Noto Sans",
                    color: "black",
                  },
                }}
                data={[
                  { value: "single-player", label: "Single Player" },
                  { value: "multiplayer", label: "Multiplayer" },
                  { value: "co-operative", label: "Co-operative" },
                  { value: "battle-royale", label: "Battle Royale" },
                  { value: "split-screen", label: "Split Screen" },
                  { value: "massively-multiplayer-online-mmo", label: "MMO" },
                ]}
                value={draftModes}
                onChange={setDraftModes}
                className={classes.filterSelect}
                mb="md"
              />

              {/* Filter by Platforms with MultiSelect */}
              <MultiSelect
                size="md"
                label="Platforms"
                placeholder={
                  selectedPlatforms.length === 0 ? "Choose a Platform" : ""
                }
                maxDropdownHeight={200}
                checkIconPosition="left"
                scrollAreaProps={{
                  type: "auto",
                  scrollbarSize: 10,
                  scrollbars: "y",
                  classNames: { scrollbar: classes.scrollBar },
                }}
                styles={{
                  label: {
                    color: "white",
                    fontFamily: "Noto Sans",
                    fontSize: "16px",
                    fontWeight: 300,
                  },
                  pill: {
                    backgroundColor: "#b6becaff",
                    fontWeight: 500,
                    fontFamily: "Noto Sans",
                    color: "black",
                  },
                }}
                data={[
                  { value: "ps5", label: "PlayStation 5" },
                  { value: "series-x-s", label: "Xbox Series X/S" },
                  { value: "win", label: "PC (Windows)" },
                  { value: "switch-2", label: "Nintendo Switch 2" },
                  { value: "mac", label: "Mac" },
                  { value: "linux", label: "Linux" },
                  { value: "ps4", label: "PlayStation 4" },
                  { value: "xboxone", label: "Xbox One" },
                  { value: "switch", label: "Nintendo Switch" },
                  { value: "android", label: "Android" },
                  { value: "ios", label: "IOS" },
                  { value: "psvita", label: "PlayStation Vita" },
                  { value: "psp", label: "PlayStation Portable" },
                  { value: "3ds", label: "Nintendo 3DS" },
                  { value: "ps3", label: "PlayStation 3" },
                  { value: "xbox360", label: "Xbox 360" },
                  { value: "wii", label: "Wii" },
                  { value: "wiiu", label: "Wii U" },
                  { value: "ds", label: "Nintendo DS" },
                  { value: "nes", label: "NES" },
                  { value: "ngc", label: "GameCube" },
                  { value: "n64", label: "Nintendo 64" },
                  { value: "snes", label: "SNES" },
                ]}
                value={draftPlatforms}
                onChange={setDraftPlatforms}
                className={classes.filterSelect}
                mb="md"
              />
            </SimpleGrid>
          </Box>

          <div className={classes.buttonContainer}>
            <Button
              fullWidth
              variant="filled"
              color="red"
              leftSection={<RefreshCcw size={18} />}
              onClick={handleClearFilters}
            >
              Clear Filters
            </Button>

            <Button
              fullWidth
              variant="filled"
              color="blue"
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
