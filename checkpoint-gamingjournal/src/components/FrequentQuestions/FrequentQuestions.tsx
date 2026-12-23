"use client";

import { Accordion, Stack, Text, Title, ThemeIcon, Group } from "@mantine/core";

import {
  IconInfoCircle,
  IconDeviceGamepad2,
  IconBook,
  IconChartBar,
  IconUserShield,
} from "@tabler/icons-react";

import classes from "./FrequentQuestions.module.css";

const faqCategories = [
  {
    category: "General Questions",
    description: "Learn more about CheckPoint and how it works.",
    icon: IconInfoCircle,
    questions: [
      {
        question: "What is CheckPoint?",
        answer:
          "CheckPoint is a gaming progress tracker designed to help you organize your gaming library, document your experiences, and keep track of your progress. Whether you are working through your backlog, playing your favorite games, or revisiting completed adventures, CheckPoint gives you one place to manage your gaming journey.",
      },
      {
        question: "Who is CheckPoint designed for?",
        answer:
          "CheckPoint is designed for gamers who enjoy keeping track of the games they play. Whether you focus on completing your backlog, collecting achievements, exploring new games, or documenting memorable experiences, CheckPoint provides tools to organize and reflect on your gaming activities.",
      },
      {
        question:
          "How is CheckPoint different from other game tracking applications?",
        answer:
          "CheckPoint combines game library management with personal gaming journals and progress tracking. Instead of simply marking a game as played or completed, you can document your experiences, record accomplishments, and reflect on your gaming journey over time.",
      },
      {
        question: "Is CheckPoint free to use?",
        answer:
          "Yes! CheckPoint is free to use. You can create an account and access its available features without a paid subscription.",
      },
      {
        question: "Do I need an account to use CheckPoint?",
        answer:
          "Yes. An account is required to access your personal gaming library, journal entries, and dashboard. Signing in allows CheckPoint to associate your saved information with your account.",
      },
    ],
  },
  {
    category: "Game Library",
    description: "Questions about managing and organizing your games.",
    icon: IconDeviceGamepad2,
    questions: [
      {
        question: "How do I add a game to my library?",
        answer:
          "You can browse available games and add the titles you want to track to your personal collection. Once added, you can manage their details and organize them based on your gaming progress.",
      },
      {
        question: "What do the different game statuses mean?",
        answer:
          "CheckPoint organizes your library into three main categories: Currently Playing, Backlog, and Completed. Currently Playing contains games you are actively playing, Backlog contains games you plan to play, and Completed contains games you have finished.",
      },
      {
        question: "Can I move games between different categories?",
        answer:
          "Yes. You can update a game’s status as your gaming plans change. For example, you can move a game from your Backlog to Currently Playing when you start it, and eventually move it to Completed when you finish.",
      },
      {
        question: "Can I discover new games through CheckPoint?",
        answer:
          "Yes! You can explore trending and upcoming games to discover titles that interest you. When you find something you want to play, you can add it to your collection to keep track of it.",
      },
      {
        question: "Can I update a game after adding it?",
        answer:
          "Yes. You can manage your game information and update its details as needed, allowing your collection to reflect your current gaming activities.",
      },
    ],
  },
  {
    category: "Gaming Journal",
    description: "Learn how to document your gaming experiences.",
    icon: IconBook,
    questions: [
      {
        question: "What is a gaming journal?",
        answer:
          "A gaming journal is a place to document your experiences while playing games. You can record your progress, memorable moments, accomplishments, and personal thoughts. It provides a way to look back on your gaming history beyond simply knowing which games you completed.",
      },
      {
        question: "Why should I keep a gaming journal?",
        answer:
          "A gaming journal helps preserve memorable experiences, track accomplishments, and reflect on your progress. Whether you want to remember a difficult boss fight, document a major story moment, or record your thoughts after finishing a game, your journal gives those experiences a place to live.",
      },
      {
        question: "How do I create a journal entry?",
        answer:
          "Select a game from your collection and use its journal functionality to create an entry. You can document your latest session, write about important events, and record your thoughts about the game.",
      },
      {
        question: "Can I edit or delete journal entries?",
        answer:
          "Yes. You can edit or delete your existing journal entries whenever necessary. This allows you to correct information, add additional thoughts, or remove entries you no longer want to keep.",
      },
      {
        question: "Do I have to write an entry after every gaming session?",
        answer:
          "Not at all! You can create journal entries whenever you want. Some users may prefer documenting every session, while others may only want to record major accomplishments or memorable moments.",
      },
    ],
  },
  {
    category: "Progress & Statistics",
    description: "Questions about tracking your gaming achievements.",
    icon: IconChartBar,
    questions: [
      {
        question: "How do I keep track of my gaming progress?",
        answer:
          "Add games to your library and update their status as you play. You can use journal entries and available progress-tracking features to document your accomplishments and keep track of your gaming journey.",
      },
      {
        question: "Can I set personal gaming goals?",
        answer:
          "CheckPoint provides ways to organize your gaming progress and keep track of your goals. You can use your library and journal to document what you want to accomplish and reflect on your progress.",
      },
      {
        question: "What happens when I mark a game as completed?",
        answer:
          "When you mark a game as completed, it moves into your Completed collection. This helps you distinguish finished games from titles you are currently playing or still plan to experience.",
      },
      {
        question: "Can I look back at my gaming history?",
        answer:
          "Yes. Your gaming journal provides a history of your documented experiences. You can revisit previous entries and reflect on your accomplishments and memorable gaming moments.",
      },
    ],
  },
  {
    category: "Account & Privacy",
    description: "Information about your account and personal data.",
    icon: IconUserShield,
    questions: [
      {
        question: "Will my data sync across devices?",
        answer:
          "Your account allows you to access your saved CheckPoint information when signing in on supported devices. Your gaming library and journal information are associated with your account.",
      },
      {
        question: "Is my information private?",
        answer:
          "CheckPoint is designed to keep your personal gaming information associated with your account. You can review the Privacy Policy to learn more about how your information is collected, stored, and handled.",
      },
      {
        question: "Can I access CheckPoint on my phone?",
        answer:
          "CheckPoint is a web application designed to be accessible through modern web browsers. You can access it from supported desktop and mobile browsers.",
      },
      {
        question: "Where can I get additional help?",
        answer:
          "If you have additional questions, encounter an issue, or want to provide feedback, visit the Contact page to get in touch.",
      },
    ],
  },
];

export default function Questions() {
  return (
    <Stack gap="xl" className={classes.container}>
      {faqCategories.map((category) => {
        const CategoryIcon = category.icon;

        return (
          <Stack key={category.category} gap="sm" className={classes.category}>
            <Group gap="sm" className={classes.categoryHeader}>
              <ThemeIcon
                size={38}
                radius="md"
                variant="gradient"
                gradient={{ from: "#7938f5", to: "#a855f7", deg: 100 }}
              >
                <CategoryIcon size={21} />
              </ThemeIcon>

              <div>
                <Title order={3} className={classes.categoryTitle}>
                  {category.category}
                </Title>

                <Text className={classes.categoryDescription}>
                  {category.description}
                </Text>
              </div>
            </Group>

            <Accordion
              variant="separated"
              radius="md"
              className={classes.accordion}
            >
              {category.questions.map((item) => (
                <Accordion.Item
                  key={item.question}
                  value={item.question}
                  className={classes.item}
                >
                  <Accordion.Control className={classes.control}>
                    {item.question}
                  </Accordion.Control>

                  <Accordion.Panel>
                    <Text className={classes.answer}>{item.answer}</Text>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Stack>
        );
      })}
    </Stack>
  );
}
