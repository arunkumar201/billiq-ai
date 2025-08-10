import { Button } from "@billiq/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@billiq/ui/card";
import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { Tabs, TabsList, TabsTrigger } from "@billiq/ui/tabs";
import { Check, HelpCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing | Billiq",
  description:
    "Flexible plans to meet your billing needs. Choose the perfect plan for your business with transparent pricing and no hidden fees.",
  openGraph: {
    title: "Billiq Pricing | Find the Perfect Plan",
    description:
      "From startups to enterprises, we have a plan for every business. Scale as you grow with transparent pricing.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Billiq Pricing",
      },
    ],
  },
};

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      description: "Perfect for freelancers and small businesses just getting started.",
      features: [
        "Up to 20 clients",
        "Unlimited invoices",
        "Basic reports",
        "Email support",
        "1 user account",
        "Standard integrations",
      ],
      limitedFeatures: ["Basic automation", "30-day transaction history"],
      priceMonthly: "$19",
      priceAnnual: "$190",
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Professional",
      description: "Ideal for growing businesses looking to scale their billing process.",
      features: [
        "Up to 100 clients",
        "Unlimited invoices",
        "Advanced reports and analytics",
        "Priority email support",
        "5 user accounts",
        "All integrations",
        "Custom branding",
        "Invoice automation",
        "1-year transaction history",
      ],
      limitedFeatures: [],
      priceMonthly: "$49",
      priceAnnual: "$490",
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      description: "For established businesses with complex billing needs and multiple teams.",
      features: [
        "Unlimited clients",
        "Unlimited invoices",
        "Custom reports and dashboards",
        "24/7 dedicated support",
        "Unlimited user accounts",
        "All integrations",
        "Custom branding",
        "Advanced automation",
        "API access",
        "Dedicated account manager",
        "Unlimited transaction history",
      ],
      limitedFeatures: [],
      priceMonthly: "Custom",
      priceAnnual: "Custom",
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
            Choose the Perfect Plan for Your Business
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-12">
            No hidden fees or surprise charges. All plans come with a 14-day free trial. Scale as
            you grow with flexible billing options.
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
            ].map((faq, index) => (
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
