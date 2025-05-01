import { DotPattern } from '@billiq/ui/components/ui/colorful-theme';
import { Input } from '@billiq/ui/input';
import {
  ArrowRight,
  BookOpen,
  Code,
  FileText,
  LayoutGrid,
  Search,
  Settings,
  Zap,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Documentation | Billiq',
  description:
    "Comprehensive guides and references to help you get the most out of Billiq's features and capabilities.",
  openGraph: {
    title: 'Billiq Documentation | Guides & Tutorials',
    description:
      'Learn how to use Billiq effectively with our detailed documentation, guides, and tutorials.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Billiq Documentation',
      },
    ],
  },
};

export default function DocumentationPage() {
  // Document categories
  const categories = [
    {
      title: 'Getting Started',
      description: 'Set up your account and learn the basics of Billiq',
      icon: <Zap className="h-5 w-5" />,
      guides: [
        {
          title: 'Creating Your Account',
          description: 'Step-by-step guide to setting up your Billiq account',
          link: '/documentation/getting-started/creating-account',
        },
        {
          title: 'Dashboard Overview',
          description: 'Learn about the key features of the Billiq dashboard',
          link: '/documentation/getting-started/dashboard-overview',
        },
        {
          title: 'Adding Your First Client',
          description: 'How to add and manage client information',
          link: '/documentation/getting-started/adding-clients',
        },
      ],
    },
    {
      title: 'Invoicing',
      description: 'Everything you need to know about creating and managing invoices',
      icon: <FileText className="h-5 w-5" />,
      guides: [
        {
          title: 'Creating Invoices',
          description: 'Learn how to create professional invoices in minutes',
          link: '/documentation/invoicing/creating-invoices',
        },
        {
          title: 'Customizing Templates',
          description: 'Personalize your invoice templates with your branding',
          link: '/documentation/invoicing/customizing-templates',
        },
        {
          title: 'Recurring Invoices',
          description: 'Set up automatic billing for recurring services',
          link: '/documentation/invoicing/recurring-invoices',
        },
      ],
    },
    {
      title: 'Payments',
      description: 'Process and manage payments efficiently',
      icon: <LayoutGrid className="h-5 w-5" />,
      guides: [
        {
          title: 'Payment Methods',
          description: 'Configure the payment options available to your clients',
          link: '/documentation/payments/payment-methods',
        },
        {
          title: 'Payment Reminders',
          description: 'Set up automated reminders for overdue payments',
          link: '/documentation/payments/payment-reminders',
        },
        {
          title: 'Payment Processing',
          description: 'Understand how payment processing works with Billiq',
          link: '/documentation/payments/payment-processing',
        },
      ],
    },
    {
      title: 'Reporting',
      description: 'Generate insights from your billing data',
      icon: <LayoutGrid className="h-5 w-5" />,
      guides: [
        {
          title: 'Financial Reports',
          description: 'Learn about the financial reports available in Billiq',
          link: '/documentation/reporting/financial-reports',
        },
        {
          title: 'Custom Reports',
          description: 'Create custom reports tailored to your business needs',
          link: '/documentation/reporting/custom-reports',
        },
        {
          title: 'Exporting Data',
          description: 'Export your billing data for external analysis',
          link: '/documentation/reporting/exporting-data',
        },
      ],
    },
    {
      title: 'Account Settings',
      description: 'Configure your Billiq account to suit your business',
      icon: <Settings className="h-5 w-5" />,
      guides: [
        {
          title: 'User Management',
          description: 'Add and manage users with different access levels',
          link: '/documentation/settings/user-management',
        },
        {
          title: 'Business Profile',
          description: 'Update your business information and branding',
          link: '/documentation/settings/business-profile',
        },
        {
          title: 'Notifications',
          description: 'Configure email and in-app notifications',
          link: '/documentation/settings/notifications',
        },
      ],
    },
    {
      title: 'Integrations',
      description: 'Connect Billiq with your favorite tools',
      icon: <Code className="h-5 w-5" />,
      guides: [
        {
          title: 'Accounting Software',
          description: 'Integrate with QuickBooks, Xero, and other accounting tools',
          link: '/documentation/integrations/accounting-software',
        },
        {
          title: 'Payment Gateways',
          description: 'Connect with Stripe, PayPal, and other payment processors',
          link: '/documentation/integrations/payment-gateways',
        },
        {
          title: 'CRM Systems',
          description: 'Sync client data with your CRM system',
          link: '/documentation/integrations/crm-systems',
        },
      ],
    },
  ];

  const popularTopics = [
    {
      title: 'Getting Started with Billiq',
      description: 'Learn the basics of setting up your account and creating your first invoice',
      link: '/documentation/getting-started',
    },
    {
      title: 'API Authentication',
      description: 'How to authenticate with the Billiq API and manage API keys',
      link: '/documentation/api-authentication',
    },
    {
      title: 'Setting Up Recurring Billing',
      description: 'Configure automated recurring invoices for your subscription clients',
      link: '/documentation/recurring-billing',
    },
    {
      title: 'Custom Invoice Templates',
      description: 'Create and customize invoice templates to match your brand',
      link: '/documentation/invoice-templates',
    },
    {
      title: 'Stripe Integration Guide',
      description: 'Connect your Stripe account to process payments through Billiq',
      link: '/documentation/stripe-integration',
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Background patterns */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <DotPattern
          dotColor="var(--muted-foreground)"
          dotSize={1}
          spacing={36}
          dotOpacity={0.08}
          className="w-full h-full"
        />
      </div>

      <div className="container mx-auto py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative px-6 py-2 text-sm font-medium rounded-full bg-primary/10 text-primary">
              <div className="absolute inset-0 rounded-full bg-primary/5 animate-pulse" />
              <span className="relative">Documentation</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            Learn How to Use Billiq
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10">
            Explore our comprehensive guides and tutorials to get the most out of Billiq's features
            and capabilities.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative mb-12">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input
              type="text"
              placeholder="Search documentation..."
              className="w-full pl-10 pr-4 py-6 rounded-xl bg-background border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-colors text-lg"
            />
          </div>
        </div>

        {/* Documentation Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {categories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-xl border border-border/50 hover:border-border hover:shadow-md transition-all bg-card"
            >
              <div className="p-2 rounded-lg bg-primary/10 text-primary inline-block mb-4">
                {category.icon}
              </div>
              <h2 className="text-xl font-bold mb-2">{category.title}</h2>
              <p className="text-muted-foreground mb-6">{category.description}</p>

              <div className="space-y-4 mb-6">
                {category.guides.map((guide) => (
                  <Link
                    key={guide.title}
                    href={guide.link}
                    className="block p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <h3 className="font-medium mb-1">{guide.title}</h3>
                    <p className="text-sm text-muted-foreground">{guide.description}</p>
                  </Link>
                ))}
              </div>

              <Link
                href={`/documentation/${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-flex items-center text-primary hover:underline"
              >
                View all guides <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* Documentation Resources */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Additional Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/api-reference" className="block group">
              <div className="p-6 rounded-xl border border-border/50 hover:border-primary/20 hover:shadow-md transition-all bg-card h-full">
                <div className="mb-4">
                  <Code className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  API Reference
                </h3>
                <p className="text-muted-foreground">
                  Comprehensive documentation for developers integrating with the Billiq API.
                </p>
              </div>
            </Link>
            <Link href="/documentation/tutorials" className="block group">
              <div className="p-6 rounded-xl border border-border/50 hover:border-primary/20 hover:shadow-md transition-all bg-card h-full">
                <div className="mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  Video Tutorials
                </h3>
                <p className="text-muted-foreground">
                  Step-by-step video guides to help you master Billiq's features.
                </p>
              </div>
            </Link>
            <Link href="/documentation/samples" className="block group">
              <div className="p-6 rounded-xl border border-border/50 hover:border-primary/20 hover:shadow-md transition-all bg-card h-full">
                <div className="mb-4">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  Sample Templates
                </h3>
                <p className="text-muted-foreground">
                  Download sample invoice templates, reports, and other useful resources.
                </p>
              </div>
            </Link>
          </div>
          {/* Popular Topics */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8">Popular Topics</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {popularTopics.map((topic) => (
                <Link
                  key={topic.title}
                  href={topic.link}
                  className="block p-6 rounded-xl border border-border/50 hover:border-primary/20 hover:shadow-md transition-all bg-card h-full"
                >
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-muted-foreground">{topic.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Need Help CTA */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 rounded-3xl overflow-hidden">
            <div className="md:col-span-2 relative hidden md:block">
              <div className="absolute inset-0">
                <Image
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80"
                  alt="Customer support"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-3 p-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl opacity-70" />
              <div className="relative z-10">
                <h2 className="text-2xl font-bold mb-4">Need Additional Help?</h2>
                <p className="text-muted-foreground mb-6">
                  Can't find what you're looking for in our documentation? Our support team is ready
                  to assist you with any questions you might have.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/support"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    Contact Support
                  </Link>
                  <Link
                    href="/community"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-border px-8 text-sm font-medium shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    Join Community
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
