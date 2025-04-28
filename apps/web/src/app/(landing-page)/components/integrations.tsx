'use client';

import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import Image from 'next/image';

// Type definitions for integration logos
interface IntegrationLogo {
  name: string;
  logo: {
    light: string;
    dark: string;
  };
  href: string;
}

// List of integration partners with logos for both light and dark themes
const INTEGRATIONS: IntegrationLogo[] = [
  {
    name: 'Stripe',
    logo: {
      light: '/images/integrations/stripe-light.svg',
      dark: '/images/integrations/stripe-dark.svg',
    },
    href: 'https://stripe.com',
  },
  {
    name: 'QuickBooks',
    logo: {
      light: '/images/integrations/quickbooks-light.svg',
      dark: '/images/integrations/quickbooks-dark.svg',
    },
    href: 'https://quickbooks.intuit.com',
  },
  {
    name: 'PayPal',
    logo: {
      light: '/images/integrations/paypal-light.svg',
      dark: '/images/integrations/paypal-dark.svg',
    },
    href: 'https://paypal.com',
  },
  {
    name: 'Xero',
    logo: {
      light: '/images/integrations/xero-light.svg',
      dark: '/images/integrations/xero-dark.svg',
    },
    href: 'https://xero.com',
  },
  {
    name: 'Shopify',
    logo: {
      light: '/images/integrations/shopify-light.svg',
      dark: '/images/integrations/shopify-dark.svg',
    },
    href: 'https://shopify.com',
  },
  {
    name: 'Square',
    logo: {
      light: '/images/integrations/square-light.svg',
      dark: '/images/integrations/square-dark.svg',
    },
    href: 'https://squareup.com',
  },
  {
    name: 'Slack',
    logo: {
      light: '/images/integrations/slack-light.svg',
      dark: '/images/integrations/slack-dark.svg',
    },
    href: 'https://slack.com',
  },
  {
    name: 'HubSpot',
    logo: {
      light: '/images/integrations/hubspot-light.svg',
      dark: '/images/integrations/hubspot-dark.svg',
    },
    href: 'https://hubspot.com',
  },
  {
    name: 'Salesforce',
    logo: {
      light: '/images/integrations/salesforce-light.svg',
      dark: '/images/integrations/salesforce-dark.svg',
    },
    href: 'https://salesforce.com',
  },
  {
    name: 'Google Workspace',
    logo: {
      light: '/images/integrations/google-light.svg',
      dark: '/images/integrations/google-dark.svg',
    },
    href: 'https://workspace.google.com',
  },
  {
    name: 'Microsoft 365',
    logo: {
      light: '/images/integrations/microsoft-light.svg',
      dark: '/images/integrations/microsoft-dark.svg',
    },
    href: 'https://microsoft365.com',
  },
  {
    name: 'Zapier',
    logo: {
      light: '/images/integrations/zapier-light.svg',
      dark: '/images/integrations/zapier-dark.svg',
    },
    href: 'https://zapier.com',
  },
];

export function Integrations() {
  const { theme } = useTheme();
  const isDarkTheme = theme === 'dark';

  // For demo purposes, using placeholders instead of actual SVGs
  // In a real implementation, you'd use the actual logo files
  const placeholderUrl =
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMTAwIDUwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iNTAiIGZpbGw9IiMxMTEiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PHRleHQgeD0iNTAiIHk9IjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9ImN1cnJlbnRDb2xvciIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+UExBQ0VIT0xERVI8L3RleHQ+PC9zdmc+';

  return (
    <div className="relative">
      {/* Background gradient for decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      {/* Grid layout for integration logos */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 relative"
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
            className="group flex items-center justify-center rounded-xl border border-border/30 bg-background/60 backdrop-blur-sm p-6 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (index % 4), duration: 0.5 }}
            whileHover={{
              y: -5,
              boxShadow: '0 10px 30px -15px rgba(var(--primary) / 0.3)',
              backgroundColor: isDarkTheme
                ? 'rgba(255, 255, 255, 0.03)'
                : 'rgba(255, 255, 255, 0.8)',
            }}
          >
            <div className="relative h-12 w-32">
              {/* Since actual SVGs might be missing, using placeholders for demo */}
              <Image
                src={placeholderUrl}
                alt={integration.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-contain saturate-0 opacity-70 group-hover:saturate-100 group-hover:opacity-100 transition-all duration-300"
              />
              <span className="text-sm font-medium text-center block mt-2 opacity-80 group-hover:opacity-100">
                {integration.name}
              </span>
            </div>
          </motion.a>
        ))}
      </motion.div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 rounded-full bg-primary/30"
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
