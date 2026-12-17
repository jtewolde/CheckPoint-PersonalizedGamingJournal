"use client";

import {
  Paper,
  NavLink,
  Stack,
  Box,
  Flex,
  Burger,
  Group,
  Text,
} from "@mantine/core";

import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import {
  ReceiptText,
  FileLock,
  AppWindow,
  MailPlus,
  ShieldQuestion,
  Map,
  Settings2,
} from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

import classes from "./about.module.css";

const navigationItems = [
  {
    label: "About",
    href: "/about",
    icon: AppWindow,
  },
  {
    label: "Terms of Service",
    href: "/about/terms",
    icon: ReceiptText,
  },
  {
    label: "Privacy Policy",
    href: "/about/privacy",
    icon: FileLock,
  },
  {
    label: "Contact Us",
    href: "/about/contact",
    icon: MailPlus,
  },
  {
    label: "Roadmap",
    href: "/about/roadmap",
    icon: Map,
  },
  {
    label: "FAQ",
    href: "/about/FAQ",
    icon: ShieldQuestion,
  },
];

export default function AboutLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const isMobile = useMediaQuery("(max-width: 48em)");
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <Flex className={classes.layout} direction={{ base: "column", sm: "row" }}>
      {/* Mobile Header */}
      {isMobile && (
        <Group className={classes.mobileHeader}>
          <Group gap="sm">
            <Settings2 size={21} />
            <Text fw={600} size="md">
              Settings & Information
            </Text>
          </Group>

          <Burger
            opened={opened}
            onClick={toggle}
            size="sm"
            aria-label="Toggle navigation"
          />
        </Group>
      )}

      {/* Sidebar */}
      {(!isMobile || opened) && (
        <Paper component="aside" className={classes.sidebar} radius={0}>
          <Stack gap={2}>
            {!isMobile && (
              <Box className={classes.sidebarHeader}>
                <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                  Information
                </Text>
              </Box>
            )}

            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <NavLink
                  key={item.href}
                  component={Link}
                  href={item.href}
                  label={item.label}
                  leftSection={<Icon size={19} strokeWidth={1.8} />}
                  active={active}
                  className={classes.navLink}
                  onClick={() => {
                    if (isMobile) close();
                  }}
                />
              );
            })}
          </Stack>
        </Paper>
      )}

      {/* Main Content */}
      <Box component="main" className={classes.main}>
        <Box className={classes.content}>{children}</Box>
      </Box>
    </Flex>
  );
}
