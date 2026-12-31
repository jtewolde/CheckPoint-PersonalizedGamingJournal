"use client";

import { Button, Text, Image, ThemeIcon } from "@mantine/core";
import { UserRoundPlus, Search, Flame } from "lucide-react";
import { FeaturesGrid } from "../components/Features/Features";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/Authcontext";
import { useMediaQuery } from "@mantine/hooks";
import { motion } from "motion/react";

import classes from "./page.module.css";
import Questions from "@/components/FrequentQuestions/FrequentQuestions";
import TrendingSection from "@/components/Sections/TrendingSection/TrendingSection";
import CheckpointLogo from "../../public/LandingPageLogoFinal.png";

const features = [
  {
    title: "Your Game Library Awaits",
    description:
      "Browse and manage your entire game collection effortlessly. Sort, filter, and explore your library with an interface designed around gamers. Whether you're checking your backlog or searching for something new to play, your library is always organized and easy to navigate.",
    image: "/NewLibrary.png",
    alt: "CheckPoint game library",
    reverse: false,
  },
  {
    title: "Dive into Game Details",
    description:
      "View detailed information for every game, including descriptions, platforms, screenshots, and similar titles. Discover new games tailored to your interests, and add them to your library with a single click.",
    image: "/GameDetails.png",
    alt: "CheckPoint game details page",
    reverse: true,
  },
  {
    title: "Your Personal Gaming Journal",
    description:
      "Keep track of your gaming journey with journal entries. Write about your gaming experiences, document your achievements, and reflect on your progress. Capture memorable quests, challenging boss fights, and everything in between.",
    image: "/NewJournal.png",
    alt: "CheckPoint gaming journal",
    reverse: false,
  },
  {
    title: "Track Your Play Sessions",
    description:
      "Log every gaming session and visualize your activity over time with a built-in heatmap. See when you played, how long you spent, and what you accomplished—so you always know exactly where you left off.",
    image: "/NewSessionsPage.png",
    alt: "CheckPoint play session calendar",
    reverse: true,
  },
];

function FeatureShowcase({ feature }: { feature: (typeof features)[number] }) {
  return (
    <motion.section
      className={classes.featureShowcase}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div
        className={
          feature.reverse
            ? `${classes.imageContainer} ${classes.imageReverseContainer}`
            : classes.imageContainer
        }
      >
        <div className={classes.imageFrame}>
          <Image
            src={feature.image}
            alt={feature.alt}
            className={classes.image}
          />
        </div>

        <div className={classes.imageTextContainer}>
          <span className={classes.featureEyebrow}>CHECKPOINT FEATURES</span>

          <Text className={classes.featureTitle}>{feature.title}</Text>

          <Text className={classes.featureDescription}>
            {feature.description}
          </Text>
        </div>
      </div>
    </motion.section>
  );
}

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const isMobile = useMediaQuery("(max-width: 646px)");

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  const handleCreateAccount = () => {
    router.push("/auth/signup");
  };

  return (
    <main className={classes.hero}>
      <div className={classes.backgroundOverlay}>
        <div className={classes.contentContainer}>
          <div className={classes.mainContent}>
            {/* Hero */}
            <motion.section
              className={classes.heroSection}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className={classes.logoContainer}>
                <Image
                  src={CheckpointLogo.src}
                  alt="CheckPoint"
                  className={classes.landingLogo}
                />

                <Text className={classes.subtitle}>
                  Never lose your progress.
                </Text>
              </div>

              <Text className={classes.description}>
                Keep your entire gaming collection organized, track every play
                session, capture your favorite moments, and always know exactly
                where you left off.
              </Text>

              <div className={classes.buttonContainer}>
                <Button
                  className={classes.createAccountButton}
                  variant="gradient"
                  gradient={{ from: "#7938f5", to: "#a855f7", deg: 100 }}
                  size="lg"
                  radius="md"
                  fullWidth={isMobile}
                  rightSection={<UserRoundPlus size={19} />}
                  onClick={handleCreateAccount}
                >
                  Get Started Free
                </Button>

                <Button
                  className={classes.discoverButton}
                  variant="outline"
                  color="gray"
                  size="lg"
                  radius="md"
                  fullWidth={isMobile}
                  rightSection={<Search size={19} />}
                  onClick={() => router.push("/discover")}
                >
                  Discover Games
                </Button>
              </div>
            </motion.section>

            {/* Trending Games */}
            <motion.section
              className={classes.trendingSection}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
            >
              <div className={classes.sectionHeader}>
                <div className={classes.sectionHeading}>
                  <ThemeIcon
                    size={42}
                    radius="md"
                    className={classes.sectionIcon}
                  >
                    <Flame size={24} />
                  </ThemeIcon>

                  <h2 className={classes.titleText}>Trending Games</h2>
                </div>

                <Text className={classes.trendingDescription}>
                  Explore the hottest games capturing attention today.
                </Text>
              </div>

              <TrendingSection />
            </motion.section>

            {/* Features Grid */}
            <motion.section
              className={classes.FeatureSection}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
            >
              <FeaturesGrid />
            </motion.section>

            {/* Feature Showcases */}
            <div className={classes.featureList}>
              {features.map((feature) => (
                <FeatureShowcase key={feature.title} feature={feature} />
              ))}
            </div>

            {/* FAQ */}
            <motion.section
              className={classes.faqSection}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
            >
              <div className={classes.faqHeader}>
                <span className={classes.featureEyebrow}>GOT QUESTIONS?</span>

                <h2 className={classes.faqTitle}>Frequently Asked Questions</h2>

                <Text className={classes.faqSubtitle}>
                  Everything you need to know before starting your gaming
                  journey with CheckPoint.
                </Text>
              </div>

              <Questions />
            </motion.section>
          </div>
        </div>
      </div>
    </main>
  );
}
