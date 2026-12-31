"use client";

import { Title, Text, List, Divider, Stack } from "@mantine/core";
import classes from "./PrivacyPolicy.module.css";

const privacySections = [
  {
    title: "1. Introduction",
    paragraphs: [
      'Welcome to CheckPoint ("we," "our," or "us"). CheckPoint is a gaming progress tracking and journaling application designed to help users organize their gaming libraries, document gaming sessions, track progress, and manage their gaming backlogs.',
      "This Privacy Policy explains what information may be collected when you access or use CheckPoint, how that information is used, how it may be shared, and the choices available to you regarding your personal information.",
      "By using CheckPoint, you acknowledge that you have read this Privacy Policy. Where applicable law requires consent for a particular type of data processing, we will obtain that consent separately.",
    ],
  },
  {
    title: "2. Information We Collect",
    paragraphs: [
      "Depending on how you use CheckPoint and which features you access, we may collect the following categories of information:",
    ],
    subsections: [
      {
        title: "Account Information",
        bullets: [
          "Email address and other information provided when creating or managing an account.",
          "Account identifiers and profile information associated with your CheckPoint account.",
          "Authentication-related information necessary to maintain account access. Passwords and authentication credentials may be processed by the authentication provider rather than stored directly by CheckPoint.",
        ],
      },
      {
        title: "Gaming and User-Generated Information",
        bullets: [
          "Games added to your personal gaming library or backlog.",
          "Gaming session information, including recorded progress and playtime where provided.",
          "Journal entries, notes, achievements, tags, and other content you create.",
          "Gaming preferences, goals, and other information you choose to save.",
        ],
      },
      {
        title: "Technical and Usage Information",
        bullets: [
          "Information about your browser, device, and operating system.",
          "IP address and technical information that may be included in server or security logs.",
          "Information about interactions with the Website, where collected through application logs or analytics tools.",
        ],
      },
      {
        title: "Communications",
        bullets: [
          "Information you provide when contacting us with questions, feedback, or support requests.",
        ],
      },
    ],
  },
  {
    title: "3. How We Use Your Information",
    paragraphs: [
      "We use collected information for purposes related to operating, maintaining, and improving CheckPoint. These purposes may include:",
    ],
    bullets: [
      "Creating, maintaining, and managing user accounts.",
      "Providing access to your gaming library, backlog, journals, and progress tracking features.",
      "Saving and displaying gaming sessions, journal entries, and other information you choose to record.",
      "Providing game discovery and search functionality using third-party game information services.",
      "Generating gaming statistics and visualizations based on information recorded in your account.",
      "Operating AI-assisted features when you choose to use them.",
      "Maintaining the security, reliability, and functionality of the Website.",
      "Responding to questions, feedback, and support requests.",
      "Identifying and addressing technical problems, abuse, or unauthorized activity.",
      "Complying with applicable legal obligations.",
    ],
  },
  {
    title: "4. Gaming Journals and User-Generated Content",
    paragraphs: [
      "CheckPoint allows you to create personal gaming journals, record gaming sessions, maintain a game library, and save other information about your gaming experiences.",
      "This information is associated with your account so that you can access and manage your gaming history and progress.",
      "Your personal gaming content is not intended to be publicly displayed unless a feature explicitly provides that functionality. We do not claim ownership of original journal entries or other content you create.",
      "You are responsible for the information you choose to enter into CheckPoint. Avoid including sensitive personal information that is not necessary for using the application.",
    ],
  },
  {
    title: "5. Third-Party Services and Data Sources",
    paragraphs: [
      "CheckPoint relies on certain third-party services and data sources to provide its functionality. These services may process technical information or other information necessary to fulfill their respective functions.",
    ],
    subsections: [
      {
        title: "IGDB and Twitch",
        paragraphs: [
          "CheckPoint uses the Internet Game Database (IGDB) to retrieve video game information and metadata for its game discovery and library features.",
          "The IGDB API uses Twitch-related authentication to authorize requests for game information. This integration is used to retrieve game data and does not, by itself, mean that users must sign in to CheckPoint using a Twitch account.",
          "Game information is provided by an external source and may be incomplete, inaccurate, or subject to change. IGDB and Twitch operate under their own privacy policies and terms.",
        ],
      },
      {
        title: "Other Third-Party Providers",
        paragraphs: [
          "CheckPoint may rely on additional third-party providers for hosting, authentication, database services, infrastructure, or other application functionality.",
          "These providers may process information on our behalf as necessary to operate the Website. Their handling of information is governed by their respective privacy policies and contractual obligations.",
        ],
      },
    ],
  },
  {
    title: "7. Cookies and Similar Technologies",
    paragraphs: [
      "CheckPoint and its service providers may use cookies, session identifiers, or similar technologies when necessary to operate the Website.",
      "These technologies may be used to maintain login sessions, support account functionality, remember relevant preferences, and help protect the Service.",
      "If analytics or additional tracking technologies are introduced, this policy should be updated to explain what information they collect and how you can manage your preferences.",
      "You can manage or restrict cookies through your browser settings. However, disabling certain cookies may affect the functionality of CheckPoint.",
    ],
  },
  {
    title: "8. Data Sharing and Disclosure",
    paragraphs: [
      "We do not sell your personal information. However, certain information may be disclosed when necessary to provide and maintain CheckPoint.",
    ],
    bullets: [
      "Service Providers: Information may be processed by hosting, database, authentication, infrastructure, and AI providers that help operate the application.",
      "Third-Party Integrations: Information may be transmitted to external services when necessary to provide requested features, such as game information searches or AI responses.",
      "Legal Requirements: Information may be disclosed when required by applicable law, legal process, or valid governmental requests.",
      "Security and Protection: Information may be used or disclosed when reasonably necessary to investigate security incidents, prevent misuse, or protect the rights and safety of users and the Service.",
    ],
    footer:
      "Third-party providers are expected to process information only as necessary for their services and in accordance with applicable requirements. Their independent privacy practices may also apply.",
  },
  {
    title: "9. Data Storage and Security",
    paragraphs: [
      "We take reasonable steps to protect the information associated with CheckPoint accounts and reduce the risk of unauthorized access, disclosure, alteration, or destruction.",
      "Depending on the services used to operate CheckPoint, information may be stored and processed using third-party hosting, database, and infrastructure providers.",
      "Although we take reasonable precautions, no website, application, or electronic storage system can be guaranteed to be completely secure. We cannot guarantee absolute protection against every possible security incident.",
    ],
  },
  {
    title: "10. Data Retention and Account Deletion",
    paragraphs: [
      "We retain personal information for as long as reasonably necessary to provide CheckPoint, maintain user accounts, fulfill the purposes described in this policy, and comply with applicable legal obligations.",
      "If you choose to delete your account, associated personal information and gaming content will be handled according to the account deletion process implemented by CheckPoint.",
      "Some information may remain temporarily in backups or be retained when necessary for legal, security, or administrative purposes. Where retained, such information will be handled in accordance with applicable requirements.",
      "If you have questions about account deletion or information that remains after deletion, you can contact us through the Contact Us page.",
    ],
  },
  {
    title: "11. Your Privacy Rights and Choices",
    paragraphs: [
      "Depending on your location and applicable privacy laws, you may have certain rights regarding your personal information. These rights may include:",
    ],
    bullets: [
      "Access: Request information about the personal information we maintain about you.",
      "Correction: Request that inaccurate or incomplete personal information be corrected.",
      "Deletion: Request deletion of personal information associated with your account, subject to applicable exceptions.",
      "Withdrawal of Consent: Withdraw consent where processing is based on your consent.",
      "Data Portability: Request a copy of certain personal information in a portable format where applicable.",
      "Privacy Inquiries: Ask questions about how your information is collected, used, or disclosed.",
    ],
    footer:
      "To submit a privacy-related request, contact us through the Contact Us page. We may need to verify your identity before fulfilling certain requests. Your rights and available options depend on applicable law.",
  },
  {
    title: "12. Children's Privacy",
    paragraphs: [
      "CheckPoint is not directed toward children under the age of 13, and we do not knowingly collect personal information from children under 13.",
      "If we become aware that personal information has been collected from a child under 13 without the required authorization, we will take appropriate steps to address and delete that information as required by applicable law.",
      "If you believe a child has provided personal information to CheckPoint, please contact us.",
    ],
  },
  {
    title: "13. Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes to CheckPoint, its features, third-party integrations, data-handling practices, or applicable legal requirements.",
      "When changes are made, the revised policy will be published on this page along with an updated revision date.",
      "For material changes, we will provide additional notice when required by applicable law.",
    ],
  },
  {
    title: "14. Contact Information",
    paragraphs: [
      "If you have questions about this Privacy Policy, wish to exercise your privacy rights, or have concerns about how your information is handled, please contact us through the Contact Us page on CheckPoint.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className={classes.main}>
      {/* Page Header */}
      <Stack gap={6} className={classes.header}>
        <Title order={1} className={classes.title}>
          Privacy Policy
        </Title>

        <Text className={classes.description}>
          Your privacy matters to us. Learn how CheckPoint collects, uses,
          stores, and protects information when you use our application.
        </Text>

        <Text className={classes.lastUpdated}>
          Last updated: December 17, 2026
        </Text>
      </Stack>

      <Divider className={classes.divider} />

      {/* Policy Content */}
      <div className={classes.content}>
        {privacySections.map((section) => (
          <section key={section.title} className={classes.section}>
            <Title order={2} className={classes.subtitle}>
              {section.title}
            </Title>

            {section.paragraphs?.map((paragraph, index) => (
              <Text key={index} className={classes.text}>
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
                {section.bullets.map((bullet, index) => (
                  <List.Item key={index}>{bullet}</List.Item>
                ))}
              </List>
            )}

            {section.subsections?.map((subsection) => (
              <Stack key={subsection.title} gap="xs">
                <Text className={classes.subsectionTitle}>
                  {subsection.title}
                </Text>

                {"paragraphs" in subsection &&
                  subsection.paragraphs.map((paragraph, index) => (
                  <Text key={index} className={classes.text}>
                    {paragraph}
                  </Text>
                  ))}

                {"bullets" in subsection && (
                  <List className={classes.list} withPadding spacing="xs">
                    {subsection.bullets.map((bullet, index) => (
                      <List.Item key={index}>{bullet}</List.Item>
                    ))}
                  </List>
                )}
              </Stack>
            ))}

            {section.footer && (
              <Text className={classes.text}>{section.footer}</Text>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
