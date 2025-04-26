'use client';

import { BarChart3, Clock, CreditCard, Globe2, LayoutTemplate, Shield } from 'lucide-react';
import { Cta } from './components/cta/cta';
import { type Feature, Features } from './components/features/features';
import { Hero } from './components/hero/hero';
import { Pricing, type PricingTier } from './components/pricing/pricing';
import { type Testimonial, Testimonials } from './components/testimonials/testimonials';

const features: Feature[] = [
  {
    title: 'Smart Invoice Generation',
    description:
      'Automatically generate professional invoices with our AI-powered system that learns from your business patterns.',
    icon: BarChart3,
  },
  {
    title: 'Automated Payment Tracking',
    description:
      'Track payments in real-time with automated reconciliation and instant notifications for successful transactions.',
    icon: Clock,
  },
  {
    title: 'Multi-Currency Support',
    description:
      'Handle international transactions with ease. Support for over 135+ currencies with real-time exchange rates.',
    icon: Globe2,
  },
  {
    title: 'Customizable Templates',
    description:
      'Choose from a variety of professional templates or create your own to match your brand identity.',
    icon: LayoutTemplate,
  },
  {
    title: 'Secure Payments',
    description:
      'Enterprise-grade security with end-to-end encryption and compliance with global payment standards.',
    icon: Shield,
  },
  {
    title: 'Flexible Payment Options',
    description:
      'Accept payments through multiple gateways including credit cards, bank transfers, and digital wallets.',
    icon: CreditCard,
  },
];

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses just getting started',
    price: {
      monthly: 29,
      yearly: 290,
    },
    features: [
      'Up to 100 invoices/month',
      'Basic invoice templates',
      'Email support',
      'Basic analytics',
      'Single user',
    ],
    cta: {
      text: 'Get Started',
      href: '/auth/sign-up?plan=starter',
    },
  },
  {
    name: 'Professional',
    description: 'Ideal for growing businesses with more needs',
    price: {
      monthly: 79,
      yearly: 790,
    },
    features: [
      'Up to 1000 invoices/month',
      'Custom invoice templates',
      'Priority support',
      'Advanced analytics',
      'Up to 5 users',
      'API access',
    ],
    cta: {
      text: 'Get Started',
      href: '/auth/sign-up?plan=professional',
    },
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with custom requirements',
    price: {
      monthly: 299,
      yearly: 2990,
    },
    features: [
      'Unlimited invoices',
      'Custom integration support',
      '24/7 dedicated support',
      'Custom analytics',
      'Unlimited users',
      'Advanced API access',
      'Custom contract terms',
    ],
    cta: {
      text: 'Contact Sales',
      href: '/contact-sales',
    },
  },
];

const testimonials: Testimonial[] = [
  {
    content:
      'Billiq has transformed how we handle our invoicing. The automated features have saved us countless hours every month.',
    author: {
      name: 'Sarah Johnson',
      title: 'CFO at TechCorp',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
    },
  },
  {
    content:
      "The multi-currency support is a game-changer for our international business. It's made billing our global clients so much easier.",
    author: {
      name: 'Michael Chen',
      title: 'CEO at GlobalTrade',
      avatar: 'https://i.pravatar.cc/150?u=michael',
    },
  },
  {
    content:
      "Their customer support is exceptional. Any questions we've had have been answered quickly and professionally.",
    author: {
      name: 'Emily Brown',
      title: 'Operations Manager',
      avatar: 'https://i.pravatar.cc/150?u=emily',
    },
  },
];

export const footerLinks = [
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

export default function LandingPage() {
  return (
    <>
      <Hero
        title="Streamline Your Billing Process"
        subtitle="Transform your billing and invoicing workflow with our powerful platform. Save time, reduce errors, and get paid faster."
        primaryCta={{
          text: 'Start Free Trial',
          href: '/auth/sign-up',
        }}
        secondaryCta={{
          text: 'View Demo',
          href: '/demo',
        }}
      />

      <Features
        title="Everything you need to manage billing"
        subtitle="Powerful features to help you streamline your billing process and focus on growing your business."
        features={features}
      />

      <Pricing
        title="Simple, transparent pricing"
        subtitle="Choose the plan that best fits your business needs. All plans include our core features."
        tiers={pricingTiers}
      />

      <Testimonials
        title="Trusted by businesses worldwide"
        subtitle="See what our customers have to say about their experience with Billiq."
        testimonials={testimonials}
      />

      <Cta
        title="Ready to streamline your billing?"
        subtitle="Join thousands of businesses that use Billiq to manage their invoicing and get paid faster."
        primaryCta={{
          text: 'Get Started',
          href: '/auth/sign-up',
        }}
        secondaryCta={{
          text: 'Contact Sales',
          href: '/contact-sales',
        }}
      />
    </>
  );
}
