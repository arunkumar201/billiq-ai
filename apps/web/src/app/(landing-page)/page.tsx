import { Sparkles } from "@billiq/ui/components/ui/colorful-theme";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { FAQ } from "./components/faq/faq";
import type { Feature } from "./components/features/features";
import { BackgroundMaze } from "./components/hero/background-maze";
import { Hero } from "./components/hero/hero";
import { Pricing, type PricingTier } from "./components/pricing/pricing";
import { SocialProof } from "./components/social-proof/social-proof";
import { type Testimonial, Testimonials } from "./components/testimonials/testimonials";
import { ToolsComparison } from "./components/tools-comparison/tools-comparison";

const LazyIntegrations = dynamic(
  () => import("./components/integrations").then((mod) => mod.Integrations),
  {
    ssr: true,
    loading: () => <div className="h-[400px] w-full rounded-xl bg-accent/20 animate-pulse" />,
  },
);

const LazyAnimatedStats = dynamic(
  () => import("./components/stats").then((mod) => mod.AnimatedStats),
  {
    ssr: true,
  },
);

// Metadata for the page - this improves SEO
export const metadata = {
  title: "BilliqAI - AI Studio for Content Creators | Replace 5+ Tools with One Platform",
  description:
    "The only AI platform you need. Create professional images, videos, voice content & intelligent agents in one studio. 25,000+ creators save $300+ monthly. Start free today.",
  keywords:
    "AI content creation platform, AI image generator, AI video maker, voice synthesis, AI agents, content creation tools, AI studio, replace midjourney runway elevenlabs, unified AI platform",
  openGraph: {
    title: "BilliqAI - AI Studio for Content Creators",
    description:
      "Replace 5+ AI subscriptions with one powerful platform. Create images, videos, voice & agents. Join 25,000+ creators saving $300+ monthly.",
    type: "website",
    url: "https://billiqai.com",
    images: [
      {
        url: "https://billiqai.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BilliqAI - AI Studio for Content Creators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BilliqAI - AI Studio for Content Creators",
    description:
      "Replace 5+ AI tools with one platform. Create images, videos, voice & agents. Save $300+ monthly.",
    images: ["https://billiqai.com/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://billiqai.com",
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

const _features: Feature[] = [
  {
    title: "Professional Image Studio",
    description:
      "Replace Midjourney, DALL-E, and Stable Diffusion subscriptions. Generate high-quality images, logos, and graphics with advanced AI models. Batch process hundreds of images while maintaining perfect brand consistency.",
    iconName: "BarChart3",
  },
  {
    title: "Video Creation Suite",
    description:
      "Skip expensive video tools like Runway and Synthesia. Create engaging marketing videos, product demos, and social content with AI avatars, automatic subtitles, and professional editing tools.",
    iconName: "Clock",
  },
  {
    title: "Voice & Audio Studio",
    description:
      "Ditch ElevenLabs and Murf subscriptions. Clone voices, generate natural speech in 50+ languages, and create podcasts, audiobooks, or voiceovers with emotion control and perfect pronunciation.",
    iconName: "Globe",
  },
  {
    title: "Smart Agent Builder",
    description:
      "Build custom AI assistants without coding. Automate customer support, content creation, and business workflows. Connect to your existing tools and databases for intelligent automation.",
    iconName: "LayoutTemplate",
  },
  {
    title: "Enterprise Security",
    description:
      "Bank-level security with SOC 2 compliance, SSO integration, and audit logging. Your data stays private with end-to-end encryption and GDPR/HIPAA compliance built-in.",
    iconName: "Shield",
  },
  {
    title: "One Platform, Everything Connected",
    description:
      "Stop switching between tools. Create a video with AI-generated images, add cloned voice narration, and deploy smart agents - all from one dashboard. Save 3+ hours daily.",
    iconName: "CreditCard",
  },
];

const pricingTiers: PricingTier[] = [
  {
    name: "Creator",
    description: "Perfect for individual creators and freelancers",
    price: {
      monthly: 29,
      yearly: 290,
    },
    features: [
      "1,000 AI generations/month",
      "All 4 studios: Image, Video, Voice, Agents",
      "HD quality (1080p videos, high-res images)",
      "Basic voice cloning (3 voices)",
      "Commercial usage rights",
      "Email support",
    ],
    cta: {
      text: "Start Free Trial",
      href: "/auth/sign-up?plan=creator",
    },
  },
  {
    name: "Professional",
    description: "For businesses and growing teams",
    price: {
      monthly: 79,
      yearly: 790,
    },
    features: [
      "5,000 AI generations/month",
      "4K video & advanced editing tools",
      "Unlimited voice cloning",
      "Advanced AI agents & workflows",
      "Team collaboration (10 users)",
      "Priority support & training",
      "Full API access & webhooks",
    ],
    cta: {
      text: "Start Free Trial",
      href: "/auth/sign-up?plan=professional",
    },
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations with custom needs",
    price: {
      monthly: 299,
      yearly: 2990,
    },
    features: [
      "Unlimited AI generations",
      "Custom model fine-tuning",
      "White-label & on-premise deployment",
      "Advanced security & compliance (SOC 2)",
      "Unlimited users & workspaces",
      "24/7 dedicated success manager",
      "Custom integrations & SLA",
    ],
    cta: {
      text: "Contact Sales",
      href: "/contact-sales",
    },
  },
];

const testimonials: Testimonial[] = [
  {
    content:
      "We were paying $420/month for Midjourney Pro, Runway, ElevenLabs, and ChatGPT Plus. BilliqAI replaced all of them for $75/month and actually works better together. Our content production increased 4x.",
    author: {
      name: "Sarah Chen",
      title: "Creative Director at Pixel Studios",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop",
    },
  },
  {
    content:
      "As a solo creator, I couldn't afford multiple AI subscriptions. BilliqAI gives me everything I need - images for thumbnails, voice for podcasts, and videos for social media. It's like having a full creative team.",
    author: {
      name: "Marcus Rodriguez",
      title: "Content Creator & Podcaster",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop",
    },
  },
  {
    content:
      "The AI agents handle 80% of our customer inquiries now. We built a support bot in 30 minutes that knows our entire product catalog. Our response time went from hours to seconds.",
    author: {
      name: "Jennifer Park",
      title: "Head of Customer Success at TechFlow",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop",
    },
  },
];

// Analytics stats data
const stats = [
  { id: "creators", label: "Active Creators", value: "25,000+" },
  { id: "savings", label: "Average Monthly Savings", value: "$327" },
  { id: "content", label: "Content Pieces Created", value: "1.2M+" },
  { id: "efficiency", label: "Time Saved Daily", value: "3.2hrs" },
];

// FAQ data for SEO
const faqs = [
  {
    question: "Can I really replace Midjourney, Runway, and ElevenLabs with BilliqAI?",
    answer:
      "Yes! BilliqAI integrates the same AI models (DALL-E, Stable Diffusion, advanced video AI, and voice synthesis) that power those individual tools. You get the same quality but with better integration, consistent branding, and significant cost savings - all in one platform.",
  },
  {
    question: "How much money will I actually save?",
    answer:
      "Most creators save $300-400 monthly. For example: Midjourney Pro ($60) + Runway Pro ($95) + ElevenLabs Pro ($99) + ChatGPT Plus ($20) = $274/month. Our Professional plan at $79/month includes all of this plus AI agents and team features.",
  },
  {
    question: "Is the quality as good as the individual tools?",
    answer:
      "Yes, because we use the same underlying AI models. The difference is that everything works together seamlessly. You can create an image, turn it into a video, add AI voice narration, and deploy it through an AI agent - all without switching platforms or losing quality.",
  },
  {
    question: "What's included in the free trial?",
    answer:
      "You get 14 days free with 500 generation credits to test everything: create images, videos, voice content, and AI agents. No credit card required. You can see exactly how much you'll save before committing to a paid plan.",
  },
  {
    question: "How long does it take to create content?",
    answer:
      "Images generate in 5-15 seconds, videos in 30-90 seconds, and voice content in under 10 seconds. Because everything is integrated, you can create a complete marketing campaign (image + video + voiceover) in under 5 minutes instead of hours.",
  },
  {
    question: "Can I use this for commercial projects?",
    answer:
      "Absolutely! All plans include full commercial usage rights. Create content for clients, sell products with AI-generated assets, or use it for your business marketing. No additional licensing fees or restrictions.",
  },
  {
    question: "What if I'm already paying for other AI tools?",
    answer:
      "You can cancel your other subscriptions after trying BilliqAI. Most users do this within the first week when they realize they're getting better results with less hassle. We even have migration guides to help you transition smoothly.",
  },
  {
    question: "Do you have team features?",
    answer:
      "Yes! Professional and Enterprise plans include team workspaces, shared brand assets, collaboration tools, and usage analytics. Your whole team can work together while maintaining consistent branding across all AI-generated content.",
  },
  {
    question: "Is my data secure?",
    answer:
      "We're SOC 2 compliant with bank-level security. Your content and data are encrypted, never used to train AI models, and you maintain full ownership. Enterprise plans include additional security features like SSO and audit logs.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "All plans include email support and access to our knowledge base. Professional plans get priority support with faster response times. Enterprise customers get a dedicated success manager and 24/7 phone support.",
  },
];

export default function LandingPage() {
  // Schema markup for better SEO
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BilliqAI",
    url: "https://billiqai.com",
    logo: "https://billiqai.com/logo.png",
    description:
      "All-in-One AI Generation Studio for creating images, videos, voice content, and custom AI agents",
    foundingDate: "2024",
    sameAs: ["https://twitter.com/billiqai", "https://linkedin.com/company/billiqai"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-555-0123",
      contactType: "customer service",
      availableLanguage: "English",
    },
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "BilliqAI All-in-One AI Generation Studio",
    description:
      "Comprehensive AI platform combining image generation, video creation, voice synthesis, and custom AI agents",
    brand: {
      "@type": "Brand",
      name: "BilliqAI",
    },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "25",
      highPrice: "300",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "1250",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <div className="relative overflow-hidden">
        {/* Background Maze Pattern for entire page */}
        <div className="fixed inset-0 z-0 opacity-5 pointer-events-none">
          <BackgroundMaze />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Hero
              title="AI Studio for Modern Content Creators"
              subtitle="Stop juggling 5+ AI subscriptions. Create professional images, videos, voice content, and intelligent agents from one powerful platform. Join 25,000+ creators saving $300+ monthly while producing content 3x faster."
              primaryCta={{
                text: "Start Free - No Credit Card",
                href: "/auth/sign-up",
              }}
              secondaryCta={{
                text: "Watch 2-Min Demo",
                href: "/demo",
                loomUrl: "https://www.loom.com/share/0281766fa2d04bb788eaf19e65135184",
              }}
            />
          </div>

          {/* Analytics Stats Section */}
          <section className="w-full py-24 bg-gradient-to-b from-background to-accent/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <Suspense fallback={<div className="h-24 animate-pulse bg-accent/20 rounded-lg" />}>
                <LazyAnimatedStats stats={stats} />
              </Suspense>
            </div>
          </section>

          {/* Social Proof Section */}
          <div className="w-full">
            <SocialProof />
          </div>

          {/* Tools Comparison Section */}
          <div className="w-full">
            <ToolsComparison />
          </div>

          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Pricing
              title="Save $300+ Monthly vs Separate Tools"
              subtitle="Why pay $400+ for Midjourney Pro + Runway + ElevenLabs + ChatGPT Plus? Get everything for less than the cost of two separate subscriptions."
              tiers={pricingTiers}
            />
          </div>

          <div className="w-full">
            <Testimonials
              title="Join 25,000+ Creators Who Made the Switch"
              subtitle="Real stories from creators and businesses who replaced multiple AI subscriptions with BilliqAI and never looked back."
              testimonials={testimonials}
            />
          </div>

          {/* Integrations Section */}
          <section className="w-full py-24 bg-gradient-to-b from-background to-accent/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <Sparkles className="inline-block">
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                    Seamless{" "}
                    <span className="bg-gradient-to-r from-primary via-accent to-chart-1 bg-clip-text text-transparent">
                      integrations
                    </span>
                  </h2>
                </Sparkles>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  BilliqAI connects with all your favorite tools and platforms, making your AI
                  content creation workflow smoother and more efficient than ever
                </p>
              </div>
              <Suspense>
                <LazyIntegrations />
              </Suspense>
            </div>
          </section>

          {/* FAQ Section for SEO */}
          <div className="w-full">
            <FAQ
              title="Common Questions About Making the Switch"
              subtitle="Real answers from creators who replaced multiple AI subscriptions with BilliqAI"
              faqs={faqs}
            />
          </div>
        </div>
      </div>
    </>
  );
}
