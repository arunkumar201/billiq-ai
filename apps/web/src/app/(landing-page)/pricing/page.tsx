import { Button } from "@billiq/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@billiq/ui/card";
import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { Tabs, TabsList, TabsTrigger } from "@billiq/ui/tabs";
import { Check, HelpCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing - Save $300+ Monthly vs Separate AI Tools | BilliqAI",
  description:
    "Replace Midjourney ($60) + Runway ($95) + ElevenLabs ($99) + more with BilliqAI starting at $29/month. All AI studios included. 14-day free trial, no credit card required.",
  keywords:
    "AI tools pricing comparison, replace midjourney runway elevenlabs cost, AI subscription savings, unified AI platform pricing, content creation tools cost",
  openGraph: {
    title: "BilliqAI Pricing - Save $300+ Monthly vs Separate AI Tools",
    description:
      "Why pay $400+ for separate AI subscriptions? Get images, videos, voice & agents in one platform starting at $29/month. 14-day free trial.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "BilliqAI Pricing - AI Tools Cost Comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BilliqAI Pricing - Save $300+ Monthly vs Separate AI Tools",
    description:
      "Replace multiple AI subscriptions with one platform. Save money, get better integration.",
  },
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
};

export default function PricingPage() {
  const plans = [
    {
      name: "Creator",
      description:
        "Perfect for individual creators and freelancers. Replaces 3-4 AI subscriptions.",
      features: [
        "1,000 AI generations/month",
        "All 4 studios: Image, Video, Voice, Agents",
        "HD quality (1080p videos, high-res images)",
        "Basic voice cloning (3 voices)",
        "Commercial usage rights",
        "Email support",
      ],
      limitedFeatures: ["Watermark on videos", "Basic templates only"],
      priceMonthly: "$29",
      priceAnnual: "$290",
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Professional",
      description:
        "For businesses and teams. Replaces 5+ AI subscriptions with better integration.",
      features: [
        "5,000 AI generations/month",
        "4K video & advanced editing tools",
        "Unlimited voice cloning",
        "Advanced AI agents & workflows",
        "Team collaboration (10 users)",
        "Priority support & training",
        "Full API access & webhooks",
        "Custom branding & templates",
        "Analytics & usage tracking",
      ],
      limitedFeatures: [],
      priceMonthly: "$79",
      priceAnnual: "$790",
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      description:
        "For large organizations. Complete replacement for all AI content creation tools.",
      features: [
        "Unlimited AI generations",
        "Custom model fine-tuning",
        "White-label & on-premise deployment",
        "Advanced security & compliance (SOC 2)",
        "Unlimited users & workspaces",
        "24/7 dedicated success manager",
        "Custom integrations & SLA",
        "Advanced analytics & reporting",
        "Custom training & onboarding",
      ],
      limitedFeatures: [],
      priceMonthly: "$299",
      priceAnnual: "$2990",
      cta: "Contact Sales",
      popular: false,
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
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative px-6 py-2 text-sm font-medium rounded-full bg-primary/10 text-primary">
              <div className="absolute inset-0 rounded-full bg-primary/5 animate-pulse" />
              <span className="relative">Simple, Transparent Pricing</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            Save $300+ Monthly vs Separate AI Tools
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-12">
            Why pay $400+ for Midjourney Pro + Runway + ElevenLabs + ChatGPT Plus? Get everything in
            one platform starting at $29/month. 14-day free trial, no credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="flex justify-center mb-12">
            <Tabs defaultValue="monthly" className="w-auto">
              <TabsList className="grid w-full grid-cols-2 h-12 p-1 rounded-full">
                <TabsTrigger value="monthly" className="rounded-full px-8">
                  Monthly
                </TabsTrigger>
                <TabsTrigger value="annual" className="rounded-full px-8">
                  Annual <span className="ml-1 text-xs opacity-80">(-16%)</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative rounded-xl border ${
                plan.popular ? "border-primary/50 shadow-lg shadow-primary/10" : "border-border"
              } transition-all duration-200 hover:shadow-md hover:scale-[1.01]`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-0 right-0 flex justify-center">
                  <div className="px-4 py-1 text-xs font-medium rounded-full bg-primary text-primary-foreground">
                    Most Popular
                  </div>
                </div>
              )}
              <CardHeader className="pt-8 pb-4">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  {plan.priceMonthly === "Custom" ? (
                    <div className="text-3xl font-bold text-primary">Custom</div>
                  ) : (
                    <div className="text-3xl font-bold">
                      {plan.priceMonthly}
                      {plan.priceMonthly !== "Custom" && (
                        <span className="text-sm font-normal text-muted-foreground">/mo</span>
                      )}
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground text-sm h-12">{plan.description}</p>
              </CardHeader>
              <CardContent className="pb-6">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {plan.limitedFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="h-5 w-5 shrink-0 text-muted-foreground/50 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-4 pb-8">
                {plan.name === "Enterprise" ? (
                  <Link href="/contact" className="w-full">
                    <Button
                      variant={plan.popular ? "default" : "outline"}
                      className={`w-full rounded-full ${
                        plan.popular ? "" : "border-primary text-primary hover:bg-primary/5"
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant={plan.popular ? "default" : "outline"}
                    className={`w-full rounded-full ${
                      plan.popular ? "" : "border-primary text-primary hover:bg-primary/5"
                    }`}
                  >
                    {plan.cta}
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto pt-16 border-t border-border/50">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="grid gap-6">
            {[
              {
                question: "Can I switch plans later?",
                answer:
                  "Yes, you can upgrade or downgrade your plan at any time. Changes to your billing will be prorated.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept all major credit cards, PayPal, and bank transfers for annual plans.",
              },
              {
                question: "Is there a setup fee?",
                answer:
                  "No, there are no setup fees for any of our plans. You can get started immediately.",
              },
              {
                question: "What happens after my trial ends?",
                answer:
                  "After your 14-day trial, you'll be charged for the plan you selected. You can cancel anytime before the trial ends.",
              },
              {
                question: "Do you offer discounts for non-profits?",
                answer:
                  "Yes, we offer special pricing for non-profit organizations. Please contact our sales team for details.",
              },
            ].map((faq, _index) => (
              <div
                key={faq.question}
                className="p-6 rounded-xl bg-muted/50 hover:bg-muted/70 transition-colors"
              >
                <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise CTA */}
        <div className="max-w-6xl mx-auto mt-20 p-8 lg:p-12 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl opacity-70" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-16 text-center lg:text-left">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4">Need a customized solution?</h2>
              <p className="text-lg text-muted-foreground mb-0">
                Our Enterprise plan can be tailored to your specific needs with custom features,
                dedicated support, and special integrations.
              </p>
            </div>
            <div className="shrink-0">
              <Link href="/contact">
                <Button size="lg" className="rounded-full px-8">
                  Contact Our Sales Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
