import { env } from "@/env";
import type { Metadata } from "next";

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  noindex?: boolean;
}

const defaultConfig = {
  siteName: "BilliqAI",
  domain: "https://billiq.ai",
  defaultImage: "/images/og-default.webp",
  twitterHandle: "@billiqai",
  defaultKeywords: [
    "ai billing",
    "intelligent invoicing",
    "automated payment processing",
    "business automation",
    "financial management",
    "invoice ai",
    "billing automation",
    "business finance",
    "ai generation studio",
    "content creation platform",
  ],
};

export function generateMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    keywords = [],
    image = defaultConfig.defaultImage,
    url,
    type = "website",
    publishedTime,
    modifiedTime,
    authors = [],
    section,
    tags = [],
    noindex = false,
  } = config;

  const fullTitle = title.includes(defaultConfig.siteName)
    ? title
    : `${title} | ${defaultConfig.siteName}`;

  const canonicalUrl = url ? `${defaultConfig.domain}${url}` : defaultConfig.domain;

  const imageUrl =
    image === defaultConfig.defaultImage
      ? `${defaultConfig.domain}/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}&type=${type}`
      : image.startsWith("http")
        ? image
        : `${defaultConfig.domain}${image}`;

  const allKeywords = [...new Set([...defaultConfig.defaultKeywords, ...keywords])];

  const metadata: Metadata = {
    title: fullTitle,
    description,
    keywords: allKeywords,
    authors: authors.map((author) => ({ name: author })),
    creator: defaultConfig.siteName,
    publisher: `${defaultConfig.siteName} Technologies Inc.`,
    robots: noindex
      ? { index: false, follow: false }
      : {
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
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      title: fullTitle,
      description,
      siteName: defaultConfig.siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(type === "article" && {
        publishedTime,
        modifiedTime,
        authors: authors,
        section,
        tags,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: defaultConfig.twitterHandle,
      images: [imageUrl],
    },
  };

  return metadata;
}

export function generateStructuredData(config: {
  type:
    | "Organization"
    | "WebSite"
    | "SoftwareApplication"
    | "Article"
    | "Product"
    | "BreadcrumbList";
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  data: Record<string, any>;
}) {
  const baseContext = "https://schema.org";

  const structuredData = {
    "@context": baseContext,
    "@type": config.type,
    ...config.data,
  };

  return structuredData;
}

// Predefined structured data schemas
export const organizationSchema = generateStructuredData({
  type: "Organization",
  data: {
    name: "BilliqAI",
    url: env.BETTER_AUTH_URL ?? "https://billiq-ai.vercel.app/",
    logo: `${env.BETTER_AUTH_URL}/images/logo.webp`,
    description:
      "All-in-One AI Generation Studio for creating images, videos, voice content, and custom AI agents",
    foundingDate: "2024-01-01",
    founders: [
      {
        "@type": "Person",
        name: "BilliqAI Team",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+1-555-0123",
        contactType: "customer service",
        email: "contact@billiq.ai",
        availableLanguage: ["English"],
      },
    ],
    sameAs: [
      "https://twitter.com/billiqai",
      "https://github.com/billiqai",
      "https://linkedin.com/company/billiqai",
    ],
  },
});

export const websiteSchema = generateStructuredData({
  type: "WebSite",
  data: {
    name: "BilliqAI",
    url: "https://billiq.ai",
    description:
      "All-in-One AI Generation Studio for creating images, videos, voice content, and custom AI agents",
    publisher: {
      "@type": "Organization",
      name: "BilliqAI",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${env.BETTER_AUTH_URL}/search?q={search_term_string`,
      },
      "query-input": "required name=search_term_string",
    },
  },
});

export const softwareApplicationSchema = generateStructuredData({
  type: "SoftwareApplication",
  data: {
    name: "BilliqAI",
    description:
      "All-in-One AI Generation Studio for creating images, videos, voice content, and custom AI agents",
    url: env.BETTER_AUTH_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    browserRequirements: "Chrome 90+, Firefox 88+, Safari 14+, Edge 90+",
    offers: {
      "@type": "Offer",
      price: "25",
      priceCurrency: "USD",
      priceValidUntil: "2025-12-31",
      category: "SaaS",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1250",
      bestRating: "5",
      worstRating: "1",
    },
    creator: {
      "@type": "Organization",
      name: "BilliqAI",
      url: env.BETTER_AUTH_URL,
    },
  },
});

export function createBreadcrumbSchema(items: Array<{ name: string; url?: string }>) {
  return generateStructuredData({
    type: "BreadcrumbList",
    data: {
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        ...(item.url && { item: `${env.BETTER_AUTH_URL}${item.url}` }),
      })),
    },
  });
}
