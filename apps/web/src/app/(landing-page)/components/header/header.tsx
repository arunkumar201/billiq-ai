"use client";

import { useSessionQuery } from "@/hooks/query/useSessionQuery";
import { Button } from "@billiq/ui/button";
import { cn } from "@billiq/ui/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@billiq/ui/navigation-menu";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  FileText,
  Globe2,
  Headphones,
  KeyRound,
  LayoutDashboard,
  Menu,
  Moon,
  Newspaper,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import type React from "react";
import { useState } from "react";

const productLinks = [
  {
    title: "Features",
    href: "/features",
    description: "Explore our AI-powered billing features",
    icon: Zap,
  },
  {
    title: "Pricing",
    href: "/pricing",
    description: "Simple, transparent pricing plans",
    icon: BarChart3,
  },
  {
    title: "Security",
    href: "/security",
    description: "Enterprise-grade security measures",
    icon: KeyRound,
  },
  {
    title: "Roadmap",
    href: "/roadmap",
    description: "See what's coming next",
    icon: Globe2,
  },
];

const resourceLinks = [
  {
    title: "Documentation",
    href: "/documentation",
    description: "Detailed guides and API references",
    icon: BookOpen,
  },
  {
    title: "API Reference",
    href: "/api-reference",
    description: "Complete API documentation",
    icon: FileText,
  },
  {
    title: "Support",
    href: "/support",
    description: "Get help from our team",
    icon: Headphones,
  },
  {
    title: "Blog",
    href: "/blog",
    description: "Latest updates and articles",
    icon: Newspaper,
  },
];

type NavMenuItemProps = {
  trigger: React.ReactNode;
  children: React.ReactNode;
};

const NavMenuItem = ({ trigger, children }: NavMenuItemProps) => {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="h-9 bg-background/50 hover:bg-accent/50 data-[state=open]:bg-accent/50 backdrop-blur-sm transition-all duration-300">
        {trigger}
      </NavigationMenuTrigger>
      <NavigationMenuContent>{children}</NavigationMenuContent>
    </NavigationMenuItem>
  );
};

export function Header() {
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { data: userInfo, isPending } = useSessionQuery();
  const session = userInfo?.data?.session;
  // Track scroll position to apply styles
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 10);
  });

  // Pulse animation for the logo
  const logoPulse = {
    initial: {
      opacity: 0.8,
      scale: 0.95,
    },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.5,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
      },
    },
  };

  // Floating animation for nav items
  const floatingAnimation = {
    initial: { y: 0 },
    animate: {
      y: [0, -5, 0],
      transition: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 w-full backdrop-blur-lg transition-all duration-300 ${
        isScrolled ? "bg-background/80 border-b border-border/40 py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-screen-xl items-center justify-between px-4 md:px-8 lg:px-12">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              variants={logoPulse as any}
              initial="initial"
              animate="animate"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-blue-500 to-teal-500 opacity-20 blur-lg" />
              <div className="relative z-10 px-3 py-1">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                  Billiq
                </span>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList className="space-x-2">
                <NavMenuItem
                  trigger={
                    <motion.span
                      variants={floatingAnimation as any}
                      initial="initial"
                      whileHover="animate"
                      className="flex items-center gap-2"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Product
                    </motion.span>
                  }
                >
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    {productLinks.map((link) => (
                      <motion.li
                        key={link.href}
                        whileHover={{
                          scale: 1.02,
                          backgroundColor: "rgba(var(--accent) / 0.3)",
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="rounded-md transition-colors duration-300"
                      >
                        <NavigationMenuLink asChild>
                          <Link
                            href={link.href}
                            className="group flex select-none space-x-3 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent/50 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground flex-row"
                          >
                            <div className="relative h-8 w-8 flex items-center justify-center rounded-md overflow-hidden bg-accent/20">
                              <link.icon className="h-5 w-5 text-primary transition-colors group-hover:text-primary" />
                            </div>
                            <div>
                              <div className="text-sm font-medium leading-none mb-1 group-hover:text-primary transition-colors duration-300">
                                {link.title}
                              </div>
                              <p className="line-clamp-2 text-xs text-muted-foreground">
                                {link.description}
                              </p>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </motion.li>
                    ))}
                  </ul>
                </NavMenuItem>

                <NavMenuItem
                  trigger={
                    <motion.span
                      variants={floatingAnimation as any}
                      initial="initial"
                      whileHover="animate"
                      className="flex items-center gap-2"
                    >
                      <BookOpen className="h-4 w-4" />
                      Resources
                    </motion.span>
                  }
                >
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    {resourceLinks.map((link) => (
                      <motion.li
                        key={link.href}
                        whileHover={{
                          scale: 1.02,
                          backgroundColor: "rgba(var(--accent) / 0.3)",
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="rounded-md transition-colors duration-300"
                      >
                        <NavigationMenuLink asChild>
                          <Link
                            href={link.href}
                            className="group flex select-none space-x-3 flex-row rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent/50 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="relative h-8 w-8 flex items-center justify-center rounded-md overflow-hidden bg-accent/20">
                              <link.icon className="h-5 w-5 text-primary transition-colors group-hover:text-primary" />
                            </div>
                            <div>
                              <div className="text-sm font-medium leading-none mb-1 group-hover:text-primary transition-colors duration-300">
                                {link.title}
                              </div>
                              <p className="line-clamp-2 text-xs text-muted-foreground">
                                {link.description}
                              </p>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </motion.li>
                    ))}
                  </ul>
                </NavMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 bg-background/50 hover:bg-accent rounded-full border border-border/20"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </motion.div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="link"
                size="sm"
                disabled={isPending}
                className={cn(
                  "h-9 bg-white hover:bg-gray-100 border border-gray-300 rounded-md px-6 shadow-sm transition-colors duration-200 rounded-full",
                  isPending ? "cursor-not-allowed opacity-50" : "hover:shadow-md",
                )}
                asChild
              >
                {session ? (
                  <Link href="/dashboard" className="text-sm font-medium">
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    href="/auth/sign-in"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Sign In
                  </Link>
                )}
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                <Button
                  size="sm"
                  className="relative h-9 bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500 rounded-full px-6"
                  asChild
                  disabled={isPending}
                >
                  <Link href="/auth/sign-up">Get Started</Link>
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          height: isMobileMenuOpen ? "auto" : 0,
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-background/95 backdrop-blur-lg border-t border-border/10"
      >
        {isMobileMenuOpen && (
          <div className="px-6 py-6 space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Product</h3>
                <ul className="space-y-2">
                  {productLinks.map((link) => (
                    <motion.li key={link.href} whileTap={{ scale: 0.97 }}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <link.icon className="h-4 w-4" />
                        <span>{link.title}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Resources</h3>
                <ul className="space-y-2">
                  {resourceLinks.map((link) => (
                    <motion.li key={link.href} whileTap={{ scale: 0.97 }}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <link.icon className="h-4 w-4" />
                        <span>{link.title}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                variant="ghost"
                asChild
                disabled={isPending}
                className="bg-background/50 hover:bg-accent/50"
              >
                {session ? (
                  <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    Dashboard
                  </Link>
                ) : (
                  <Link href="/auth/sign-in" onClick={() => setIsMobileMenuOpen(false)}>
                    Sign In
                  </Link>
                )}
              </Button>
              <Button
                className="bg-gradient-to-r from-blue-500 to-teal-400"
                asChild
                disabled={isPending}
              >
                <Link
                  href={session ? "/dashboard" : "/auth/sign-up"}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.header>
  );
}
