"use client";

import {
  Anchor,
  Divider,
  Group,
  Spoiler,
  Stack,
  Text,
  Title,
} from "@mantine/core";

import classes from "./GameOverview.module.css";

interface GameOverviewProps {
  game: any;
}

function InfoItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className={classes.infoItem}>
      <Text className={classes.infoLabel}>{label}</Text>
      <div className={classes.infoValue}>{children}</div>
    </div>
  );
}

function formatDate(timestamp?: number) {
  if (!timestamp) return "N/A";

  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getCompanies(companies: any[], type: "developer" | "publisher") {
  return (
    companies
      ?.filter((company) => company[type])
      .map((company) => company.company?.name)
      .filter(Boolean)
      .join(", ") || "N/A"
  );
}

function InfoList({ items }: { items?: any[] }) {
  if (!items?.length) return <>N/A</>;

  return (
    <>
      {items.map((item, index) => (
        <span key={item.id ?? item.name}>
          {index > 0 && ", "}
          {item.name}
        </span>
      ))}
    </>
  );
}

const websiteCategories: Record<string, string> = {
  officialwebsite: "Official Website",
  communitywiki: "Community Wiki",
  wikipedia: "Wikipedia",
  facebook: "Facebook",
  twitter: "Twitter",
  twitch: "Twitch",
  instagram: "Instagram",
  youtube: "YouTube",
  subreddit: "Reddit",
  discord: "Discord",
  steam: "Steam",
  gog: "GOG",
  epic: "Epic",
  playstationStore: "PlayStation Store",
  playstation: "PlayStation",
  xbox: "Xbox",
};

export default function GameOverview({ game }: GameOverviewProps) {
  const ageRatings =
    game.age_ratings?.filter((rating: any) =>
      ["ESRB", "PEGI"].includes(rating.rating_category?.organization?.name),
    ) ?? [];

  return (
    <div className={classes.overviewContainer}>
      {/* ABOUT THIS GAME */}
      <section className={classes.section}>
        <Title className={classes.sectionTitle}>ABOUT THIS GAME</Title>

        <Stack gap="md">
          {/* Overview */}
          <div>
            <Title className={classes.subTitle}>Overview</Title>

            <Text className={classes.description}>
              {game.summary || "No description available."}
            </Text>
          </div>

          {/* Storyline */}
          {game.storyline && (
            <div>
              <Title className={classes.subTitle}>Storyline</Title>

              <Spoiler
                maxHeight={65}
                showLabel="Read More"
                hideLabel="Show Less"
                className={classes.spoiler}
              >
                <Text className={classes.description}>{game.storyline}</Text>
              </Spoiler>
            </div>
          )}
        </Stack>
      </section>

      <Divider />

      {/* GAME DETAILS */}
      <section className={classes.section}>
        <Title className={classes.sectionTitle}>GAME DETAILS</Title>

        <div className={classes.infoGrid}>
          <InfoItem label="Platforms">
            <InfoList items={game.platforms} />
          </InfoItem>

          <InfoItem label="Release Date">
            {formatDate(game.first_release_date)}
          </InfoItem>

          <InfoItem label="Genres">
            <InfoList items={game.genres} />
          </InfoItem>

          <InfoItem label="Themes">
            <InfoList items={game.themes} />
          </InfoItem>

          <InfoItem label="Developer">
            {getCompanies(game.involved_companies, "developer")}
          </InfoItem>

          <InfoItem label="Publisher">
            {getCompanies(game.involved_companies, "publisher")}
          </InfoItem>

          <InfoItem label="Age Rating">
            {ageRatings.length > 0
              ? ageRatings.map((rating: any, index: number) => (
                  <span key={rating.id}>
                    {index > 0 && ", "}
                    {rating.rating_category.organization.name}{" "}
                    {rating.rating_category.rating}
                  </span>
                ))
              : "N/A"}
          </InfoItem>

          <InfoItem label="Game Modes">
            <InfoList items={game.game_modes} />
          </InfoItem>

          <InfoItem label="Player Perspectives">
            <InfoList items={game.player_perspectives} />
          </InfoItem>

          <InfoItem label="Game Engine">
            <InfoList items={game.game_engines} />
          </InfoItem>

          <InfoItem label="Franchise">
            <InfoList items={game.franchises} />
          </InfoItem>

          <InfoItem label="Collection">
            <InfoList items={game.collections} />
          </InfoItem>
        </div>
      </section>

      {/* OFFICIAL LINKS */}
      {!!game.websites?.length && (
        <>
          <Divider />

          <section className={classes.section}>
            <Title className={classes.sectionTitle}>LINKS</Title>

            <Group gap="sm" wrap="wrap">
              {game.websites.map((website: any) => {
                const type = website.type?.type
                  ?.toLowerCase()
                  .replace(/[\s_-]/g, "");

                const label = websiteCategories[type];

                return (
                  <Anchor
                    key={website.id}
                    href={website.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes.websiteLink}
                  >
                    {label}
                  </Anchor>
                );
              })}
            </Group>
          </section>
        </>
      )}
    </div>
  );
}
