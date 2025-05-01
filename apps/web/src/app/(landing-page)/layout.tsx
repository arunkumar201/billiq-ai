import type { Metadata, Viewport } from 'next';
import type React from 'react';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 2,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
  colorScheme: 'light dark',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://billiq.ai'),
  title: {
    default: 'Billiq - AI-Powered Billing Solution for Modern Businesses',
    template: '%s | Billiq',
  },
  description:
    'Transform your billing and invoicing workflow with our AI-powered platform. Save time, reduce errors, and get paid faster with intelligent automation.',
  keywords: [
    'ai billing',
    'intelligent invoicing',
    'automated payment processing',
    'business automation',
    'financial management',
    'invoice ai',
    'billing automation',
    'business finance',
  ],
  authors: [
    {
      name: 'Billiq Team',
      url: 'https://billiq.ai',
    },
  ],
  creator: 'Billiq AI',
  publisher: 'Billiq Technologies Inc.',
  applicationName: 'Billiq',
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
      'es-ES': '/es',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://billiq.ai',
    title: 'Billiq - AI-Powered Billing Solution for Modern Businesses',
    description: 'Transform your billing and invoicing workflow with our AI-powered platform',
    siteName: 'Billiq',
    images: [
      {
        url: '/images/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Billiq - AI-Powered Billing Solution',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Billiq - AI-Powered Billing Solution for Modern Businesses',
    description: 'Transform your billing and invoicing workflow with our AI-powered platform',
    creator: '@billiq',
    images: ['/images/twitter-image.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  verification: {
    google: 'verification_token',
    yandex: 'verification_token',
  },
};

const footerLinks = [
  {
    title: 'Product',
    items: [
      { title: 'Features', href: '/features' },
      { title: 'Pricing', href: '/pricing' },
      { title: 'Security', href: '/security' },
      { title: 'Roadmap', href: '/roadmap' },
    ],
  },
  {
    title: 'Company',
    items: [
      { title: 'About', href: '/about' },
      { title: 'Blog', href: '/blog' },
      { title: 'Careers', href: '/careers' },
      { title: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { title: 'Documentation', href: '/documentation' },
      { title: 'API Reference', href: '/api-reference' },
      { title: 'Status', href: '/status' },
      { title: 'Support', href: '/support' },
    ],
  },
  {
    title: 'Legal',
    items: [
      { title: 'Privacy', href: '/privacy' },
      { title: 'Terms', href: '/terms' },
      { title: 'Cookie Policy', href: '/cookies' },
      { title: 'Licenses', href: '/licenses' },
    ],
  },
];

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="mx-auto w-full">{children}</div>
      </main>
      <Footer
        companyName="Billiq"
        socialLinks={{
          twitter: 'https://twitter.com/billiq',
          github: 'https://github.com/billiq',
          linkedin: 'https://linkedin.com/company/billiq',
          email: 'contact@billiq.ai',
        }}
        links={footerLinks}
      />
    </div>
  );
}
