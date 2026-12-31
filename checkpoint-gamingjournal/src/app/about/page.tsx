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
} from "@mantine/core";

import {
  Search,
  NotebookPen,
  Library,
  ChartNoAxesCombined,
  CalendarDays,
  Gamepad2,
  Code2,
  Lightbulb,
} from "lucide-react";

import classes from "./about.module.css";

const features = [
  {
    icon: Search,
    title: "Game Discovery",
    description:
      "Explore trending and upcoming games through our IGDB-powered game database.",
  },
  {
    icon: NotebookPen,
    title: "Gaming Journals",
    description:
      "Document gaming sessions, memorable moments, and personal experiences.",
  },
  {
    icon: Library,
    title: "Game Library",
    description:
      "Organize your collection, manage your backlog, and keep track of the games you play.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Progress Tracking",
    description:
      "Keep track of your gaming activity and visualize your progress through statistics.",
  },
  {
    icon: CalendarDays,
    title: "Gaming Goals",
    description:
      "Set personal gaming goals and plan what you want to accomplish next.",
  },
  {
    icon: Gamepad2,
    title: "Achievements & Milestones",
    description:
      "Document important accomplishments and celebrate your gaming progress.",
  },
];

export default function AboutPage() {
  return (
    <main className={classes.main}>
      <Stack gap="xl" className={classes.content}>
        {/* Page Header */}
        <Stack gap="sm" className={classes.header}>
          <Text className={classes.eyebrow}>WELCOME TO CHECKPOINT</Text>

          <Title order={1} className={classes.title}>
            Your Gaming Journey, Organized.
          </Title>

          <Text className={classes.description}>
            CheckPoint is your personal gaming companion. Organize your
            collection, document your experiences, and keep track of your
            progress throughout your gaming journey.
          </Text>

          <Group gap="xs" className={classes.tags}>
            <Text className={classes.tag}>Game Library</Text>
            <Text className={classes.tag}>Gaming Journal</Text>
            <Text className={classes.tag}>Progress Tracking</Text>
          </Group>
        </Stack>

        <Divider className={classes.divider} />

        {/* Introduction */}
        <section className={classes.introduction}>
          <Stack gap="lg">
            <div className={classes.section}>
              <Title order={2} className={classes.sectionTitle}>
                What is CheckPoint?
              </Title>

              <Text className={classes.text}>
                CheckPoint is a web application designed for gamers who want to
                stay organized and keep track of their gaming experiences. It
                brings together game library management, journal-style session
                logging, and progress tracking into one place.
              </Text>
            </div>

            <div className={classes.section}>
              <Title order={2} className={classes.sectionTitle}>
                Our Mission
              </Title>

              <Text className={classes.text}>
                Gaming is about more than just completing games. It's about the
                experiences, accomplishments, and memories along the way.
                CheckPoint was created to give gamers a place to document those
                experiences, stay motivated, manage their backlog, and reflect
                on their progress.
              </Text>
            </div>
          </Stack>
        </section>

        <Divider className={classes.divider} />

        {/* Features */}
        <section>
          <Stack gap="xs" mb="lg">
            <Title order={2} className={classes.sectionTitle}>
              What CheckPoint Offers
            </Title>

            <Text className={classes.text}>
              Tools designed to help you organize, track, and document your
              gaming experiences.
            </Text>
          </Stack>

          <SimpleGrid
            cols={{ base: 1, sm: 2, lg: 3 }}
            spacing="md"
            verticalSpacing="md"
          >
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
                      <Icon size={21} />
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

        <Divider className={classes.divider} />

        {/* Developer */}
        <section>
          <Paper className={classes.developerCard} radius="md" p="lg">
            <Group align="flex-start" gap="md" wrap="nowrap">
              <ThemeIcon size={46} radius="md" variant="light" color="violet">
                <Code2 size={23} />
              </ThemeIcon>

              <Stack gap="xs" style={{ flex: 1 }}>
                <Title order={2} className={classes.sectionTitle}>
                  About the Developer
                </Title>

                <Text className={classes.text}>
                  CheckPoint is a personal project created by Joseph Tewolde,
                  combining a passion for gaming with an interest in software
                  development. Built using modern web technologies such as
                  Next.js, React, Mantine, and TypeScript, the project continues
                  to evolve with the goal of creating a better way to organize
                  and document gaming experiences.
                </Text>
              </Stack>
            </Group>
          </Paper>
        </section>
      </Stack>
    </main>
  );
}
