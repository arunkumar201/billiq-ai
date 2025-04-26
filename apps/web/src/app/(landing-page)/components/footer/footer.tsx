'use client';

import { Button } from '@billiq/ui/button';
import { Input } from '@billiq/ui/input';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import Link from 'next/link';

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

  return (
    <footer className="w-full border-t bg-card/50">
      <div className="mx-auto w-full max-w-screen-xl px-6 py-12 md:px-8 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <h3 className="text-lg font-semibold">{companyName}</h3>
            </Link>
            <p className="text-sm text-muted-foreground">
              Making billing simple and efficient for businesses worldwide.
            </p>
            {socialLinks && (
              <div className="flex gap-2">
                {socialLinks.twitter && (
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <Link href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                      <Twitter className="h-4 w-4" />
                      <span className="sr-only">Twitter</span>
                    </Link>
                  </Button>
                )}
                {socialLinks.github && (
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <Link href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      <span className="sr-only">GitHub</span>
                    </Link>
                  </Button>
                )}
                {socialLinks.linkedin && (
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <Link href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-4 w-4" />
                      <span className="sr-only">LinkedIn</span>
                    </Link>
                  </Button>
                )}
                {socialLinks.email && (
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <Link href={`mailto:${socialLinks.email}`}>
                      <Mail className="h-4 w-4" />
                      <span className="sr-only">Email</span>
                    </Link>
                  </Button>
                )}
              </div>
            )}
          </div>

          {links.map((group) => (
            <div key={group.title} className="space-y-4">
              <h4 className="font-medium text-sm">{group.title}</h4>
              <ul className="space-y-3 text-sm">
                {group.items.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-4">
            <h4 className="font-medium text-sm">Stay Updated</h4>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input type="email" placeholder="Enter your email" className="h-9" />
              <Button type="submit" size="sm" className="h-9">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-muted-foreground">
              © {year} {companyName}. All rights reserved.
            </p>
            <nav className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms
              </Link>
              <Link href="/cookies" className="hover:text-foreground transition-colors">
                Cookies
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
