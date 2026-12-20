"use client";

import {
  Title,
  Text,
  Paper,
  SimpleGrid,
  ThemeIcon,
  Stack,
  Group,
  Anchor,
} from "@mantine/core";

import {
  ChartNoAxesCombined,
  Images,
  Trophy,
  Clapperboard,
  ArrowUpRight,
  Lightbulb,
} from "lucide-react";

import Link from "next/link";

import classes from "./roadmap.module.css";

const roadMapItems = [
  {
    title: "Statistics & Analytics",
    description:
      "Explore detailed insights into your gaming habits, including playtime, genres, completed games, and achievements.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Photo Gallery",
    description:
      "Upload, organize, and revisit screenshots and photos from your favorite gaming experiences.",
    icon: Images,
  },
  {
    title: "Achievement & Trophy Tracking",
    description:
      "Connect gaming platforms like PlayStation, Xbox, and Steam to automatically track achievements and trophy progress.",
    icon: Trophy,
  },
  {
    title: "Rich Media Journal Entries",
    description:
      "Make your gaming journal more personal by attaching screenshots, short video clips, and Twitch or YouTube links.",
    icon: Clapperboard,
  },
];

export default function RoadmapPage() {
  return (
    <main className={classes.roadmap}>
      {/* Page Header */}
      <Stack gap="sm" className={classes.header}>
        <Text className={classes.eyebrow}>WHAT'S COMING NEXT</Text>

        <Title order={1} className={classes.title}>
          Roadmap
        </Title>

        <Text className={classes.description}>
          Check out what we're planning for CheckPoint. We're continuously
          exploring new ways to improve your gaming experience, organize your
          library, and make tracking your progress even better.
        </Text>
      </Stack>

      {/* Roadmap Cards */}
      <SimpleGrid
        cols={{ base: 1, sm: 2 }}
        spacing="lg"
        className={classes.grid}
      >
        {roadMapItems.map((item) => {
          const Icon = item.icon;

          return (
            <Paper key={item.title} className={classes.card} radius="lg" p="lg">
              <Stack gap="md">
                <Group justify="space-between" align="center">
                  <ThemeIcon
                    size={46}
                    radius="md"
                    variant="light"
                    color="violet"
                    className={classes.icon}
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </ThemeIcon>

                  <Text className={classes.featureLabel}>FEATURE IDEA</Text>
                </Group>

                <Stack gap={6}>
                  <Title order={3} className={classes.cardTitle}>
                    {item.title}
                  </Title>

                  <Text className={classes.cardDescription}>
                    {item.description}
                  </Text>
                </Stack>
              </Stack>
            </Paper>
          );
        })}
      </SimpleGrid>

      {/* Suggestion Section */}
      <Paper className={classes.suggestion} radius="lg" p="lg">
        <Group align="center" wrap="nowrap">
          <ThemeIcon size={44} radius="md" variant="light" color="violet">
            <Lightbulb size={22} />
          </ThemeIcon>

          <Stack gap={4} style={{ flex: 1 }}>
            <Title order={3} className={classes.suggestionTitle}>
              Have an idea?
            </Title>

            <Text className={classes.suggestionDescription}>
              Have a feature you'd like to see in CheckPoint? We'd love to hear
              your suggestions and feedback.
            </Text>

            <Anchor
              component={Link}
              href="/about/contact"
              className={classes.contactLink}
            >
              Suggest a feature
              <ArrowUpRight size={16} />
            </Anchor>
          </Stack>
        </Group>
      </Paper>
    </main>
  );
}
