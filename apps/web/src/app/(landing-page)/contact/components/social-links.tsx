"use client";

import { Facebook, Github, Instagram, Twitter, Youtube } from "lucide-react";
import type { ReactNode } from "react";

type SocialLink = {
  name: string;
  href: string;
  icon: ReactNode;
  ariaLabel: string;
};

const socialLinks: SocialLink[] = [
  {
    name: "Facebook",
    href: "https://facebook.com/billiq",
    icon: <Facebook className="h-5 w-5" aria-hidden="true" />,
    ariaLabel: "Follow Billiq on Facebook",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/billiq",
    icon: <Twitter className="h-5 w-5" aria-hidden="true" />,
    ariaLabel: "Follow Billiq on Twitter",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/billiq",
    icon: <Instagram className="h-5 w-5" aria-hidden="true" />,
    ariaLabel: "Follow Billiq on Instagram",
  },
  {
    name: "GitHub",
    href: "https://github.com/billiq",
    icon: <Github className="h-5 w-5" aria-hidden="true" />,
    ariaLabel: "Check out Billiq on GitHub",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/billiq",
    icon: <Youtube className="h-5 w-5" aria-hidden="true" />,
    ariaLabel: "Watch Billiq videos on YouTube",
  },
];

export function SocialLinks() {
  return (
    <div className="bg-muted/30 rounded-xl p-6">
      <h3 className="font-medium mb-2">Connect With Us</h3>
      <div className="flex space-x-4">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            aria-label={social.ariaLabel}
            className="p-2 rounded-full bg-card hover:bg-muted transition-colors"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
