"use client";

import {
  Container,
  Title,
  Text,
  Paper,
  Stack,
  Group,
  ThemeIcon,
  Divider,
} from "@mantine/core";

import { IconHelpCircle, IconMessageCircle } from "@tabler/icons-react";

import Questions from "@/components/FrequentQuestions/FrequentQuestions";
import classes from "./FAQ.module.css";

export default function FAQ() {
  return (
    <div className={classes.main}>
      <Container size="lg" className={classes.content}>
        {/* Page Header */}
        <Stack gap={8} className={classes.header}>
          <Group gap="sm">
            <ThemeIcon
              size={42}
              radius="md"
              variant="gradient"
              gradient={{ from: "#7938f5", to: "#a855f7", deg: 100 }}
            >
              <IconHelpCircle size={26} />
            </ThemeIcon>

            <Title order={1} className={classes.title}>
              Frequently Asked Questions
            </Title>
          </Group>

          <Text className={classes.description}>
            Have questions about CheckPoint? Find answers to common questions
            about managing your game library, tracking progress, and using your
            gaming journal.
          </Text>
        </Stack>

        {/* FAQ Content */}
        <Paper className={classes.faqPanel} radius="lg" p="xl">
          <Stack gap="lg">
            <div>
              <Title order={3} className={classes.sectionTitle}>
                How can we help?
              </Title>

              <Text className={classes.sectionDescription}>
                Browse the questions below to learn more about CheckPoint and
                its features.
              </Text>
            </div>

            <Divider color="rgba(255,255,255,0.12)" />

            <Questions />
          </Stack>
        </Paper>

        {/* Support Section */}
        <Paper className={classes.supportPanel} radius="lg" p="lg">
          <Group justify="space-between" align="center">
            <Group gap="md">
              <ThemeIcon
                size={44}
                radius="md"
                variant="gradient"
                gradient={{ from: "#7938f5", to: "#a855f7", deg: 100 }}
              >
                <IconMessageCircle size={25} />
              </ThemeIcon>

              <div>
                <Text fw={600} c="white">
                  Still have questions?
                </Text>

                <Text size="sm" c="dimmed">
                  Get in touch if you need additional help.
                </Text>
              </div>
            </Group>
          </Group>
        </Paper>
      </Container>
    </div>
  );
}
