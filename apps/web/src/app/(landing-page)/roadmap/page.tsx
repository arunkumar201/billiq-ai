import { Badge } from '@billiq/ui/badge';
import { DotPattern } from '@billiq/ui/components/ui/colorful-theme';
import { Calendar, CalendarRange, CheckCircle2, Clock, PlusCircle } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Product Roadmap | Billiq',
  description:
    "Explore our product roadmap to see what features and improvements we're working on and what's coming soon to Billiq.",
  openGraph: {
    title: 'Billiq Product Roadmap | Our Vision for the Future',
    description:
      "See what's coming next with Billiq's product development. Explore our roadmap of upcoming features and improvements.",
    images: [
      {
        url: 'https://images.unsplash.com/photo-1494412519320-aa613df70c87?auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Billiq Roadmap',
      },
    ],
  },
};

export default function RoadmapPage() {
  const quarters = [
    {
      name: 'Q2 2025',
      status: 'current',
      items: [
        {
          title: 'Advanced recurring billing templates',
          description:
            'Create complex recurring billing schedules with flexible payment terms and conditions.',
          status: 'in-progress',
          eta: 'May 2025',
        },
        {
          title: 'Custom report builder',
          description:
            'Build your own reports with a drag-and-drop interface to focus on the metrics that matter to your business.',
          status: 'in-progress',
          eta: 'June 2025',
        },
        {
          title: 'Multi-language invoice support',
          description:
            'Create invoices in multiple languages to better serve your international clients.',
          status: 'planned',
          eta: 'June 2025',
        },
      ],
    },
    {
      name: 'Q3 2025',
      status: 'upcoming',
      items: [
        {
          title: 'Advanced quote management',
          description:
            'Create, track, and convert quotes to invoices seamlessly with approval workflows.',
          status: 'planned',
          eta: 'July 2025',
        },
        {
          title: 'Enhanced mobile app',
          description:
            'Redesigned mobile experience with new features including document scanning and offline mode.',
          status: 'planned',
          eta: 'August 2025',
        },
        {
          title: 'Expense tracking & categorization',
          description:
            'Track business expenses with receipt scanning and automatic categorization using AI.',
          status: 'planned',
          eta: 'September 2025',
        },
      ],
    },
    {
      name: 'Q4 2025',
      status: 'upcoming',
      items: [
        {
          title: 'Advanced subscription management',
          description:
            'Manage complex subscription models with upgrades, downgrades, and custom billing cycles.',
          status: 'planned',
          eta: 'October 2025',
        },
        {
          title: 'Project profitability tracking',
          description:
            'Track revenue, expenses, and profitability for individual projects and clients.',
          status: 'planned',
          eta: 'November 2025',
        },
        {
          title: 'Inventory management integration',
          description:
            'Connect your inventory system to automatically update stock levels when creating invoices.',
          status: 'planned',
          eta: 'December 2025',
        },
      ],
    },
    {
      name: '2026',
      status: 'future',
      items: [
        {
          title: 'Dynamic pricing optimization',
          description:
            'AI-powered pricing recommendations based on client behavior and market data.',
          status: 'considering',
          eta: 'Q1 2026',
        },
        {
          title: 'Enhanced financial forecasting',
          description: 'Predict future revenue and cash flow with machine learning models.',
          status: 'considering',
          eta: 'Q2 2026',
        },
        {
          title: 'Global tax compliance automation',
          description:
            'Automatically calculate and validate tax requirements across multiple jurisdictions.',
          status: 'considering',
          eta: 'Q3 2026',
        },
      ],
    },
  ];

  const recentUpdates = [
    {
      date: 'April 2025',
      items: [
        {
          title: 'AI-powered invoice generation',
          description:
            'Generate accurate invoices in seconds using our advanced AI that learns from your business patterns.',
          status: 'released',
        },
        {
          title: 'Enhanced client portal',
          description:
            'Redesigned client portal with improved payment experience and document management.',
          status: 'released',
        },
      ],
    },
    {
      date: 'March 2025',
      items: [
        {
          title: 'Multi-currency support',
          description:
            'Bill clients globally with support for 135+ currencies and automatic exchange rate calculations.',
          status: 'released',
        },
        {
          title: 'Advanced analytics dashboard',
          description:
            'Gain valuable insights into your cash flow, revenue trends, and client payment behaviors.',
          status: 'released',
        },
      ],
    },
  ];

  type StatusType = 'released' | 'in-progress' | 'planned' | 'considering';
  type QuarterStatusType = 'current' | 'upcoming' | 'future';

  const getStatusBadge = (status: StatusType) => {
    switch (status) {
      case 'released':
        return (
          <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200/30">
            Released
          </Badge>
        );
      case 'in-progress':
        return (
          <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-200/30">
            In Progress
          </Badge>
        );
      case 'planned':
        return (
          <Badge
            variant="outline"
            className="bg-orange-500/10 text-orange-600 border-orange-200/30"
          >
            Planned
          </Badge>
        );
      case 'considering':
        return (
          <Badge
            variant="outline"
            className="bg-purple-500/10 text-purple-600 border-purple-200/30"
          >
            Considering
          </Badge>
        );
      default:
        return null;
    }
  };

  const getStatusIcon = (status: StatusType) => {
    switch (status) {
      case 'released':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'planned':
        return <Calendar className="h-5 w-5 text-orange-500" />;
      case 'considering':
        return <PlusCircle className="h-5 w-5 text-purple-500" />;
      default:
        return null;
    }
  };

  const getQuarterClasses = (status: QuarterStatusType) => {
    switch (status) {
      case 'current':
        return 'border-primary/50 bg-primary/5';
      case 'upcoming':
        return 'border-blue-500/30 bg-blue-500/5';
      case 'future':
        return 'border-purple-500/30 bg-purple-500/5';
      default:
        return 'border-border bg-background';
    }
  };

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
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative px-6 py-2 text-sm font-medium rounded-full bg-primary/10 text-primary">
              <div className="absolute inset-0 rounded-full bg-primary/5 animate-pulse" />
              <span className="relative">Product Roadmap</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            Our Vision for the Future
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
            Explore our product roadmap to see what we're building now, what's coming next, and our
            long-term vision for Billiq.
          </p>
        </div>

        {/* Roadmap legend */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            <span>Released</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-500" />
            <span>In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-orange-500" />
            <span>Planned</span>
          </div>
          <div className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-purple-500" />
            <span>Considering</span>
          </div>
        </div>

        {/* Roadmap timeline */}
        <div className="grid gap-12 mb-24 max-w-5xl mx-auto">
          {quarters.map((quarter) => (
            <div
              key={quarter.name}
              className={`relative border rounded-xl p-6 ${getQuarterClasses(
                quarter.status as QuarterStatusType,
              )}`}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <CalendarRange
                  className={`h-5 w-5 ${
                    quarter.status === 'current'
                      ? 'text-primary'
                      : quarter.status === 'upcoming'
                        ? 'text-blue-500'
                        : 'text-purple-500'
                  }`}
                />
                {quarter.name}
                {quarter.status === 'current' && (
                  <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/30 ml-2"
                  >
                    Current
                  </Badge>
                )}
              </h2>
              <div className="grid gap-6">
                {quarter.items.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="mt-0.5">{getStatusIcon(item.status as StatusType)}</div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg font-medium">{item.title}</h3>
                        {getStatusBadge(item.status as StatusType)}
                        {item.eta && (
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" /> ETA: {item.eta}
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recently shipped */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">Recently Released</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            {recentUpdates.map((update) => (
              <div
                key={update.date}
                className="border border-green-500/30 rounded-xl p-6 bg-green-500/5"
              >
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-green-500" />
                  {update.date}
                </h3>
                <div className="grid gap-6">
                  {update.items.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="mt-0.5">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-lg font-medium">{item.title}</h4>
                          {getStatusBadge(item.status as StatusType)}
                        </div>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback CTA */}
        <div className="max-w-4xl mx-auto px-8 py-12 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl opacity-70" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16 text-center md:text-left">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-4">Have a feature idea?</h2>
              <p className="text-muted-foreground mb-0">
                We love hearing from our customers! Share your feature ideas and product feedback to
                help shape the future of Billiq.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                Submit Feedback
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
