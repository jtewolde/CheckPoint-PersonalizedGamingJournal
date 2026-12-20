import { Mail, Gamepad2 } from "lucide-react";

import { IconBrandLinkedin, IconBrandGithub } from "@tabler/icons-react";

import Link from "next/link";
import { ActionIcon, Text } from "@mantine/core";

import classes from "./Footer.module.css";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/about/FAQ" },
  { label: "Roadmap", href: "/about/roadmap" },
  { label: "Terms", href: "/about/terms" },
  { label: "Privacy", href: "/about/privacy" },
  { label: "Contact", href: "/about/contact" },
];

export function Footer() {
  return (
    <footer className={classes.footer}>
      <div className={classes.inner}>
        {/* Top section */}
        <div className={classes.top}>
          <Link href="/" className={classes.brand}>
            <div className={classes.logo}>
              <Gamepad2 size={22} strokeWidth={2} />
            </div>

            <Text className={classes.brandName}>CheckPoint</Text>
          </Link>

          {/* Social links */}
          <div className={classes.socials}>
            <ActionIcon
              component="a"
              href="mailto:jotewolde20@gmail.com"
              size="lg"
              variant="subtle"
              className={classes.socialIcon}
              aria-label="Email"
            >
              <Mail size={19} />
            </ActionIcon>

            <ActionIcon
              component="a"
              href="https://www.linkedin.com/in/joseph-tewolde-88295a244/"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="subtle"
              className={classes.socialIcon}
              aria-label="LinkedIn"
            >
              <IconBrandLinkedin size={19} stroke={1.8} />
            </ActionIcon>

            <ActionIcon
              component="a"
              href="https://github.com/jtewolde/CheckPoint-PersonalizedGamingJournal"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="subtle"
              className={classes.socialIcon}
              aria-label="GitHub"
            >
              <IconBrandGithub size={19} stroke={1.8} />
            </ActionIcon>
          </div>
        </div>

        {/* Divider */}
        <div className={classes.divider} />

        {/* Bottom section */}
        <div className={classes.bottom}>
          <Text className={classes.copyright}>
            © {new Date().getFullYear()} CheckPoint. All rights reserved.
          </Text>

          <nav className={classes.navigation} aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={classes.navLink}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Text className={classes.attribution}>
            Data provided by{" "}
            <Link
              href="https://www.igdb.com"
              target="_blank"
              rel="noopener noreferrer"
              className={classes.igdbLink}
            >
              IGDB
            </Link>
          </Text>
        </div>
      </div>
    </footer>
  );
}
