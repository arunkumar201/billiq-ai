import { Sparkles } from '@billiq/ui/components/ui/colorful-theme';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { Cta } from './components/cta/cta';
import { type Feature, Features } from './components/features/features';
import { BackgroundMaze } from './components/hero/background-maze';
import { Hero } from './components/hero/hero';
import { Pricing, type PricingTier } from './components/pricing/pricing';
import { type Testimonial, Testimonials } from './components/testimonials/testimonials';

const LazyIntegrations = dynamic(
  () => import('./components/integrations').then((mod) => mod.Integrations),
  {
    ssr: true,
    loading: () => <div className="h-[400px] w-full rounded-xl bg-accent/20 animate-pulse" />,
  },
);

const LazyAnimatedStats = dynamic(
  () => import('./components/stats').then((mod) => mod.AnimatedStats),
  {
    ssr: true,
  },
);

// Metadata for the page - this improves SEO
export const metadata = {
  title: 'BilliqAI - Intelligent Document Chat & Custom Chatbot Platform',
  description:
    'Create powerful AI chatbots for your documents and build custom chatbot implementations with our scalable, multi-model platform.',
};

const features: Feature[] = [
  {
    title: 'Interactive Document Chat',
    description:
      'Turn your documents into intelligent chatbots. Upload PDFs and let users interact with your content through natural language conversations.',
    iconName: 'BarChart3',
  },
  {
    title: 'Multi-Model AI Support',
    description:
      'Choose from various LLM providers based on your needs. Start with OpenAI and easily switch or extend to other models as required.',
    iconName: 'Clock',
  },
  {
    title: 'Vector Database Integration',
    description:
      'Advanced document understanding with Pinecone vector database integration for semantic search and retrieval across your entire content library.',
    iconName: 'Globe',
  },
  {
    title: 'Custom Chatbot Framework',
    description:
      'Build specialized chatbots with custom logic using our MCP server framework and flexible architecture tailored to your specific use case.',
    iconName: 'LayoutTemplate',
  },
  {
    title: 'Enterprise-Grade Security',
    description:
      'Bank-level security with end-to-end encryption, rigorous authentication, and comprehensive compliance with global data protection standards.',
    iconName: 'Shield',
  },
  {
    title: 'Flexible Deployment',
    description:
      'Deploy on AWS with containerized infrastructure using Docker and Kubernetes for scalable, resilient chatbot services that grow with your needs.',
    iconName: 'CreditCard',
  },
];

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    description: 'Perfect for small projects and individual users',
    price: {
      monthly: 29,
      yearly: 290,
    },
    features: [
      'Up to 100 document pages',
      'Basic chatbot templates',
      'Email support',
      'OpenAI integration',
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
      'Up to 1,000 document pages',
      'Custom chatbot templates',
      'Priority support',
      'Multiple LLM options',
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
      'Unlimited document pages',
      'Custom integration support',
      '24/7 dedicated support',
      'Advanced analytics',
      'Unlimited users',
      'MCP server framework',
      'Custom deployment options',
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
      'BilliqAI has transformed how we handle our documentation. The AI chatbot makes it incredibly easy for our customers to find the information they need without navigating through endless pages.',
    author: {
      name: 'Sarah Johnson',
      title: 'CTO at TechCorp',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop',
    },
  },
  {
    content:
      'The multi-model support is a game-changer for our organization. We started with OpenAI but can easily experiment with different models to find the perfect balance of capabilities and cost.',
    author: {
      name: 'Michael Chen',
      title: 'CEO at GlobalTrade',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop',
    },
  },
  {
    content:
      "The MCP server framework allowed us to build a completely custom chatbot solution for our Minecraft community. The flexibility and scalability of BilliqAI's platform are unmatched.",
    author: {
      name: 'Emily Brown',
      title: 'Community Manager',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop',
    },
  },
];

// Analytics stats data
const stats = [
  { id: 'documents', label: 'Documents Processed', value: '500,000+' },
  { id: 'queries', label: 'AI Queries Answered', value: '25M+' },
  { id: 'developers', label: 'Active Developers', value: '15,000+' },
  { id: 'accuracy', label: 'Response Accuracy', value: '96.5%' },
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Maze Pattern for entire page */}
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none">
        <BackgroundMaze />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Hero
            title="AI-Powered Document Chat Platform"
            subtitle="Transform your documents into intelligent chatbots. Create powerful AI conversations with your content and build custom chatbot solutions for any use case."
            primaryCta={{
              text: 'Start Free Trial',
              href: '/auth/sign-up',
            }}
            secondaryCta={{
              text: 'View Demo',
              href: '/demo',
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

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Features
            title="Everything you need for intelligent chatbots"
            subtitle="Powerful AI features to help you create engaging, interactive experiences with your documents and build custom chatbot solutions."
            features={features}
          />
        </div>

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Pricing
            title="Simple, transparent pricing"
            subtitle="Choose the plan that best fits your project needs. All plans include our core AI features and chatbot capabilities."
            tiers={pricingTiers}
          />
        </div>

        <div className="w-full">
          <Testimonials
            title="Trusted by businesses and developers"
            subtitle="See what our users have to say about their experience with BilliqAI."
            testimonials={testimonials}
          />
        </div>

        {/* Integrations Section */}
        <section className="w-full py-24 bg-gradient-to-b from-background to-accent/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Sparkles className="inline-block">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                  Seamless{' '}
                  <span className="bg-gradient-to-r from-primary via-accent to-chart-1 bg-clip-text text-transparent">
                    integrations
                  </span>
                </h2>
              </Sparkles>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                BilliqAI connects with all your favorite tools and platforms, making your AI chatbot
                development smoother than ever
              </p>
            </div>
            <Suspense>
              <LazyIntegrations />
            </Suspense>
          </div>
        </section>

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Cta
            title="Ready to build intelligent chatbots?"
            subtitle="Join thousands of developers using BilliqAI to create engaging document chatbots and custom AI solutions."
            primaryCta={{
              text: 'Get Started',
              href: '/auth/sign-up',
            }}
            secondaryCta={{
              text: 'Contact Sales',
              href: '/contact-sales',
            }}
          />
        </div>
      </div>
    </div>
  );
}
