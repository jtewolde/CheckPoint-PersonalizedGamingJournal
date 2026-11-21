"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  Burger,
  Group,
  Drawer,
  Image,
  Modal,
  Menu,
  Divider,
  ActionIcon,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import GameSearchBar from "../GameSearchBar/GameSearchBar";

import CheckPointLogo from "../../../public/DesktopCheckPointNewLogo.png";
import CheckPointMobileLogo from "../../../public/LandingPageLogoFinal.png";

import { useAuth } from "@/context/Authcontext";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";

import { IconSearch } from "@tabler/icons-react";
import {
  LogIn,
  UserRoundPlus,
  LayoutDashboard,
  Library,
  Notebook,
  House,
  Timer,
  CalendarClock,
  Star,
  Flame,
  Settings,
  LogOut,
  Megaphone,
  X,
  Compass,
} from "lucide-react";
import AvatarMenu from "../AvatarMenu/AvatarMenu";

import toast from "react-hot-toast";
import classes from "./Header.module.css";

export function Header() {
  const [opened, { toggle, close }] = useDisclosure(false); // State for mobile side bar

  // State for search bar expansion
  const [searchExpanded, { open: openSearch, close: closeSearch }] =
    useDisclosure(false);

  const router = useRouter();
  const pathname = usePathname();

  const { isAuthenticated, setIsAuthenticated } = useAuth(); // Access global auth state
  const isMobile = useMediaQuery("(max-width: 650px)");
  const isMobileSearch = useMediaQuery("(max-width: 1100px)");

  // Function to handle clicking the logo and redirecting user to dashboard or homepage based on authenication
  const handleLogoClick = async () => {
    if (isAuthenticated) {
      router.push("/dashboard");
    } else {
      router.push("/");
    }
  };

  // Function to handle sign out for authenticated users
  const handleSignOut = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      console.error("Error signing out:", error);
    } else {
      setIsAuthenticated(false);
      router.push("/"); // Redirect to home page after sign out
      toast.success("Signed out successfully!"); // Show success toast
    }
  };

  // Define the navigation links with their labels, icons, and hrefs
  const navLinks = [
    {
      label: "Dashboard",
      icon: <LayoutDashboard size={15} />,
      href: "/dashboard",
    },
    { label: "Library", icon: <Library size={15} />, href: "/library" },
    { label: "Journal", icon: <Notebook size={15} />, href: "/journal" },
    { label: "Sessions", icon: <Timer size={15} />, href: "/sessions" },
    {
      label: "Discover",
      icon: <Compass size={15} />,
      href: "/search",
      links: [
        {
          label: "Popular",
          icon: <Star size={20} color="#f7c65b" />,
          href: "/search/popular",
        },
        {
          label: "Trending",
          icon: <Flame size={20} color="#ff8652" />,
          href: "/search/trending",
        },
        {
          label: "Upcoming",
          icon: <CalendarClock size={20} color="#59d6a0" />,
          href: "/search/upcoming",
        },
        {
          label: "Most Anticipated",
          icon: <Megaphone size={20} color="#c2a0ff" />,
          href: "/search/most-anticipated",
        },
      ],
    },
  ];

  // Define the guest navigation links with their labels, icons, and hrefs
  const guestNavLinks = [
    { label: "Home", icon: <House size={15} />, href: "/" },
    {
      label: "Discover",
      icon: <Compass size={15} />,
      href: "/search",
      links: [
        {
          label: "Popular",
          icon: <Star size={15} color="#f7c65b" />,
          href: "/search/popular",
        },
        {
          label: "Trending",
          icon: <Flame size={20} color="#ff8652" />,
          href: "/search/trending",
        },
        {
          label: "Upcoming",
          icon: <CalendarClock size={20} color="#59d6a0" />,
          href: "/search/upcoming",
        },
        {
          label: "Most Anticipated",
          icon: <Megaphone size={20} color="#c2a0ff" />,
          href: "/search/most-anticipated",
        },
      ],
    },
    { label: "Sign In", icon: <LogIn size={15} />, href: "/auth/signin" },
    {
      label: "Register",
      icon: <UserRoundPlus size={15} />,
      href: "/auth/signup",
    },
  ];

  // Define the discover links with their labels, icons, and hrefs
  const mobileGuestLinks = {
    main: [{ label: "Home", icon: <House size={25} />, href: "/" }],
    discover: [
      { label: "Discover", icon: <Compass size={25} />, href: "/discover" },
      {
        label: "Popular",
        icon: <Star size={25} color="#f7c65b" />,
        href: "/search/popular",
      },
      {
        label: "Trending",
        icon: <Flame size={25} color="#ff8652" />,
        href: "/search/trending",
      },
      {
        label: "Upcoming",
        icon: <CalendarClock size={20} color="#59d6a0" />,
        href: "/search/upcoming",
      },
      {
        label: "Most Anticipated",
        icon: <Megaphone size={25} color="#c2a0ff" />,
        href: "/search/most-anticipated",
      },
    ],
    authentication: [
      { label: "Sign In", icon: <LogIn size={25} />, href: "/auth/signin" },
      {
        label: "Register",
        icon: <UserRoundPlus size={25} />,
        href: "/auth/signup",
      },
    ],
  };

  // Define links for when user is on mobile and signed in
  const mobileAuthLinks = {
    main: [
      {
        label: "Dashboard",
        icon: <LayoutDashboard size={25} />,
        href: "/dashboard",
      },
      { label: "Library", icon: <Library size={25} />, href: "/library" },
      { label: "Journal", icon: <Notebook size={25} />, href: "/journal" },
      { label: "Sessions", icon: <Timer size={25} />, href: "/sessions" },
    ],

    discover: [
      { label: "Discover", icon: <Compass size={25} />, href: "/discover" },
      {
        label: "Popular",
        icon: <Star size={25} color="#f7c65b" />,
        href: "/search/popular",
      },
      {
        label: "Trending",
        icon: <Flame size={25} color="#ff8652" />,
        href: "/search/trending",
      },
      {
        label: "Upcoming",
        icon: <CalendarClock size={25} color="#59d6a0" />,
        href: "/search/upcoming",
      },
      {
        label: "Most Anticipated",
        icon: <Megaphone size={25} color="#c2a0ff" />,
        href: "/search/most-anticipated",
      },
    ],

    account: [
      {
        label: "Profile",
        icon: <UserRoundPlus size={25} />,
        href: "/settings/profile",
      },
      {
        label: "Settings",
        icon: <Settings size={25} />,
        href: "/settings",
        color: "#999b99",
      },
      {
        label: "Log Out",
        icon: <LogOut size={25} color="red" />,
        href: "/",
        onClick: handleSignOut,
        color: "#f05345",
      },
    ],
  };

  return (
    <header className={classes.header}>
      <div className={classes.inner}>
        {!searchExpanded && (
          <>
            <div className={classes.logoContainer} onClick={handleLogoClick}>
              <Image
                src={CheckPointLogo.src}
                alt="CheckPoint Logo"
                className={classes.logo}
                style={{ cursor: "pointer" }}
              />
            </div>

            {/* Desktop Links */}
            <div className={classes.links}>
              <Group
                gap="lg"
                visibleFrom="sm"
                justify="flex-start"
                className={classes.linkGroup}
              >
                {isAuthenticated ? (
                  <>
                    {navLinks.map((link) => {
                      if (link.label === "Discover") {
                        return (
                          <Menu
                            key={link.href}
                            trigger="hover"
                            openDelay={100}
                            closeDelay={200}
                            shadow="md"
                            width={220}
                          >
                            <Menu.Target>
                              <div
                                className={`${classes.link} ${
                                  pathname === "/discover" ||
                                  pathname === "/search/popular" ||
                                  pathname === "/search/trending"
                                    ? classes.active
                                    : ""
                                }`}
                                style={{ cursor: "pointer" }}
                              >
                                <div className={classes.navItem}>
                                  {link.icon}
                                  {link.label}
                                </div>
                              </div>
                            </Menu.Target>

                            <Menu.Dropdown>
                              <Menu.Item
                                component={Link}
                                href="/discover"
                                leftSection={
                                  <IconSearch size={20} color="white" />
                                }
                              >
                                Discover Games
                              </Menu.Item>

                              <Menu.Item
                                component={Link}
                                href="/search/popular"
                                leftSection={<Star size={20} color="#f7c65b" />}
                              >
                                Popular Games
                              </Menu.Item>

                              <Menu.Item
                                component={Link}
                                href="/search/trending"
                                leftSection={
                                  <Flame size={20} color="#ff8652" />
                                }
                              >
                                Trending Games
                              </Menu.Item>

                              <Menu.Item
                                component={Link}
                                href="/search/upcoming"
                                leftSection={
                                  <CalendarClock size={25} color="#59d6a0" />
                                }
                              >
                                Upcoming Games
                              </Menu.Item>

                              <Menu.Item
                                component={Link}
                                href="/search/most-anticipated"
                                leftSection={
                                  <Megaphone size={20} color="#c2a0ff" />
                                }
                              >
                                Most Anticipated Games
                              </Menu.Item>
                            </Menu.Dropdown>
                          </Menu>
                        );
                      }

                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={`${classes.link} ${
                            pathname === link.href ? classes.active : ""
                          }`}
                        >
                          <div className={classes.navItem}>
                            {link.icon}
                            {link.label}
                          </div>
                        </Link>
                      );
                    })}
                  </>
                ) : (
                  <>
                    <div className={classes.guestLinks}>
                      {guestNavLinks.map((link) => {
                        if (link.label === "Discover") {
                          return (
                            <Menu
                              key={link.href}
                              trigger="hover"
                              openDelay={100}
                              closeDelay={200}
                              shadow="md"
                              width={220}
                            >
                              <Menu.Target>
                                <div
                                  className={`${classes.link} ${
                                    pathname === "/discover" ||
                                    pathname === "/search/popular" ||
                                    pathname === "/search/trending"
                                      ? classes.active
                                      : ""
                                  }`}
                                  style={{ cursor: "pointer" }}
                                >
                                  <div className={classes.navItem}>
                                    {link.icon}
                                    {link.label}
                                  </div>
                                </div>
                              </Menu.Target>

                              <Menu.Dropdown>
                                <Menu.Item
                                  component={Link}
                                  href="/discover"
                                  leftSection={
                                    <IconSearch size={20} color="white" />
                                  }
                                >
                                  Discover Games
                                </Menu.Item>

                                <Menu.Item
                                  component={Link}
                                  href="/search/popular"
                                  leftSection={
                                    <Star size={20} color="#f7c65b" />
                                  }
                                >
                                  Popular Games
                                </Menu.Item>

                                <Menu.Item
                                  component={Link}
                                  href="/search/trending"
                                  leftSection={
                                    <Flame size={20} color="#ff8652" />
                                  }
                                >
                                  Trending Games
                                </Menu.Item>

                                <Menu.Item
                                  component={Link}
                                  href="/search/upcoming"
                                  leftSection={
                                    <CalendarClock size={20} color="#59d6a0" />
                                  }
                                >
                                  Upcoming Games
                                </Menu.Item>

                                <Menu.Item
                                  component={Link}
                                  href="/search/most-anticipated"
                                  leftSection={
                                    <Megaphone size={20} color="#c2a0ff" />
                                  }
                                >
                                  Most Anticipated Games
                                </Menu.Item>
                              </Menu.Dropdown>
                            </Menu>
                          );
                        }

                        return (
                          <Link
                            key={link.href}
                            href={link.href}
                            className={`${classes.link} ${
                              pathname === link.href ? classes.active : ""
                            }`}
                          >
                            <div className={classes.navItem}>
                              {link.icon}
                              {link.label}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </>
                )}
              </Group>
            </div>
          </>
        )}

        <Group
          className={`${classes.actions} ${
            searchExpanded ? classes.expandedActions : ""
          }`}
          gap="md"
        >
          {searchExpanded && isMobileSearch ? (
            <div className={classes.expandedSearch}>
              <GameSearchBar
                className={classes.expandedSearchInput}
                placeHolder="Search games..."
                size="md"
                radius="md"
                autoNavigate
              />

              <ActionIcon
                size="lg"
                variant="subtle"
                color="white"
                aria-label="Close search"
                onClick={closeSearch}
              >
                <X size={24} />
              </ActionIcon>
            </div>
          ) : (
            <>
              {!isMobileSearch ? (
                <div className={classes.searchBarContainer}>
                  <GameSearchBar
                    className={classes.searchBar}
                    placeHolder="Search Games..."
                    size="md"
                    radius="lg"
                    autoNavigate
                  />
                </div>
              ) : (
                <div className={classes.searchButtonContainer}>
                  <ActionIcon
                    size="lg"
                    variant="light"
                    color="white"
                    aria-label="Open search"
                    onClick={openSearch}
                  >
                    <IconSearch size={30} />
                  </ActionIcon>
                </div>
              )}

              {isAuthenticated && !isMobile ? <AvatarMenu /> : null}

              <Burger
                className={classes.burger}
                opened={opened}
                onClick={toggle}
                hiddenFrom="sm"
                size="md"
                color="white"
              />
            </>
          )}
        </Group>

        <Drawer
          opened={opened}
          onClose={close}
          position="left"
          withCloseButton={false}
          size={290}
          padding={0}
          classNames={{
            content: classes.drawerContent,
            body: classes.drawerBody,
          }}
        >
          <div className={classes.drawerContainer}>
            <Image
              src={CheckPointLogo.src}
              alt="CheckPoint Logo"
              className={classes.drawerLogo}
            />

            <ActionIcon
              variant="subtle"
              color="gray"
              size="lg"
              radius="md"
              aria-label="Close navigation menu"
              onClick={close}
            >
              <X size={21} />
            </ActionIcon>
          </div>

          <Divider my="sm" color="grey" />

          <div className={classes.linkSpacing}>
            {isAuthenticated ? (
              <>
                <div className={classes.mobileLinksContainer}>
                  <p className={classes.drawerSectionTitle}>Main</p>
                  {mobileAuthLinks.main.map((link) => (
                    <>
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={close}
                        className={`${classes.mobileLink} ${
                          pathname === link.href ? classes.active : ""
                        }`}
                      >
                        {link.icon}
                        <span>{link.label}</span>
                      </Link>
                    </>
                  ))}

                  <p className={classes.drawerSectionTitle}>Discover Games</p>

                  {mobileAuthLinks.discover.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={close}
                      className={`${classes.mobileLink} ${
                        pathname === link.href ? classes.active : ""
                      }`}
                    >
                      {link.icon}
                      <span>{link.label}</span>
                    </Link>
                  ))}

                  <p className={classes.drawerSectionTitle}>Account</p>

                  {mobileAuthLinks.account.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`${classes.mobileLink} ${
                        pathname === link.href ? classes.active : ""
                      }`}
                    >
                      {link.icon}
                      <span>{link.label}</span>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className={classes.guestMobileLinksContainer}>
                  <Divider
                    label="Main"
                    labelPosition="left"
                    size="lg"
                    styles={{ label: { fontSize: "18px" } }}
                  />
                  {mobileGuestLinks.main.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={close}
                      className={`${classes.mobileLink} ${
                        pathname === link.href ? classes.active : ""
                      }`}
                    >
                      {link.icon}
                      <span>{link.label}</span>
                    </Link>
                  ))}

                  <Divider
                    label="Discover"
                    labelPosition="left"
                    size="lg"
                    styles={{ label: { fontSize: "18px" } }}
                  />
                  {mobileGuestLinks.discover.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`${classes.link} ${pathname === link.href ? classes.active : ""}`}
                    >
                      <div className={classes.mobileLink}>
                        {link.icon}
                        {link.label}
                      </div>
                    </Link>
                  ))}

                  <Divider
                    label="Account"
                    labelPosition="left"
                    size="lg"
                    styles={{ label: { fontSize: "18px" } }}
                  />
                  {mobileGuestLinks.authentication.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`${classes.link} ${pathname === link.href ? classes.active : ""}`}
                    >
                      <div className={classes.mobileLink}>
                        {link.icon}
                        {link.label}
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </Drawer>
      </div>
    </header>
  );
}
