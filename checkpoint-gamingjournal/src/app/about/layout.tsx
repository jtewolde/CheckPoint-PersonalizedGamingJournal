"use client";

import { Box, Flex } from "@mantine/core";
import { ReactNode } from "react";

import classes from "./layout.module.css";

export default function AboutLayout({ children }: { children: ReactNode }) {
  return (
    <Flex className={classes.layout}>
      <Box component="main" className={classes.main}>
        <Box className={classes.content}>{children}</Box>
      </Box>
    </Flex>
  );
}
