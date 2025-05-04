import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Features | Billiq",
  description:
    "Explore the powerful features that make Billiq the leading AI-powered billing platform for modern businesses.",
  openGraph: {
    title: "Billiq Features | Streamline Your Billing Process",
    description:
      "Discover how Billiq's AI-powered features can help you automate and optimize your billing workflow.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Billiq Features",
      },
    ],
  },
};

export default function FeaturesPage() {
  const features = [
    {
      title: "AI-Powered Invoice Generation",
      description:
        "Generate accurate invoices in seconds using our advanced AI that learns from your business patterns.",
      icon: "/icons/features/ai.svg",
      image:
        "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80",
    },
    {
      title: "Automated Payment Reminders",
      description:
        "Never chase late payments again. Schedule personalized payment reminders that get results.",
      icon: "/icons/features/automation.svg",
      image:
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80",
    },
    {
      title: "Multi-Currency Support",
      description:
        "Bill clients globally with support for 135+ currencies and automatic exchange rate calculations.",
      icon: "/icons/features/globe.svg",
      image:
        "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80",
    },
    {
      title: "Advanced Analytics Dashboard",
      description:
        "Gain valuable insights into your cash flow, revenue trends, and client payment behaviors.",
      icon: "/icons/features/analytics.svg",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
    },
    {
      title: "Seamless Integrations",
      description:
        "Connect with your favorite tools including QuickBooks, Xero, Stripe, PayPal, and more.",
      icon: "/icons/features/integration.svg",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80",
    },
    {
      title: "Client Portal",
      description:
        "Provide a professional experience for your clients with a dedicated portal for invoices and payments.",
      icon: "/icons/features/portal.svg",
      image:
        "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80",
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
              <span className="relative">Powerful Features</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            Everything You Need to Streamline Billing
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
            Discover how Billiq can transform your billing process with powerful automation,
            AI-enhanced capabilities, and intuitive workflows.
          </p>
        </div>

        {/* Feature List */}
        <div className="space-y-32 mb-24">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-10 lg:gap-16 items-center`}
            >
              <div className="flex-1 lg:max-w-xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-muted/50 p-2 rounded-lg">
                    <Image src={feature.icon} alt="" width={24} height={24} className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold">{feature.title}</h2>
                </div>
                <p className="text-muted-foreground text-lg mb-6">{feature.description}</p>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex-1 lg:max-w-xl">
                <div className="relative rounded-xl overflow-hidden border border-border/10 shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-secondary/5 to-accent/5 opacity-50" />
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={800}
                    height={500}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-8 lg:p-16 text-center">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 h-64 w-64 rounded-full bg-secondary/20 blur-3xl transform rotate-45 opacity-70" />
          <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-64 w-64 rounded-full bg-primary/20 blur-3xl transform -rotate-45 opacity-70" />

          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">Ready to transform your billing process?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-muted-foreground">
              Join thousands of businesses that use Billiq to streamline their billing and get paid
              faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/pricing"
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                View Pricing
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full bg-muted px-8 text-sm font-medium shadow transition-colors hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
