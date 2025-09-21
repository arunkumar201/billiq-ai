import type { Metadata } from "next";
import "./globals.css";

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

export const metadata: Metadata = {
  title:
    "BilliqAI - All-in-One AI Generation Studio | Create Images, Videos, Voice & Custom Agents",
  description:
    "Transform your content creation with our comprehensive AI platform. Generate stunning images, professional videos, natural voice synthesis, and custom AI agents - all in one unified studio. Save 50% vs separate tools.",
  keywords:
    "AI image generation, AI video creation, voice synthesis, custom AI agents, content creation platform, AI studio, multi-modal AI, business automation",
  authors: [{ name: "BilliqAI Team" }],
  creator: "BilliqAI",
  publisher: "BilliqAI",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://billiqai.com",
    title: "BilliqAI - All-in-One AI Generation Studio",
    description:
      "Create stunning AI content with our unified platform for images, videos, voice, and custom agents. Enterprise-grade security with 50% cost savings.",
    siteName: "BilliqAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "BilliqAI - All-in-One AI Generation Studio",
    description:
      "Create stunning AI content with our unified platform for images, videos, voice, and custom agents.",
    creator: "@billiqai",
  },
  alternates: {
    canonical: "https://billiqai.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BilliqAI",
    description:
      "All-in-One AI Generation Studio for creating images, videos, voice content, and custom AI agents",
    url: "https://billiqai.com",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "25",
      priceCurrency: "USD",
      priceValidUntil: "2025-12-31",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1250",
    },
    creator: {
      "@type": "Organization",
      name: "BilliqAI",
      url: "https://billiqai.com",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
