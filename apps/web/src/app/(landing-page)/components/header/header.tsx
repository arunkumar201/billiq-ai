'use client';

import { Button } from '@billiq/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@billiq/ui/navigation-menu';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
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
} from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useState } from 'react';

const productLinks = [
  {
    title: 'Features',
    href: '/features',
    description: 'Explore our powerful billing features',
    icon: Zap,
  },
  {
    title: 'Pricing',
    href: '/pricing',
    description: 'Simple, transparent pricing plans',
    icon: BarChart3,
  },
  {
    title: 'Security',
    href: '/security',
    description: 'Enterprise-grade security measures',
    icon: KeyRound,
  },
  {
    title: 'Roadmap',
    href: '/roadmap',
    description: "See what's coming next",
    icon: Globe2,
  },
];

const resourceLinks = [
  {
    title: 'Documentation',
    href: '/docs',
    description: 'Detailed guides and API references',
    icon: BookOpen,
  },
  {
    title: 'API Reference',
    href: '/api',
    description: 'Complete API documentation',
    icon: FileText,
  },
  {
    title: 'Support',
    href: '/support',
    description: 'Get help from our team',
    icon: Headphones,
  },
  {
    title: 'Blog',
    href: '/blog',
    description: 'Latest updates and articles',
    icon: Newspaper,
  },
];

export function Header() {
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 0);
  });

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-lg transition-all duration-300 ${
        isScrolled ? 'bg-background/80 border-border/40' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-screen-xl items-center justify-between px-6 md:px-8 lg:px-12">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: 'reverse',
                  duration: 3,
                }}
                className="absolute -inset-1 rounded-lg bg-gradient-to-r from-blue-500 to-teal-500 opacity-20 blur-lg"
              />
              <span className="relative text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                Billiq
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList className="space-x-2">
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-9 bg-background/50 hover:bg-accent data-[state=open]:bg-accent">
                    <span className="flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4" />
                      Product
                    </span>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                      {productLinks.map((link) => (
                        <motion.li
                          key={link.href}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <NavigationMenuLink asChild>
                            <Link
                              href={link.href}
                              className="group flex select-none space-x-3 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground flex-row"
                            >
                              <link.icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
                              <div>
                                <div className="text-sm font-medium leading-none mb-1">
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
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-9 bg-background/50 hover:bg-accent data-[state=open]:bg-accent">
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Resources
                    </span>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                      {resourceLinks.map((link) => (
                        <motion.li
                          key={link.href}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <NavigationMenuLink asChild>
                            <Link
                              href={link.href}
                              className="group flex select-none space-x-3 flex-row rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <link.icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
                              <div>
                                <div className="text-sm font-medium leading-none mb-1">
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
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 bg-background/50 hover:bg-accent"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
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
                variant="outline"
                size="sm"
                className="h-9 bg-background/50 hover:bg-accent"
                asChild
              >
                <Link href="/auth/sign-in">Sign In</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="sm"
                className="h-9 bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500"
                asChild
              >
                <Link href="/auth/sign-up">Get Started</Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 md:hidden bg-background/50 hover:bg-accent"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: isMobileMenuOpen ? 'auto' : 0,
          opacity: isMobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-background/95 border-t"
      >
        <div className="px-6 py-4 space-y-4">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Product</h3>
            {productLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 py-2 text-sm hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <link.icon className="h-4 w-4" />
                {link.title}
              </Link>
            ))}
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Resources</h3>
            {resourceLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 py-2 text-sm hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <link.icon className="h-4 w-4" />
                {link.title}
              </Link>
            ))}
          </div>
          <div className="pt-4 flex flex-col gap-3">
            <Button
              variant="outline"
              className="w-full justify-center bg-background/50 hover:bg-accent"
              asChild
            >
              <Link href="/auth/sign-in">Sign In</Link>
            </Button>
            <Button
              className="w-full justify-center bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500"
              asChild
            >
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}
