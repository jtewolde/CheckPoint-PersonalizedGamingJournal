import {
  Pin,
  Notebook,
  Library,
  BotMessageSquare,
  Gamepad2,
  Smartphone,
} from "lucide-react";

import { SimpleGrid, Text, ThemeIcon } from "@mantine/core";
import classes from "./Features.module.css";

export const featuresData = [
  {
    icon: Pin,
    title: "Track Your Game Progress",
    description:
      "Monitor your overall progress across games, including milestones, achievements, and completion status.",
    iconColor: "#d879ed",
  },
  {
    icon: Notebook,
    title: "Personalized Journal",
    description:
      "Write session recaps, strategies, and personal notes to document your gaming journey.",
    iconColor: "#83a5ff",
  },
  {
    icon: Library,
    title: "Game Library Management",
    description:
      "Organize your games into categories like Currently Playing, Backlog, and Completed for easy tracking.",
    iconColor: "#ff8585",
  },
  {
    icon: BotMessageSquare,
    title: "Log Play Sessions",
    description:
      "Record each gaming session with playtime, activities, and notes to build a detailed history of your gameplay.",
    iconColor: "#bd8aff",
  },
  {
    icon: Gamepad2,
    title: "Discover Game Details",
    description:
      "Access rich game details including release dates, genres, ratings, screenshots, and more to learn about your favorite titles from IGDB.",
    iconColor: "#7cdb9a",
  },
  {
    icon: Smartphone,
    title: "Responsive Everywhere",
    description:
      "Enjoy a seamless experience on both desktop and mobile devices, perfect for logging sessions on the go.",
    iconColor: "#f0bd71",
  },
];

type FeatureProps = {
  icon: React.ElementType;
  title: string;
  description: string;
  iconColor: string;
};

const Feature = ({
  icon: Icon,
  title,
  description,
  iconColor,
}: FeatureProps) => (
  <article className={classes.feature}>
    <div className={classes.featureTop}>
      <ThemeIcon
        variant="light"
        radius="md"
        size={48}
        className={classes.icon}
        style={{
          color: iconColor,
          backgroundColor: `${iconColor}18`,
        }}
      >
        <Icon size={24} strokeWidth={1.9} />
      </ThemeIcon>

      <span className={classes.featureAccent} />
    </div>

    <Text className={classes.featureTitle}>{title}</Text>

    <Text className={classes.featureDescription}>{description}</Text>
  </article>
);

export function FeaturesGrid() {
  return (
    <section className={classes.wrapper}>
      <div className={classes.featureTextContainer}>
        <span className={classes.eyebrow}>BUILT FOR YOUR GAMING JOURNEY</span>

        <Text component="h2" className={classes.featuresHeader}>
          Everything You Need to Track Your Gaming Journey
        </Text>

        <Text className={classes.featuresSubHeader}>
          Organize your library, record play sessions, write journal entries,
          and discover new games—all from one clean and intuitive place.
        </Text>
      </div>

      <SimpleGrid
        cols={{ base: 1, sm: 2, lg: 3 }}
        spacing={{ base: "md", md: "lg" }}
        className={classes.featuresGrid}
      >
        {featuresData.map((feature) => (
          <Feature key={feature.title} {...feature} />
        ))}
      </SimpleGrid>
    </section>
  );
}
