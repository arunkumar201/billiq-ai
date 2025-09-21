import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Features - Replace Midjourney, Runway & ElevenLabs | BilliqAI AI Studio",
  description:
    "See how BilliqAI replaces 5+ AI subscriptions. Professional image generation, video creation, voice synthesis & AI agents in one platform. Save $300+ monthly with better integration.",
  keywords:
    "replace midjourney runway elevenlabs, AI content creation platform, unified AI studio, AI image video voice agents, content creation tools comparison, AI subscription alternative",
  openGraph: {
    title: "BilliqAI Features - Replace 5+ AI Subscriptions with One Platform",
    description:
      "Professional AI content creation without juggling multiple subscriptions. Images, videos, voice & agents in one unified studio. Save $300+ monthly.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "BilliqAI Features - All-in-One AI Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BilliqAI Features - Replace 5+ AI Subscriptions",
    description:
      "Professional AI content creation in one platform. Save $300+ monthly vs separate tools.",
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

export default function FeaturesPage() {
  const features = [
    {
      title: "AI Image Generation Studio",
      description:
        "Create stunning visuals with advanced AI models including DALL-E, Midjourney, and Stable Diffusion. Generate, edit, and batch process images with automatic brand consistency.",
      icon: "/icons/features/ai.svg",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80",
    },
    {
      title: "Professional Video Creation",
      description:
        "Produce engaging videos with AI avatars, lip-sync technology, and multi-language dubbing. Create complete video campaigns in minutes with scene orchestration.",
      icon: "/icons/features/automation.svg",
      image:
        "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80",
    },
    {
      title: "Natural Voice Synthesis",
      description:
        "Generate lifelike speech with emotion control and voice cloning. Create multi-speaker content with perfect pronunciation in 50+ languages.",
      icon: "/icons/features/globe.svg",
      image:
        "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&q=80",
    },
    {
      title: "Custom AI Agent Builder",
      description:
        "Build intelligent agents with visual workflow designer. Automate complex business processes and create specialized AI assistants for any use case.",
      icon: "/icons/features/analytics.svg",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80",
    },
    {
      title: "Brand DNA System",
      description:
        "Maintain perfect brand consistency across all AI-generated content. Upload your brand assets once and automatically apply them to all generations.",
      icon: "/icons/features/integration.svg",
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80",
    },
    {
      title: "Enterprise Security & Compliance",
      description:
        "SOC 2 compliant platform with end-to-end encryption, audit logging, SSO integration, and comprehensive GDPR/HIPAA compliance.",
      icon: "/icons/features/portal.svg",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80",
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
            Stop Paying for 5+ AI Subscriptions
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
            Get professional image generation, video creation, voice synthesis, and AI agents in one
            platform. Same quality as separate tools, but integrated and 70% cheaper.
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
            <h2 className="text-3xl font-bold mb-6">
              Ready to Cancel Your Other AI Subscriptions?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-muted-foreground">
              Join 25,000+ creators who replaced Midjourney, Runway, ElevenLabs, and more with
              BilliqAI. Start your free trial and see why they made the switch.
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
