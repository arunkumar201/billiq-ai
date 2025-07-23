"use client";

import { Button } from "@billiq/ui/button";
import { Input } from "@billiq/ui/input";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

interface FooterProps {
  companyName: string;
  socialLinks?: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    email?: string;
  };
  links: {
    title: string;
    items: Array<{
      title: string;
      href: string;
      external?: boolean;
    }>;
  }[];
}

export function Footer({ companyName, socialLinks, links }: FooterProps) {
  const year = new Date().getFullYear();

  // Animation variants
  const fadeInUp = {
    initial: { y: 20, opacity: 0 },
    animate: (index: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.05 * index,
        duration: 0.5,
      },
    }),
  };

  // Hover animation for social links
  const socialLinkAnimation = {
    initial: { scale: 1 },
    hover: {
      scale: 1.1,
      boxShadow: "0 0 12px rgba(var(--primary) / 0.3)",
      transition: { type: "spring" as const, stiffness: 400, damping: 10 },
    },
  };

  return (
    <footer className="relative w-full border-t bg-card/50">
      {/* Subtle grid background */}
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Gradient orb */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-3xl opacity-30" />

      <div className="relative mx-auto w-full max-w-screen-xl px-6 py-16 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5"
        >
          <motion.div
            custom={0}
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-5"
          >
            <Link href="/" className="inline-block">
              <div className="relative">
                <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-blue-500/20 to-teal-500/20 opacity-50 blur-lg" />
                <h3 className="relative text-lg font-semibold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                  {companyName}
                </h3>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground max-w-[220px]">
              AI-powered billing made simple and efficient for businesses worldwide.
            </p>
            {socialLinks && (
              <div className="flex gap-3 mt-6">
                {socialLinks.twitter && (
                  <motion.div variants={socialLinkAnimation} initial="initial" whileHover="hover">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full bg-background/80 border border-border/30 backdrop-blur-sm hover:bg-primary/10 hover:text-primary"
                      asChild
                    >
                      <Link
                        href={socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Twitter"
                      >
                        <Twitter className="h-4 w-4" />
                      </Link>
                    </Button>
                  </motion.div>
                )}
                {socialLinks.github && (
                  <motion.div variants={socialLinkAnimation} initial="initial" whileHover="hover">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full bg-background/80 border border-border/30 backdrop-blur-sm hover:bg-primary/10 hover:text-primary"
                      asChild
                    >
                      <Link
                        href={socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                      >
                        <Github className="h-4 w-4" />
                      </Link>
                    </Button>
                  </motion.div>
                )}
                {socialLinks.linkedin && (
                  <motion.div variants={socialLinkAnimation} initial="initial" whileHover="hover">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full bg-background/80 border border-border/30 backdrop-blur-sm hover:bg-primary/10 hover:text-primary"
                      asChild
                    >
                      <Link
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-4 w-4" />
                      </Link>
                    </Button>
                  </motion.div>
                )}
                {socialLinks.email && (
                  <motion.div variants={socialLinkAnimation} initial="initial" whileHover="hover">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full bg-background/80 border border-border/30 backdrop-blur-sm hover:bg-primary/10 hover:text-primary"
                      asChild
                    >
                      <Link href={`mailto:${socialLinks.email}`} aria-label="Email">
                        <Mail className="h-4 w-4" />
                      </Link>
                    </Button>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>

          {links.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              custom={groupIndex + 1}
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-5"
            >
              <h4 className="font-medium text-sm text-foreground/90">{group.title}</h4>
              <ul className="space-y-3 text-sm">
                {group.items.map((link) => (
                  <motion.li
                    key={link.href}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.title}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            custom={links.length + 1}
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-5"
          >
            <h4 className="font-medium text-sm text-foreground/90">Stay Updated</h4>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative group">
                <div className="absolute -inset-0.5 rounded-lg bg-gradient-to-r from-blue-500/20 to-teal-500/20 opacity-75 blur-sm group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="relative h-9 border-border/50 focus-visible:ring-blue-500"
                />
              </div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  size="sm"
                  className="h-9 w-full bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500"
                >
                  Subscribe
                </Button>
              </motion.div>
              <p className="text-xs text-muted-foreground mt-2">
                Get product updates and company announcements.
              </p>
            </form>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 border-t pt-8"
        >
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-muted-foreground">
              © {year} {companyName}. All rights reserved.
            </p>
            <nav className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-primary transition-colors duration-200">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors duration-200">
                Terms
              </Link>
              <Link href="/cookies" className="hover:text-primary transition-colors duration-200">
                Cookies
              </Link>
            </nav>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
