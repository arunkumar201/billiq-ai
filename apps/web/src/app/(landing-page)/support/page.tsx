import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { Input } from "@billiq/ui/input";
import {
  ArrowRight,
  Book,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  HeadphonesIcon,
  HelpCircle,
  LifeBuoy,
  Mail,
  MessageSquareText,
  Phone,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support | Billiq",
  description:
    "Get help with your Billiq account. Access customer support, documentation, tutorials, and FAQs.",
  openGraph: {
    title: "Billiq Support | Customer Help Center",
    description:
      "Get prompt assistance from our dedicated support team. Find answers to common questions or contact us directly.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Billiq Support",
      },
    ],
  },
};

export default function SupportPage() {
  // Support channels
  const supportChannels = [
    {
      title: "Help Center",
      description: "Browse our knowledge base for answers to common questions",
      icon: <LifeBuoy className="h-6 w-6" />,
      link: "/support/help-center",
      color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    },
    {
      title: "Email Support",
      description: "Send us an email and we'll get back to you within 24 hours",
      icon: <Mail className="h-6 w-6" />,
      link: "mailto:support@billiq.ai",
      color: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
    },
    {
      title: "Live Chat",
      description: "Chat with our support team in real-time during business hours",
      icon: <MessageSquareText className="h-6 w-6" />,
      link: "/support/chat",
      color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    },
    {
      title: "Phone Support",
      description: "Call us directly for urgent issues and priority support",
      icon: <Phone className="h-6 w-6" />,
      link: "tel:+18005551234",
      color: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
    },
  ];

  // Self-help resources
  const selfHelpResources = [
    {
      title: "Documentation",
      description: "Comprehensive guides for all Billiq features",
      icon: <Book className="h-5 w-5" />,
      link: "/documentation",
    },
    {
      title: "Video Tutorials",
      description: "Step-by-step video guides for common tasks",
      icon: <HeadphonesIcon className="h-5 w-5" />,
      link: "/support/tutorials",
    },
    {
      title: "API Reference",
      description: "Technical documentation for developers",
      icon: <FileText className="h-5 w-5" />,
      link: "/api-reference",
    },
    {
      title: "Community Forum",
      description: "Connect with other Billiq users",
      icon: <Users className="h-5 w-5" />,
      link: "/support/community",
    },
  ];

  // FAQs
  const faqs = [
    {
      question: "How do I create my first invoice?",
      answer:
        "To create your first invoice, log into your Billiq account, navigate to the 'Invoices' section, and click on the 'Create New Invoice' button. Follow the guided process to add client details, line items, and payment terms before finalizing and sending.",
    },
    {
      question: "How can I set up recurring billing?",
      answer:
        "Setting up recurring billing is simple. Go to the 'Recurring' section in your dashboard, click 'Create Recurring Profile', select a client, define the billing schedule (weekly, monthly, etc.), add line items, and save. Billiq will automatically generate and send invoices based on your schedule.",
    },
    {
      question: "What payment methods are supported?",
      answer:
        "Billiq supports various payment methods including credit/debit cards (Visa, Mastercard, American Express), ACH bank transfers, PayPal, and bank wires. You can configure which payment methods to accept in your account settings under 'Payment Options'.",
    },
    {
      question: "How do I connect my accounting software?",
      answer:
        "To connect your accounting software, go to 'Settings' > 'Integrations', and select your accounting platform from the list (QuickBooks, Xero, etc.). Follow the authorization steps to establish the connection. Once connected, you can configure sync settings for invoices, payments, and clients.",
    },
    {
      question: "Can I customize invoice templates?",
      answer:
        "Yes, Billiq offers extensive invoice customization. Navigate to 'Settings' > 'Invoice Templates' to access the template editor. You can upload your logo, change colors, adjust layouts, and add custom fields. You can create multiple templates for different types of services or clients.",
    },
    {
      question: "How do I add team members to my account?",
      answer:
        "To add team members, go to 'Settings' > 'Team Members' and click 'Invite Team Member'. Enter their email address, select their role (Admin, Manager, Accountant, etc.), and customize their permissions if needed. They'll receive an email invitation to join your Billiq account.",
    },
  ];

  // Status update data
  const statusUpdates = [
    {
      title: "All Systems Operational",
      description: "All Billiq services are functioning normally",
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
      time: "Updated 5 minutes ago",
      link: "/status",
    },
    {
      title: "New Features Released",
      description: "Check out our latest platform improvements",
      icon: <Sparkles className="h-5 w-5 text-primary" />,
      time: "May 1, 2025",
      link: "/blog/may-2025-updates",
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
              <span className="relative">Need Help?</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            We're Here to Help
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10">
            Get the support you need to make the most of Billiq. Our team is ready to assist you
            every step of the way.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative mb-12">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input
              type="text"
              placeholder="Search for help articles..."
              className="w-full pl-10 pr-4 py-6 rounded-xl bg-background border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-colors text-lg"
            />
          </div>
        </div>

        {/* Support Channels */}
        <div className="max-w-6xl mx-auto mb-20">
          <h2 className="text-2xl font-bold text-center mb-10">How Can We Help You?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportChannels.map((channel) => (
              <Link
                key={channel.title}
                href={channel.link}
                className="block p-6 rounded-xl border border-border/50 hover:border-border hover:shadow-md transition-all bg-card"
              >
                <div className={`inline-flex p-3 rounded-lg ${channel.color} mb-4`}>
                  {channel.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{channel.title}</h3>
                <p className="text-muted-foreground mb-4">{channel.description}</p>
                <div className="text-primary text-sm font-medium flex items-center">
                  Get support <ArrowRight className="ml-1 h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Status Updates */}
        <div className="max-w-6xl mx-auto mb-10">
          <div className="flex flex-col md:flex-row gap-6 items-center p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium">Status Updates:</span>
            </div>
            <div className="flex-1 flex flex-col sm:flex-row gap-6">
              {statusUpdates.map((update, _index) => (
                <Link
                  key={update.link}
                  href={update.link}
                  className="flex items-center gap-3 hover:underline"
                >
                  {update.icon}
                  <div>
                    <div className="text-sm font-medium">{update.title}</div>
                    <div className="text-xs text-muted-foreground">{update.time}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Self-Help Resources */}
        <div className="max-w-6xl mx-auto mb-20">
          <h2 className="text-2xl font-bold text-center mb-6">Self-Help Resources</h2>
          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-10">
            Find answers quickly with our comprehensive resources designed to help you master
            Billiq.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {selfHelpResources.map((resource, _index) => (
              <Link
                key={resource.link}
                href={resource.link}
                className="flex flex-col items-center text-center p-6 rounded-xl border border-border/50 hover:border-border hover:shadow-md transition-all bg-card"
              >
                <div className="p-3 rounded-full bg-primary/10 text-primary mb-4">
                  {resource.icon}
                </div>
                <h3 className="text-lg font-medium mb-2">{resource.title}</h3>
                <p className="text-sm text-muted-foreground">{resource.description}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-2xl font-bold text-center mb-6">Frequently Asked Questions</h2>
          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-10">
            Quick answers to the most common questions about using Billiq.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, _index) => (
              <div
                key={faq.question}
                className="border border-border/50 rounded-xl overflow-hidden"
              >
                <details className="group">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <div className="flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-lg font-medium">{faq.question}</span>
                    </div>
                    <div className="shrink-0 transition-transform group-open:rotate-180">
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </summary>
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                </details>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/support/faq"
              className="inline-flex h-10 items-center justify-center rounded-full border border-border px-6 text-sm font-medium shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              View all FAQs
            </Link>
          </div>
        </div>

        {/* Still Need Help */}
        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl opacity-70" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16 text-center md:text-left">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-4">Still Need Help?</h2>
                <p className="text-muted-foreground mb-0">
                  Our support team is ready to assist you with any questions about Billiq.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
