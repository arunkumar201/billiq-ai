import { Card } from "@billiq/ui/card";
import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import {
  BarChart,
  BookMarked,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Headphones,
  Newspaper,
  Quote,
  Search,
  Video,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resources | Billiq",
  description:
    "Explore our comprehensive resources including guides, tutorials, webinars, and case studies to help you get the most out of Billiq.",
  openGraph: {
    title: "Billiq Resources | Guides, Tutorials, and Best Practices",
    description:
      "Discover everything you need to succeed with Billiq through our comprehensive collection of resources.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Billiq Resources",
      },
    ],
  },
};

export default function ResourcesPage() {
  const resourceCategories = [
    {
      title: "Documentation",
      description: "Detailed guides and reference documentation for all Billiq features",
      icon: <BookOpen className="h-6 w-6" />,
      link: "/documentation",
      bgColor: "bg-blue-500/10",
      textColor: "text-blue-600",
      resources: [
        {
          title: "Getting Started Guide",
          description: "Learn the basics of setting up your Billiq account",
          icon: <FileText className="h-5 w-5" />,
          link: "/documentation/getting-started",
        },
        {
          title: "API Reference",
          description: "Comprehensive API documentation for developers",
          icon: <FileText className="h-5 w-5" />,
          link: "/documentation/api",
        },
        {
          title: "Feature Guides",
          description: "Detailed guides for all Billiq features",
          icon: <FileText className="h-5 w-5" />,
          link: "/documentation/features",
        },
      ],
    },
    {
      title: "Video Tutorials",
      description: "Watch step-by-step tutorials to master Billiq features",
      icon: <Video className="h-6 w-6" />,
      link: "/resources/videos",
      bgColor: "bg-red-500/10",
      textColor: "text-red-600",
      resources: [
        {
          title: "Billing Automation Series",
          description: "Learn how to automate your billing process",
          icon: <Video className="h-5 w-5" />,
          link: "/resources/videos/automation",
        },
        {
          title: "Advanced Reporting Tutorial",
          description: "Create custom reports to track your business metrics",
          icon: <Video className="h-5 w-5" />,
          link: "/resources/videos/reporting",
        },
        {
          title: "Client Portal Walkthrough",
          description: "Tour of the client portal features",
          icon: <Video className="h-5 w-5" />,
          link: "/resources/videos/client-portal",
        },
      ],
    },
    {
      title: "Webinars",
      description: "Join our live and recorded webinars for in-depth training",
      icon: <Headphones className="h-6 w-6" />,
      link: "/resources/webinars",
      bgColor: "bg-orange-500/10",
      textColor: "text-orange-600",
      resources: [
        {
          title: "Optimizing Your Billing Workflow",
          description: "Best practices for streamlining your billing process",
          icon: <Headphones className="h-5 w-5" />,
          link: "/resources/webinars/workflow",
        },
        {
          title: "Financial Reporting Masterclass",
          description: "Unlock insights from your billing data",
          icon: <Headphones className="h-5 w-5" />,
          link: "/resources/webinars/reporting",
        },
        {
          title: "Industry-Specific Billing Strategies",
          description: "Tailored billing approaches for different industries",
          icon: <Headphones className="h-5 w-5" />,
          link: "/resources/webinars/industries",
        },
      ],
    },
    {
      title: "Case Studies",
      description: "See how other businesses have succeeded with Billiq",
      icon: <BarChart className="h-6 w-6" />,
      link: "/resources/case-studies",
      bgColor: "bg-green-500/10",
      textColor: "text-green-600",
      resources: [
        {
          title: "Agency Growth: 40% More Efficiency",
          description: "How a creative agency scaled their billing operations",
          icon: <BarChart className="h-5 w-5" />,
          link: "/resources/case-studies/agency",
        },
        {
          title: "SaaS Company Reduces Overdue Payments",
          description: "Improved cash flow with automated reminders",
          icon: <BarChart className="h-5 w-5" />,
          link: "/resources/case-studies/saas",
        },
        {
          title: "Healthcare Provider Streamlines Billing",
          description: "Simplified complex billing requirements",
          icon: <BarChart className="h-5 w-5" />,
          link: "/resources/case-studies/healthcare",
        },
      ],
    },
    {
      title: "E-books & Guides",
      description: "Downloadable resources to help you master billing",
      icon: <BookMarked className="h-6 w-6" />,
      link: "/resources/ebooks",
      bgColor: "bg-purple-500/10",
      textColor: "text-purple-600",
      resources: [
        {
          title: "The Ultimate Guide to Billing Automation",
          description: "A comprehensive guide for businesses of all sizes",
          icon: <Download className="h-5 w-5" />,
          link: "/resources/ebooks/automation",
        },
        {
          title: "Cash Flow Optimization Strategies",
          description: "Techniques to improve your business cash flow",
          icon: <Download className="h-5 w-5" />,
          link: "/resources/ebooks/cash-flow",
        },
        {
          title: "International Billing Handbook",
          description: "Guide to managing global clients and payments",
          icon: <Download className="h-5 w-5" />,
          link: "/resources/ebooks/international",
        },
      ],
    },
    {
      title: "Blog",
      description: "Latest articles, tips, and industry insights",
      icon: <Newspaper className="h-6 w-6" />,
      link: "/blog",
      bgColor: "bg-cyan-500/10",
      textColor: "text-cyan-600",
      resources: [
        {
          title: "5 Ways to Reduce Late Payments",
          description: "Proven strategies to get paid faster",
          icon: <ExternalLink className="h-5 w-5" />,
          link: "/blog/reduce-late-payments",
        },
        {
          title: "AI in Billing: The Future is Here",
          description: "How AI is transforming the billing landscape",
          icon: <ExternalLink className="h-5 w-5" />,
          link: "/blog/ai-billing",
        },
        {
          title: "Tax Season Preparation Guide",
          description: "Simplify your tax filing with proper billing practices",
          icon: <ExternalLink className="h-5 w-5" />,
          link: "/blog/tax-season",
        },
      ],
    },
  ];

  return (
    <div className="relative">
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
              <span className="relative">Knowledge Center</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            Resources to Help You Succeed
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10">
            Explore our comprehensive library of guides, tutorials, webinars, and other resources to
            help you get the most out of Billiq.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <input
              type="text"
              placeholder="Search resources..."
              className="w-full pl-10 pr-4 py-3 rounded-full bg-background border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Resource Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {resourceCategories.map((category, index) => (
            <Card
              key={index}
              className="border border-border/50 hover:border-border hover:shadow-md transition-all rounded-xl overflow-hidden"
            >
              <div className="p-6">
                <div
                  className={`inline-flex items-center justify-center p-2 rounded-lg ${category.bgColor} ${category.textColor} mb-4`}
                >
                  {category.icon}
                </div>
                <h2 className="text-xl font-bold mb-2">{category.title}</h2>
                <p className="text-muted-foreground mb-4">{category.description}</p>

                <ul className="space-y-3 mb-6">
                  {category.resources.map((resource, idx) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                    <li key={idx}>
                      <Link
                        href={resource.link}
                        className="flex items-start gap-2 hover:text-primary transition-colors"
                      >
                        <div className={`mt-0.5 ${category.textColor}`}>{resource.icon}</div>
                        <div>
                          <div className="font-medium">{resource.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {resource.description}
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={category.link}
                  className={`inline-flex items-center gap-1 font-medium ${category.textColor} hover:opacity-80 transition-opacity`}
                >
                  View all {category.title.toLowerCase()}
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* Testimonial */}
        <div className="max-w-4xl mx-auto mb-16 p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl opacity-70" />
          <div className="relative z-10">
            <Quote className="text-primary h-8 w-8 mb-4" />
            <blockquote className="text-xl mb-4">
              The resources provided by Billiq have been invaluable to our team. Their documentation
              and tutorials helped us implement automated billing workflows that have saved us
              countless hours each month.
            </blockquote>
            <div className="flex items-center">
              <Image
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80"
                alt="Sarah Johnson"
                width={48}
                height={48}
                className="rounded-full mr-4"
              />
              <div>
                <p className="font-medium">Sarah Johnson</p>
                <p className="text-sm text-muted-foreground">Operations Director, TechFlow Inc.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Support CTA */}
        <div className="max-w-4xl mx-auto px-8 py-12 rounded-3xl bg-muted/30 border border-border/10 text-center">
          <h2 className="text-2xl font-bold mb-4">Need Additional Help?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for in our resources? Our support team is ready to assist
            you with any questions you might have about Billiq.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/documentation"
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Browse Documentation
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-muted px-8 text-sm font-medium shadow transition-colors hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
