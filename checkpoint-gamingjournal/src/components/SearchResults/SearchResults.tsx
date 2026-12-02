"use client";

import { useEffect, useState, useMemo } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  SimpleGrid,
  Text,
  Pagination,
  Select,
  Stack,
  EmptyState,
  ThemeIcon,
} from "@mantine/core";

import GameFilters from "@/components/Filters/GameFilters/GameFilters";
import ActiveFilters from "../Filters/ActiveFilters/ActiveFilters";
import GamePageSearch from "../GamePageSearch/GamePageSearch";
import GameCard from "../Cards/GameCard/GameCard";
import GameSkeletonCard from "../Cards/GameCard/GameSkeletonCard";

import classes from "./SearchResults.module.css";

// Define the SearchResults component that takes a query prop
interface SearchResultsProps {
  query: string;
}

export default function SearchResults({ query }: SearchResultsProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const [games, setGames] = useState<any[]>([]); // State to store games data
  const [length, setLength] = useState("");

  const [loading, setLoading] = useState(true);
  const isMobile = useMediaQuery("(max-width: 646px)");

  const [page, setPage] = useState(1); // start with page 1 for pagination
  const limit = 36; // Set the limit of games on page to 36

  // Create skeletons array which length is the value of limit
  const skeletons = Array.from({ length: limit });

  // Calculate total amount of games received from IGDB API request
  // Calcualte the total number of pages for pagination
  const [total, setTotal] = useState(0);
  const totalPages = Math.ceil(total / limit);

  // States to handle sorting and filtering search results
  const [sortOption, setSortOption] = useState<
    "first_release_date" | "total_rating" | "alphabetical" | ""
  >("first_release_date"); // State to sort search results from release date/total_rating
  const [selectedType, setSelectedType] = useState<string[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<string[]>([]);
  const [selectedTheme, setSelectedTheme] = useState<string[]>([]);
  const [selectedMode, setSelectedMode] = useState<string[]>([]);
  const [selectedPlatform, setSelectedPlatform] = useState<string[]>([]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [
    sortOption,
    selectedType,
    selectedGenre,
    selectedTheme,
    selectedMode,
    selectedPlatform,
  ]);

  /// Fetch games from search query
  useEffect(() => {
    const controller = new AbortController();

    const fetchGames = async () => {
      try {
        setLoading(true);

        const offset = (page - 1) * limit;

        const params = new URLSearchParams({
          query,
          limit: String(limit),
          offset: String(offset),
          sort: sortOption,
          types: selectedType.join(","),
          genres: selectedGenre.join(","),
          themes: selectedTheme.join(","),
          modes: selectedMode.join(","),
          platforms: selectedPlatform.join(","),
        });

        const res = await fetch(`/api/igdb/games?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("Failed to fetch games");
        }

        const data = await res.json();

        setGames(data.games ?? []);
        setTotal(data.total ?? 0);
        setLength(data.length ?? "");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Error fetching games:", error);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchGames();

    return () => controller.abort();
  }, [
    query,
    page,
    sortOption,
    selectedGenre,
    selectedMode,
    selectedPlatform,
    selectedTheme,
    selectedType,
  ]);

  return (
    <div className={classes.wrapper}>
      <div className={classes.mainContent}>
        <div className={classes.headerSection}>
          <div className={classes.titleDescriptionSection}>
            <div className={classes.pageHeading}>
              <ThemeIcon
                className={classes.sectionIcon}
                size={isMobile ? 40 : 50}
                radius="md"
                style={{
                  color: "#ff41f9",
                  backgroundColor: "rgba(255, 82, 243, 0.13)",
                }}
              >
                <Search size={28} strokeWidth={2.2} />
              </ThemeIcon>

              <h1 className={classes.titleText}>Search Results</h1>
            </div>

            <Text className={classes.description}>
              Showing results for <b className={classes.queryName}>"{query}"</b>
            </Text>
          </div>

          <div className={classes.toolbar}>
            <div className={classes.searchContainer}>
              <GamePageSearch
                size="lg"
                radius="md"
                value={search}
                onChange={setSearch}
              />
            </div>

            <div className={classes.actionRow}>
              <div className={classes.sortContainer}>
                {/* Sort By Dropdown */}
                <Select
                  className={classes.filterDropdown}
                  size="lg"
                  variant="filled"
                  placeholder="Select an option"
                  checkIconPosition="left"
                  data={[
                    { value: "alphabetical", label: "Alphabetical (A-Z)" },
                    {
                      value: "alphabetical_reverse",
                      label: "Alphabetical (Z-A)",
                    },
                    {
                      value: "first_release_date",
                      label: "Release Date (Newest)",
                    },
                    {
                      value: "first_release_date_oldest",
                      label: "Release Date (Oldest)",
                    },
                    { value: "total_rating", label: "Total Rating (High-Low)" },
                    {
                      value: "total_rating_reverse",
                      label: "Total Rating (Low-High)",
                    },
                  ]}
                  value={sortOption}
                  onChange={(value) =>
                    setSortOption(
                      value as
                        | "first_release_date"
                        | "total_rating"
                        | "alphabetical"
                        | "",
                    )
                  }
                />
              </div>

              <div className={classes.filterContainer}>
                <GameFilters
                  className={classes.filterButton}
                  size={isMobile ? "input-lg" : "lg"}
                  variant={isMobile ? "small" : "default"}
                  buttonVariant="outline"
                  totalGames={total}
                  color="indigo"
                  sortOption={sortOption}
                  selectedType={selectedType}
                  selectedGenres={selectedGenre}
                  selectedThemes={selectedTheme}
                  selectedModes={selectedMode}
                  selectedPlatforms={selectedPlatform}
                  onSortChange={(v) => setSortOption(v as any)}
                  onTypeChange={(v) => setSelectedType(v as any)}
                  onGenresChange={(v) => setSelectedGenre(v as any)}
                  onThemesChange={(v) => setSelectedTheme(v as any)}
                  onModesChange={(v) => setSelectedMode(v as any)}
                  onPlatformsChange={(v) => setSelectedPlatform(v as any)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={classes.resultsContainer}>
          <ActiveFilters
            selectedTypes={selectedType}
            selectedGenres={selectedGenre}
            selectedThemes={selectedTheme}
            selectedModes={selectedMode}
            selectedPlatforms={selectedPlatform}
            onTypeChange={setSelectedType}
            onGenresChange={setSelectedGenre}
            onThemesChange={setSelectedTheme}
            onModesChange={setSelectedMode}
            onPlatformsChange={setSelectedPlatform}
            onClearAll={() => {
              setSelectedType([]);
              setSelectedGenre([]);
              setSelectedTheme([]);
              setSelectedMode([]);
              setSelectedPlatform([]);
            }}
          />
        </div>

        <SimpleGrid
          spacing="xs"
          verticalSpacing="xl"
          className={classes.gamesGrid}
        >
          {loading
            ? skeletons.map((_, i) => (
                <GameSkeletonCard
                  key={i}
                  variant={isMobile ? "small" : "default"}
                />
              ))
            : games.length > 0
              ? games.map((game) => <GameCard key={game.id} game={game} />)
              : null}
        </SimpleGrid>

        {total == 0 && (
          <p className={classes.noResultsText}>No games were found.</p>
        )}

        {totalPages > 1 && (
          <div className={classes.paginationWrapper}>
            <Pagination
              size="xl"
              radius="md"
              total={totalPages}
              value={page}
              onChange={(newPage) => setPage(newPage)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
