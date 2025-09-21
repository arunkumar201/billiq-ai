import type { Metadata, Viewport } from "next";
import "./globals.css";

import { env } from "@/env";
import { organizationSchema, softwareApplicationSchema, websiteSchema } from "@/lib/seo";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { DesignSystemProvider } from "@billiq/ui";
import { Roboto_Mono } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import type React from "react";

const inter = Roboto_Mono({
  subsets: ["vietnamese"],
  weight: ["400", "100", "300", "500", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 2,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://billiq.ai"),
  title: {
    default:
      "BilliqAI - All-in-One AI Generation Studio | Create Images, Videos, Voice & Custom Agents",
    template: "%s | BilliqAI",
  },
  description:
    "Transform your content creation with our comprehensive AI platform. Generate stunning images, professional videos, natural voice synthesis, and custom AI agents - all in one unified studio. Save 50% vs separate tools.",
  keywords: [
    "AI image generation",
    "AI video creation",
    "voice synthesis",
    "custom AI agents",
    "content creation platform",
    "AI studio",
    "multi-modal AI",
    "business automation",
    "enterprise AI platform",
    "generative AI",
  ],
  authors: [{ name: "BilliqAI Team" }],
  creator: "BilliqAI",
  publisher: "BilliqAI Technologies Inc.",
  applicationName: "BilliqAI",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: env.BETTER_AUTH_URL ?? "https://billiq-ai.vercel.app",
    title: "BilliqAI - All-in-One AI Generation Studio",
    description:
      "Create stunning AI content with our unified platform for images, videos, voice, and custom agents. Enterprise-grade security with 50% cost savings.",
    siteName: "BilliqAI",
    images: [
      {
        url: "/images/og-default.webp",
        width: 1200,
        height: 630,
        alt: "BilliqAI - All-in-One AI Generation Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BilliqAI - All-in-One AI Generation Studio",
    description:
      "Create stunning AI content with our unified platform for images, videos, voice, and custom agents.",
    creator: "@billiqai",
    images: ["/images/twitter-card.webp"],
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },
  manifest: "/manifest.json",
  verification: {
    google: "verification_token",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredDataScripts = [softwareApplicationSchema, organizationSchema, websiteSchema];

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {structuredDataScripts.map((jsonLd, index) => (
          <script
            key={`jsonld-${
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              index
            }`}
            type="application/ld+json"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: Required for JSON-LD
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        ))}
        <link
          rel="preload"
          href="/fonts/font-file.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preload" href="/images/logo.webp" as="image" />
      </head>
      <body className={inter.className}>
        <NextTopLoader
          color="#3498db"
          shadow="0 0 10px rgba(52, 152, 219, 0.7), 0 0 5px rgba(52, 152, 219, 0.7)"
          showSpinner={true}
          zIndex={1600}
          showAtBottom={false}
        />
        <ThemeProvider>
          <QueryProvider>
            <DesignSystemProvider>{children}</DesignSystemProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
