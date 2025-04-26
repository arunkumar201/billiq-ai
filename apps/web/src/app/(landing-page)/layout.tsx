import type { Metadata } from 'next';
import type React from 'react';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';

export const metadata: Metadata = {
  title: {
    default: 'Billiq - Modern Billing Solution for Businesses',
    template: '%s | Billiq',
  },
  description:
    'Transform your billing and invoicing workflow with our powerful platform. Save time, reduce errors, and get paid faster.',
  keywords: [
    'billing',
    'invoicing',
    'payment processing',
    'business automation',
    'financial management',
  ],
  authors: [
    {
      name: 'Billiq Team',
    },
  ],
  creator: 'Billiq',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://billiq.com',
    title: 'Billiq - Modern Billing Solution for Businesses',
    description: 'Transform your billing and invoicing workflow with our powerful platform',
    siteName: 'Billiq',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Billiq - Modern Billing Solution for Businesses',
    description: 'Transform your billing and invoicing workflow with our powerful platform',
    creator: '@billiq',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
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
      { title: 'Documentation', href: '/docs' },
      { title: 'API Reference', href: '/api' },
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
        <div className="mx-auto w-full max-w-screen-xl px-6 py-8 md:px-8 lg:px-12">{children}</div>
      </main>
      <Footer
        companyName="Billiq"
        socialLinks={{
          twitter: 'https://twitter.com/billiq',
          github: 'https://github.com/billiq',
          linkedin: 'https://linkedin.com/company/billiq',
          email: 'contact@billiq.com',
        }}
        links={footerLinks}
      />
    </div>
  );
}
