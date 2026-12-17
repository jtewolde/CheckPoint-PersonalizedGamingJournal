"use client";

import {
  Title,
  Text,
  SimpleGrid,
  Paper,
  Group,
  Stack,
  Divider,
  ThemeIcon,
  Box,
} from "@mantine/core";

import {
  Search,
  NotebookPen,
  Library,
  ChartNoAxesCombined,
  CalendarDays,
  Gamepad2,
  Code2,
} from "lucide-react";

import classes from "./about.module.css";

const features = [
  {
    icon: Search,
    title: "Game Discovery",
    description:
      "Search and discover games with ease using our extensive IGDB-powered game database.",
  },
  {
    icon: NotebookPen,
    title: "Gaming Journals",
    description:
      "Record gaming sessions, document experiences, and keep track of your progress.",
  },
  {
    icon: Library,
    title: "Game Library",
    description:
      "Organize your gaming library and backlog using custom tags and filters.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Progress Tracking",
    description:
      "Visualize your gaming activity and progress through charts and statistics.",
  },
  {
    icon: CalendarDays,
    title: "Gaming Goals",
    description:
      "Plan future gaming sessions and set goals for your gaming journey.",
  },
  {
    icon: Gamepad2,
    title: "Achievements & Milestones",
    description:
      "Celebrate your gaming achievements and milestones with personalized tracking.",
  },
];

export default function AboutPage() {
  return (
    <main className={classes.main}>
      {/* Page Header */}
      <Stack gap={6} className={classes.header}>
        <Title order={1} className={classes.title}>
          About CheckPoint
        </Title>

        <Text className={classes.subtitle}>
          Your gaming journey, organized. Learn more about CheckPoint and what
          makes it your personal gaming companion.
        </Text>
      </Stack>

      <Divider className={classes.divider} />

      <Stack gap={32} className={classes.content}>
        {/* Introduction */}
        <section>
          <Text className={classes.intro}>
            CheckPoint is a web application designed for gamers to track their
            progress in the games they are playing and plan to play in the
            future. It helps users log gaming sessions, create journal entries,
            and visualize their progress over time. With CheckPoint, you'll
            never forget where you left off in a game!
          </Text>
        </section>

        {/* Mission */}
        <section>
          <Stack gap="xs">
            <Title order={2} className={classes.sectionTitle}>
              Our Mission
            </Title>

            <Text className={classes.text}>
              The purpose of creating CheckPoint is to solve a problem many
              gamers face: forgetting where they left off in a game, losing
              track of achievements, or feeling overwhelmed by a growing
              backlog. CheckPoint helps gamers stay organized, motivated, and
              reflective by providing a personal space to log progress, record
              achievements, and plan their gaming journey with clarity.
            </Text>
          </Stack>
        </section>

        {/* Features */}
        <section>
          <Stack gap="xs" mb="lg">
            <Title order={2} className={classes.sectionTitle}>
              What CheckPoint Offers
            </Title>

            <Text className={classes.text}>
              Everything you need to organize, track, and document your gaming
              experiences.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Paper
                  key={feature.title}
                  className={classes.featureCard}
                  radius="md"
                  p="lg"
                >
                  <Stack gap="sm">
                    <ThemeIcon
                      size={42}
                      radius="md"
                      variant="light"
                      color="violet"
                    >
                      <Icon size={22} />
                    </ThemeIcon>

                    <Text className={classes.featureTitle}>
                      {feature.title}
                    </Text>

                    <Text className={classes.featureDescription}>
                      {feature.description}
                    </Text>
                  </Stack>
                </Paper>
              );
            })}
          </SimpleGrid>
        </section>

        {/* Developer */}
        <section>
          <Paper className={classes.developerCard} radius="md" p="lg">
            <Group align="flex-start" gap="md" wrap="nowrap">
              <ThemeIcon size={46} radius="md" variant="light" color="violet">
                <Code2 size={24} />
              </ThemeIcon>

              <Stack gap="xs">
                <Title order={2} className={classes.sectionTitle}>
                  About the Developer
                </Title>

                <Text className={classes.text}>
                  CheckPoint is a passion project built by Joseph Tewolde,
                  combining a love for gaming with modern web development
                  technologies like Next.js, Mantine, and TypeScript. The goal
                  is to create a tool that enhances the gaming experience by
                  providing a structured way to track progress and reflect on
                  gaming journeys.
                </Text>
              </Stack>
            </Group>
          </Paper>
        </section>
      </Stack>
    </main>
  );
}
