"use client";

import { GradientCard } from "@billiq/ui/components/ui/colorful-theme";
import { motion } from "framer-motion";
import Image from "next/image";

// Type definitions for integration logos
interface IntegrationLogo {
  name: string;
  logo: string;
  href: string;
  bgColor: string;
  darkBgColor: string;
}

// List of integration partners with available images from public directory
const INTEGRATIONS: IntegrationLogo[] = [
  {
    name: "Stripe",
    logo: "/stripe.png",
    href: "https://stripe.com",
    bgColor: "from-purple-500/20 to-violet-500/10",
    darkBgColor: "from-purple-300/30 to-violet-200/25",
  },
  {
    name: "PayPal",
    logo: "/paypal.png",
    href: "https://paypal.com",
    bgColor: "from-blue-500/20 to-cyan-500/10",
    darkBgColor: "from-blue-300/30 to-cyan-200/25",
  },
  {
    name: "Google Workspace",
    logo: "/google-workspace.png",
    href: "https://workspace.google.com",
    bgColor: "from-green-500/20 to-emerald-500/10",
    darkBgColor: "from-green-300/30 to-emerald-200/25",
  },
  {
    name: "Notion",
    logo: "/notion.png",
    href: "https://notion.so",
    bgColor: "from-rose-500/20 to-pink-500/10",
    darkBgColor: "from-rose-300/30 to-pink-200/25",
  },
];

export function Integrations() {
  return (
    <div className="relative">
      {/* Background gradient for decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      {/* Grid layout for integration logos */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {INTEGRATIONS.map((integration, index) => (
          <motion.a
            key={integration.name}
            href={integration.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (index % 4), duration: 0.5 }}
            whileHover={{
              y: -5,
              transition: { duration: 0.3 },
            }}
          >
            <div
              className={`h-full rounded-lg border shadow-lg bg-gradient-to-br 
                            ${integration.bgColor} 
                            dark:bg-gray-200/30 dark:backdrop-blur-md dark:border-white/20 
                            dark:bg-gradient-to-br dark:${integration.darkBgColor}`}
            >
              <GradientCard className="h-full flex items-center justify-center py-8 bg-transparent dark:bg-transparent">
                <div className="flex flex-col items-center justify-center gap-4 p-4">
                  <div className="relative h-16 w-44 bg-white/80 dark:bg-white/90 rounded-lg p-2 backdrop-blur-sm">
                    <Image
                      src={integration.logo}
                      alt={integration.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain opacity-90 group-hover:opacity-100 transition-all duration-300 drop-shadow-md p-2"
                    />
                  </div>
                  <span className="text-sm font-medium text-center block text-foreground/90 group-hover:text-foreground transition-colors duration-300 dark:text-gray-900 dark:font-semibold">
                    {integration.name}
                  </span>
                </div>
              </GradientCard>
            </div>
          </motion.a>
        ))}
      </motion.div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 5 }, (_, i) => `particle-${i}`).map((id) => (
          <motion.div
            key={id}
            className="absolute w-2 h-2 rounded-full bg-primary/50"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* "More coming soon" indicator */}
      <motion.div
        className="text-center mt-12 text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <p>And many more integrations coming soon...</p>
      </motion.div>
    </div>
  );
}
