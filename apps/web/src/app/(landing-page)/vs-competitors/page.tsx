import { Sparkles } from "@billiq/ui/components/ui/colorful-theme";
import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BilliqAI vs Competitors - Why Choose Our All-in-One AI Studio | Comparison 2025",
  description:
    "Compare BilliqAI with Midjourney, Runway, ElevenLabs, and other AI tools. See why our unified platform saves 50% while providing better integration and workflows.",
  keywords:
    "BilliqAI vs Midjourney, AI tools comparison, unified AI platform, content creation comparison, AI generation studio comparison",
  openGraph: {
    title: "BilliqAI vs Competitors - Complete AI Tools Comparison",
    description:
      "See why BilliqAI's unified platform beats separate AI tools. Save 50% with better integration.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BilliqAI vs Competitors - AI Tools Comparison",
    description: "Unified AI platform vs separate tools. Save 50% with better workflows.",
  },
};

export default function CompetitorComparison() {
  const competitors = [
    {
      name: "Separate AI Tools",
      subtitle: "Midjourney + Runway + ElevenLabs + Others",
      price: "$454/month",
      features: {
        "Image Generation": true,
        "Video Creation": true,
        "Voice Synthesis": true,
        "Custom AI Agents": false,
        "Unified Workflows": false,
        "Brand Consistency": false,
        "Real-time Collaboration": false,
        "Enterprise Security": "Partial",
        "API Integration": "Limited",
        "24/7 Support": false,
        "Cost per Month": "$454",
        "Setup Complexity": "High",
      },
    },
    {
      name: "BilliqAI",
      subtitle: "All-in-One AI Generation Studio",
      price: "$75/month",
      isRecommended: true,
      features: {
        "Image Generation": true,
        "Video Creation": true,
        "Voice Synthesis": true,
        "Custom AI Agents": true,
        "Unified Workflows": true,
        "Brand Consistency": true,
        "Real-time Collaboration": true,
        "Enterprise Security": true,
        "API Integration": true,
        "24/7 Support": true,
        "Cost per Month": "$75",
        "Setup Complexity": "Low",
      },
    },
  ];

  const detailedComparison = [
    {
      category: "Image Generation",
      billiqai:
        "Multi-model access (DALL-E, Midjourney, Stable Diffusion) with intelligent routing",
      competitors: "Single model per subscription, requires multiple accounts",
      advantage: "billiqai",
    },
    {
      category: "Video Creation",
      billiqai: "AI avatars, lip-sync, multi-language dubbing, scene orchestration",
      competitors: "Basic video generation, limited avatar options",
      advantage: "billiqai",
    },
    {
      category: "Voice Synthesis",
      billiqai: "Voice cloning, emotion control, 50+ languages, multi-speaker content",
      competitors: "Good voice quality but limited integration with other content types",
      advantage: "tie",
    },
    {
      category: "Workflow Integration",
      billiqai: "Seamless workflows between all content types, automatic brand consistency",
      competitors: "Manual export/import between tools, no consistency guarantees",
      advantage: "billiqai",
    },
    {
      category: "Cost Efficiency",
      billiqai: "$75/month for all capabilities",
      competitors: "$454/month for equivalent separate tools",
      advantage: "billiqai",
    },
    {
      category: "Enterprise Features",
      billiqai: "SOC 2 compliant, SSO, audit logging, white-label options",
      competitors: "Varies by tool, often limited enterprise features",
      advantage: "billiqai",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <Sparkles className="inline-block mb-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
            BilliqAI vs Competitors
          </h1>
        </Sparkles>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          See why businesses choose our unified AI generation studio over multiple separate tools.
          Save 50% while getting better integration, workflows, and enterprise features.
        </p>
      </div>

      {/* Quick Comparison Table */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Quick Comparison</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {competitors.map((competitor, _index) => (
            <div
              key={competitor.name}
              className={`relative p-8 rounded-2xl border ${
                competitor.isRecommended ? "border-primary bg-primary/5" : "border-border bg-card"
              }`}
            >
              {competitor.isRecommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
                    Recommended
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{competitor.name}</h3>
                <p className="text-muted-foreground mb-4">{competitor.subtitle}</p>
                <div className="text-3xl font-bold text-primary">{competitor.price}</div>
              </div>

              <div className="space-y-3">
                {Object.entries(competitor.features).map(([feature, value]) => (
                  <div key={feature} className="flex items-center justify-between">
                    <span className="text-sm">{feature}</span>
                    <div className="flex items-center">
                      {value === true ? (
                        <Check className="h-5 w-5 text-green-500" />
                      ) : value === false ? (
                        <X className="h-5 w-5 text-red-500" />
                      ) : (
                        <span className="text-sm text-muted-foreground">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {competitor.isRecommended && (
                <div className="mt-6">
                  <Link
                    href="/auth/sign-up"
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 transition-colors"
                  >
                    Start Free Trial
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Comparison */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Detailed Feature Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-border rounded-lg">
            <thead>
              <tr className="bg-muted/50">
                <th className="border border-border p-4 text-left">Category</th>
                <th className="border border-border p-4 text-left">BilliqAI</th>
                <th className="border border-border p-4 text-left">Separate Tools</th>
              </tr>
            </thead>
            <tbody>
              {detailedComparison.map((item, index) => (
                <tr
                  key={item.category}
                  className={index % 2 === 0 ? "bg-background" : "bg-muted/20"}
                >
                  <td className="border border-border p-4 font-medium">{item.category}</td>
                  <td
                    className={`border border-border p-4 ${item.advantage === "billiqai" ? "bg-green-50 dark:bg-green-950/20" : ""}`}
                  >
                    {item.billiqai}
                  </td>
                  <td
                    className={`border border-border p-4 ${item.advantage === "competitors" ? "bg-green-50 dark:bg-green-950/20" : ""}`}
                  >
                    {item.competitors}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Annual Cost Comparison</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 border border-red-200 rounded-lg bg-red-50 dark:bg-red-950/20">
            <h3 className="text-xl font-bold mb-4 text-red-700 dark:text-red-400">
              Separate AI Tools
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Midjourney Pro</span>
                <span>$720/year</span>
              </div>
              <div className="flex justify-between">
                <span>Runway Pro</span>
                <span>$1,140/year</span>
              </div>
              <div className="flex justify-between">
                <span>ElevenLabs Pro</span>
                <span>$1,188/year</span>
              </div>
              <div className="flex justify-between">
                <span>Agent Platform</span>
                <span>$2,400/year</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total Annual Cost</span>
                <span>$5,448</span>
              </div>
            </div>
          </div>

          <div className="p-8 border border-green-200 rounded-lg bg-green-50 dark:bg-green-950/20">
            <h3 className="text-xl font-bold mb-4 text-green-700 dark:text-green-400">
              BilliqAI Professional
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>All AI Generation Studios</span>
                <span>$900/year</span>
              </div>
              <div className="flex justify-between">
                <span>Unified Workflows</span>
                <span>Included</span>
              </div>
              <div className="flex justify-between">
                <span>Brand Consistency</span>
                <span>Included</span>
              </div>
              <div className="flex justify-between">
                <span>Enterprise Features</span>
                <span>Included</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total Annual Cost</span>
                <span>$900</span>
              </div>
              <div className="text-center mt-4 p-3 bg-green-100 dark:bg-green-900/30 rounded">
                <span className="font-bold text-green-700 dark:text-green-400">
                  Save $4,548/year (83% savings)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose BilliqAI */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Why Choose BilliqAI?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-xl font-bold mb-2">83% Cost Savings</h3>
            <p className="text-muted-foreground">
              Save thousands annually by replacing multiple AI subscriptions with one comprehensive
              platform.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-bold mb-2">70% Faster Workflows</h3>
            <p className="text-muted-foreground">
              Eliminate context switching and manual exports with seamless integrated workflows.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Perfect Brand Consistency</h3>
            <p className="text-muted-foreground">
              Automatic brand application across all content types ensures consistent visual
              identity.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 p-12 rounded-2xl">
        <h2 className="text-3xl font-bold mb-4">Ready to Save 83% on AI Tools?</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join 25,000+ creators and businesses who switched to BilliqAI's unified platform. Start
          your free trial today and experience the difference.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/auth/sign-up"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Start Free Trial - No Credit Card Required
          </Link>
          <Link
            href="/demo"
            className="inline-flex h-12 items-center justify-center rounded-full bg-muted px-8 text-base font-medium shadow transition-colors hover:bg-muted/80"
          >
            Watch Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
