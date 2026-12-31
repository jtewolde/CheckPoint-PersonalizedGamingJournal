"use client";

import { Title, Text, List, Divider, Stack } from "@mantine/core";
import classes from "./TOS.module.css";

const termsSections = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      'By accessing or using CheckPoint (the "Website" or "Service"), you agree to these Terms of Service ("Terms"). If you do not agree with these Terms, you should discontinue use of the Service.',
      "These Terms apply to all users who access or use CheckPoint, including registered account holders.",
    ],
  },
  {
    title: "2. Description of Service",
    paragraphs: [
      "CheckPoint is a gaming progress tracking and journaling application designed to help users organize their gaming experiences.",
      "The Service provides features that may include:",
    ],
    bullets: [
      "Searching for and discovering video games using information provided through IGDB.",
      "Maintaining a personal gaming library and organizing games with tags and filters.",
      "Recording gaming sessions, progress updates, achievements, and journal entries.",
      "Tracking gaming activity and viewing progress through charts and statistics.",
      "Planning future gaming activities and managing a personal gaming backlog.",
      "Using the CheckPoint AI assistant to ask gaming-related questions and receive recommendations.",
    ],
    footer:
      "Features may change, be updated, or become unavailable as CheckPoint continues to develop.",
  },
  {
    title: "3. User Accounts and Responsibilities",
    paragraphs: [
      "Certain features of CheckPoint require you to create an account. When creating and maintaining an account, you agree to:",
    ],
    bullets: [
      "Provide accurate information when registering and keep your account information reasonably up to date.",
      "Maintain the confidentiality of your login credentials and take responsibility for activity conducted through your account.",
      "Notify us if you become aware of unauthorized access to your account.",
      "Use the Service only for lawful purposes and in accordance with these Terms.",
    ],
    footer:
      "You are responsible for maintaining the security of your account. CheckPoint is not responsible for losses resulting from your failure to protect your login credentials, except where applicable law provides otherwise.",
  },
  {
    title: "4. User-Generated Content",
    paragraphs: [
      "CheckPoint allows users to create and store personal content, including gaming journals, session notes, progress updates, and other information related to their gaming experiences.",
      "You retain ownership of the content you create and submit to CheckPoint. By using the Service, you grant CheckPoint a limited, non-exclusive license to host, store, process, and display that content as reasonably necessary to operate and provide the Service.",
    ],
    bullets: [
      "You are responsible for the content you submit to your account.",
      "You must not upload content that infringes another person's intellectual property rights or violates applicable laws.",
      "You should not submit sensitive personal information that is unnecessary for using the Service.",
      "You are responsible for maintaining your own copies of important content.",
    ],
    footer:
      "We do not claim ownership of your personal gaming journals or other original content.",
  },
  {
    title: "5. Acceptable Use",
    paragraphs: [
      "You agree not to misuse CheckPoint or interfere with its normal operation. Prohibited activities include:",
    ],
    bullets: [
      "Attempting to gain unauthorized access to accounts, systems, databases, or other parts of the Service.",
      "Using the Service to distribute malicious software or harmful content.",
      "Attempting to disrupt, overload, exploit, or interfere with the availability or security of the Website.",
      "Reverse engineering, copying, or attempting to extract source code from the Service except where permitted by applicable law.",
      "Using automated tools, scraping, or other methods to collect data from the Service without authorization.",
      "Using CheckPoint in a manner that violates applicable laws or infringes the rights of others.",
    ],
  },
  {
    title: "6. Third-Party Services and Game Information",
    paragraphs: [
      "CheckPoint uses third-party services and data sources to provide certain functionality. Game information and metadata displayed throughout the Website may be obtained through the Internet Game Database (IGDB).",
      "Third-party services and their associated content are subject to their own terms, policies, and availability. CheckPoint does not control or guarantee the accuracy, completeness, or continued availability of information provided by these services.",
      "CheckPoint is an independent project and is not affiliated with, endorsed by, or officially connected to IGDB, Twitch, or individual video game publishers and developers.",
    ],
  },
  {
    title: "7. AI Assistant",
    paragraphs: [
      "CheckPoint may provide an AI-powered assistant to help users with gaming-related questions, recommendations, and other informational requests.",
    ],
    bullets: [
      "AI-generated responses may contain inaccurate, incomplete, or outdated information.",
      "Recommendations and responses are provided for informational and entertainment purposes.",
      "You should independently verify important information rather than relying solely on AI-generated responses.",
      "AI functionality may occasionally be unavailable, modified, or discontinued.",
    ],
    footer:
      "CheckPoint does not guarantee the accuracy or reliability of AI-generated content.",
  },
  {
    title: "8. Service Availability and Technical Issues",
    paragraphs: [
      "We aim to keep CheckPoint available and functioning properly, but we cannot guarantee uninterrupted or error-free operation.",
      "The Service may occasionally experience downtime, technical issues, maintenance, bugs, or performance limitations. We reserve the right to modify, suspend, or discontinue any part of the Service when necessary.",
      "We are not responsible for interruptions, data loss, or other issues caused by circumstances outside our reasonable control, subject to applicable law.",
    ],
  },
  {
    title: "9. Account Suspension and Termination",
    paragraphs: [
      "We reserve the right to suspend or terminate accounts that violate these Terms, compromise the security of the Service, or otherwise misuse CheckPoint.",
      "You may stop using CheckPoint and request deletion of your account and associated personal data through the available account deletion functionality or by contacting us.",
      "Following account deletion, certain information may remain temporarily in backups or be retained where required by law or for legitimate security and administrative purposes, subject to our Privacy Policy and applicable law.",
    ],
  },
  {
    title: "10. Disclaimer of Warranties",
    paragraphs: [
      'CheckPoint is provided on an "as is" and "as available" basis, to the extent permitted by applicable law.',
      "We make no warranties or guarantees that the Service will always be available, operate without errors, meet every user's expectations, or provide completely accurate information.",
      "Your use of CheckPoint is at your own discretion and risk. Nothing in these Terms excludes warranties or rights that cannot legally be excluded.",
    ],
  },
  {
    title: "11. Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, CheckPoint and its developer will not be liable for indirect, incidental, special, consequential, or punitive damages arising from or related to your use of, or inability to use, the Service.",
      "This includes, where permitted by law, loss of data, loss of profits, service interruptions, or reliance on information provided through the Website or AI assistant.",
      "Nothing in these Terms limits liability that cannot legally be limited or excluded under applicable law.",
    ],
  },
  {
    title: "12. Changes to These Terms",
    paragraphs: [
      "We may update these Terms from time to time to reflect changes to CheckPoint, its features, or applicable requirements.",
      "When changes are made, the updated Terms will be published on this page along with a revised last-updated date. Your continued use of the Service after updated Terms become effective constitutes acceptance of the revised Terms, to the extent permitted by applicable law.",
    ],
  },
  {
    title: "13. Contact Information",
    paragraphs: [
      "If you have questions, concerns, or requests regarding these Terms of Service, please contact us through the Contact Us page on CheckPoint.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <main className={classes.main}>
      <Stack gap={6} className={classes.header}>
        <Title order={1} className={classes.title}>
          Terms of Service
        </Title>

        <Text className={classes.description}>
          Please review these terms before using CheckPoint. They explain your
          responsibilities and the conditions that apply when using the Service.
        </Text>

        <Text className={classes.lastUpdated}>
          Last updated: December 17, 2026
        </Text>
      </Stack>

      <Divider className={classes.divider} />

      <div className={classes.content}>
        {termsSections.map((section, index) => (
          <section key={section.title} className={classes.section}>
            <Title order={2} className={classes.subtitle}>
              {section.title}
            </Title>

            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <Text key={paragraphIndex} className={classes.text}>
                {paragraph}
              </Text>
            ))}

            {section.bullets && (
              <List
                className={classes.list}
                withPadding
                spacing="xs"
                listStyleType="disc"
              >
                {section.bullets.map((bullet, bulletIndex) => (
                  <List.Item key={bulletIndex}>{bullet}</List.Item>
                ))}
              </List>
            )}

            {section.footer && (
              <Text className={classes.text}>{section.footer}</Text>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
