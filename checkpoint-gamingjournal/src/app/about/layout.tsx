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
  ActionIcon,
  Tooltip,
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
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";

import classes from "./layout.module.css";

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

  // Mobile navigation
  const [opened, { toggle, close }] = useDisclosure(false);

  // Desktop sidebar
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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

      {/* Desktop Sidebar */}
      {!isMobile && (
        <Paper
          component="aside"
          radius={0}
          className={`${classes.sidebar} ${
            sidebarCollapsed ? classes.sidebarCollapsed : ""
          }`}
        >
          <Stack gap={2}>
            {/* Sidebar Header */}
            <Group
              className={classes.sidebarHeader}
              justify={sidebarCollapsed ? "center" : "space-between"}
            >
              {!sidebarCollapsed && (
                <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                  Information
                </Text>
              )}

              <Tooltip
                label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                position="right"
              >
                <ActionIcon
                  variant="subtle"
                  color="gray"
                  onClick={() => setSidebarCollapsed((prev) => !prev)}
                  aria-label={
                    sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
                  }
                >
                  {sidebarCollapsed ? (
                    <PanelLeftOpen size={19} />
                  ) : (
                    <PanelLeftClose size={19} />
                  )}
                </ActionIcon>
              </Tooltip>
            </Group>

            {/* Navigation */}
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Tooltip
                  key={item.href}
                  label={item.label}
                  position="right"
                  disabled={!sidebarCollapsed}
                >
                  <NavLink
                    component={Link}
                    href={item.href}
                    label={!sidebarCollapsed ? item.label : null}
                    leftSection={<Icon size={19} strokeWidth={1.8} />}
                    active={active}
                    className={classes.navLink}
                    classNames={{
                      root: sidebarCollapsed
                        ? classes.collapsedNavLink
                        : undefined,
                    }}
                  />
                </Tooltip>
              );
            })}
          </Stack>
        </Paper>
      )}

      {/* Mobile Sidebar */}
      {isMobile && opened && (
        <Paper component="aside" radius={0} className={classes.mobileSidebar}>
          <Stack gap={2}>
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.href}
                  component={Link}
                  href={item.href}
                  label={item.label}
                  leftSection={<Icon size={19} />}
                  active={pathname === item.href}
                  className={classes.navLink}
                  onClick={close}
                />
              );
            })}
          </Stack>
        </Paper>
      )}

      {/* Main Content */}
      <Box
        component="main"
        className={`${classes.main} ${
          !isMobile && sidebarCollapsed ? classes.mainExpanded : ""
        }`}
      >
        {!isMobile && sidebarCollapsed && (
          <Tooltip label="Expand sidebar" position="right">
            <ActionIcon
              variant="subtle"
              color="gray"
              size="lg"
              onClick={() => setSidebarCollapsed(false)}
              aria-label="Expand sidebar"
              className={classes.expandButton}
            >
              <PanelLeftOpen size={20} />
            </ActionIcon>
          </Tooltip>
        )}

        <Box className={classes.content}>{children}</Box>
      </Box>
    </Flex>
  );
}
