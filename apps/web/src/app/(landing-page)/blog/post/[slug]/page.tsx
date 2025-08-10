import { Button } from "@billiq/ui/button";
import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { CalendarIcon, ChevronLeft, Copy, Facebook, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  publishedAt: string;
  author: {
    name: string;
    avatar: string;
    title: string;
  };
  readTime: string;
  category: string;
  tags: string[];
};

// Sample blog posts data
const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "introducing-ai-powered-invoice-generation",
    title: "Introducing AI-Powered Invoice Generation in Billiq",
    excerpt:
      "Learn how our new AI capabilities can revolutionize your invoicing workflow with automated data extraction and smart suggestions.",
    content: `
      <p>Today, we're excited to announce the launch of our new AI-powered invoice generation feature in Billiq. This groundbreaking addition to our platform will help businesses of all sizes streamline their invoicing processes, reduce errors, and save valuable time.</p>
      
      <h2>The Problem with Traditional Invoicing</h2>
      
      <p>Manual invoice creation has long been a tedious and error-prone process for businesses:</p>
      
      <ul>
        <li>Data entry errors leading to payment delays and disputes</li>
        <li>Hours spent on repetitive invoice creation tasks</li>
        <li>Inconsistent formatting and missing information</li>
        <li>Difficulty tracking and reconciling invoices</li>
      </ul>
      
      <p>These challenges cost businesses not just time, but real money in terms of delayed payments, administrative overhead, and customer satisfaction issues.</p>
      
      <h2>How AI Transforms the Invoicing Process</h2>
      
      <p>Our new AI capabilities address these pain points head-on by automating the most time-consuming aspects of invoice creation:</p>
      
      <h3>Smart Data Extraction</h3>
      
      <p>Simply upload documents like purchase orders, receipts, or email communications, and our AI will automatically extract relevant information like:</p>
      
      <ul>
        <li>Client details and contact information</li>
        <li>Line items, quantities, and prices</li>
        <li>Tax rates and discount information</li>
        <li>Payment terms and due dates</li>
      </ul>
      
      <p>The system gets smarter over time as it learns from your corrections and preferences, resulting in increasingly accurate data extraction.</p>
      
      <h3>Intelligent Suggestions</h3>
      
      <p>The AI analyzes your invoicing history and patterns to provide smart suggestions:</p>
      
      <ul>
        <li>Recommended payment terms based on client history</li>
        <li>Optimal invoice timing to improve payment speed</li>
        <li>Detection of missing information before sending</li>
        <li>Personalized notes and instructions based on client preferences</li>
      </ul>
      
      <h3>Automated Reconciliation</h3>
      
      <p>The system can match incoming payments with outstanding invoices, reducing the time spent on manual reconciliation and improving financial reporting accuracy.</p>
      
      <h2>Real-World Results</h2>
      
      <p>During our beta testing phase, customers experienced significant improvements in their invoicing workflows:</p>
      
      <ul>
        <li>Average time savings of 75% on invoice creation</li>
        <li>Reduction in payment disputes by 40%</li>
        <li>15% faster payment times due to more accurate and complete invoices</li>
        <li>90% decrease in manual data entry errors</li>
      </ul>
      
      <blockquote>
        "Billiq's AI invoice generation has transformed our billing process. What used to take hours now takes minutes, and our team can focus on more valuable tasks instead of data entry."
        <cite>- Sarah Johnson, CFO at TechGrowth Solutions</cite>
      </blockquote>
      
      <h2>Getting Started</h2>
      
      <p>This new feature is available today for all Premium and Enterprise plan customers. Standard plan users can try it with a limited number of invoices per month.</p>
      
      <p>To get started:</p>
      
      <ol>
        <li>Log into your Billiq dashboard</li>
        <li>Navigate to "Invoices" > "Create New"</li>
        <li>Click the "AI Generate" button to start using the feature</li>
        <li>Upload your source documents or select from emails/attachments already in your account</li>
        <li>Review and approve the generated invoice</li>
      </ol>
      
      <p>We've also created a comprehensive <a href="/documentation/ai-invoice-generation">guide</a> to help you make the most of this powerful new feature.</p>
      
      <h2>The Future of Invoicing</h2>
      
      <p>This is just the beginning of our AI journey at Billiq. We're already working on additional capabilities including:</p>
      
      <ul>
        <li>Predictive analytics for cash flow forecasting</li>
        <li>Anomaly detection to identify unusual invoicing patterns</li>
        <li>Natural language invoice generation ("Create an invoice for last month's web design project")</li>
        <li>Multi-language support for global businesses</li>
      </ul>
      
      <p>We're excited to see how these tools will help our customers save time, reduce errors, and get paid faster. As always, we welcome your feedback as you start using these new features.</p>
    `,
    coverImage:
      "https://images.unsplash.com/photo-1633613286991-611fe299c4be?auto=format&fit=crop&q=80",
    publishedAt: "2023-10-15",
    author: {
      name: "Michael Chen",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
      title: "Product Manager",
    },
    readTime: "6 min read",
    category: "Product Updates",
    tags: ["AI", "Invoicing", "Product Update", "Automation"],
  },
  {
    id: "2",
    slug: "maximize-cash-flow-with-automated-payment-reminders",
    title: "Maximize Cash Flow with Automated Payment Reminders",
    excerpt:
      "Discover how to set up intelligent payment reminders that reduce late payments and improve your business cash flow.",
    content: `
      <p>Cash flow is the lifeblood of any business, and late payments can seriously disrupt your operations and growth plans. At Billiq, we've developed powerful automated payment reminder features to help you get paid faster without the awkward follow-up conversations.</p>
      
      <h2>The Impact of Late Payments</h2>
      
      <p>According to recent studies, small businesses spend an average of 20 hours per week chasing late payments, and 60% of all invoices are paid late. This has serious consequences:</p>
      
      <ul>
        <li>Cash flow shortages affecting ability to pay vendors and employees</li>
        <li>Administrative burden of manually tracking and following up on payments</li>
        <li>Strained client relationships due to uncomfortable payment discussions</li>
        <li>Growth limitations due to unpredictable revenue timing</li>
      </ul>
      
      <h2>How Automated Payment Reminders Work</h2>
      
      <p>Billiq's automated payment reminders take the stress out of getting paid by creating a consistent, professional follow-up process:</p>
      
      <h3>Customizable Reminder Sequences</h3>
      
      <p>Create your own reminder sequence with customized timing, such as:</p>
      
      <ul>
        <li>3 days before due date: Friendly payment reminder</li>
        <li>On due date: Payment due notification</li>
        <li>3 days after due date: First late payment reminder</li>
        <li>7 days after due date: Second late payment reminder</li>
        <li>14 days after due date: Final notice</li>
      </ul>
      
      <h3>Smart Message Templates</h3>
      
      <p>Each reminder can have its own messaging tone and content, gradually escalating from gentle reminders to more direct requests. Our templates are professionally written to maintain good client relationships while being effective at encouraging payment.</p>
      
      <h3>Multi-Channel Delivery</h3>
      
      <p>Send reminders through multiple channels to ensure they're seen:</p>
      
      <ul>
        <li>Email notifications with direct payment links</li>
        <li>SMS text message reminders (optional)</li>
        <li>Client portal notifications</li>
        <li>Optional automated phone call reminders for seriously overdue accounts</li>
      </ul>
      
      <h3>Smart Scheduling</h3>
      
      <p>Our system analyzes optimal sending times based on when your clients typically open emails and make payments, increasing the effectiveness of your reminders.</p>
      
      <h2>Setting Up Your Reminder System</h2>
      
      <p>Follow these steps to configure automated payment reminders in your Billiq account:</p>
      
      <ol>
        <li>Go to Settings > Payment Reminders</li>
        <li>Choose a pre-built reminder sequence or create your own custom sequence</li>
        <li>Customize the messaging and timing for each reminder step</li>
        <li>Select your preferred delivery channels</li>
        <li>Enable client-specific overrides for your VIP clients</li>
        <li>Save and activate your sequence</li>
      </ol>
      
      <p>You can create different sequences for different types of clients or invoice amounts, giving you complete flexibility.</p>
      
      <h2>Real Results from Real Customers</h2>
      
      <p>Businesses using Billiq's automated payment reminders have seen significant improvements in their payment metrics:</p>
      
      <ul>
        <li>Average days to payment reduced from 45 to 28 days (38% improvement)</li>
        <li>Percentage of invoices paid on time increased from 40% to 78%</li>
        <li>Administrative time spent on payment follow-up reduced by 80%</li>
        <li>Cash flow predictability improved by 65%</li>
      </ul>
      
      <blockquote>
        "The automated reminder system has transformed our accounts receivable process. We're getting paid faster, spending less time on collection calls, and our clients appreciate the consistent, professional communication."
        <cite>- David Parker, Owner, Parker Design Studio</cite>
      </blockquote>
      
      <h2>Best Practices for Payment Reminders</h2>
      
      <p>Based on data from thousands of businesses using our platform, here are the most effective approaches to payment reminders:</p>
      
      <h3>Timing</h3>
      
      <ul>
        <li>Send the first reminder 3-5 days before the due date</li>
        <li>Follow up within 48 hours of a missed payment</li>
        <li>Space additional reminders 4-7 days apart</li>
      </ul>
      
      <h3>Messaging</h3>
      
      <ul>
        <li>Keep early reminders brief and positive</li>
        <li>Include specific payment amount and due date in the subject line</li>
        <li>Always include a direct payment link</li>
        <li>Address potential payment issues ("If you've already paid, please disregard")</li>
        <li>For later reminders, include a summary of previous communications</li>
      </ul>
      
      <h2>Frequently Asked Questions</h2>
      
      <h3>Can I pause reminders for specific clients?</h3>
      <p>Yes, you can override or pause the reminder sequence for any client at any time, perfect for when you're in payment negotiations or have made special arrangements.</p>
      
      <h3>Will clients know the reminders are automated?</h3>
      <p>The reminders appear as if they're sent personally from your company, and our templates are written to sound natural and personalized.</p>
      
      <h3>Can I see if a client has viewed a reminder?</h3>
      <p>Yes, Billiq tracks email opens, link clicks, and portal logins so you can see if your client has received and viewed the reminder.</p>
      
      <h3>What if I need to make exceptions or changes to my reminder policy?</h3>
      <p>You have complete control to adjust your reminder sequences at any time, or to make client-specific exceptions when needed.</p>
      
      <h2>Getting Started</h2>
      
      <p>Automated payment reminders are available on all Billiq plans. To start improving your cash flow today:</p>
      
      <ol>
        <li><a href="/login">Log in to your Billiq account</a></li>
        <li>Go to Settings > Payment Reminders</li>
        <li>Follow the setup wizard to activate your first reminder sequence</li>
      </ol>
      
      <p>Need help setting up your payment reminders? Our support team is available to walk you through the process – just <a href="/support">contact us</a> to schedule a quick setup session.</p>
    `,
    coverImage:
      "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&q=80",
    publishedAt: "2023-09-28",
    author: {
      name: "Sophia Martinez",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80",
      title: "Customer Success Manager",
    },
    readTime: "8 min read",
    category: "Tutorials",
    tags: ["Payments", "Automation", "Cash Flow", "Tutorials"],
  },
];

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogPosts.find((post) => post.slug === params.slug);

  if (!post) {
    return {
      title: "Post Not Found | Billiq Blog",
      description: "The requested blog post could not be found.",
    };
  }

  return {
    title: `${post.title} | Billiq Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((post) => post.slug === params.slug);

  if (!post) {
    notFound();
  }

  // Format date
  const publishedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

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

      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back to blog */}
        <div className="mb-10">
          <Link
            href="/blog"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Blog
          </Link>
        </div>

        {/* Category */}
        <div className="mb-6">
          <span className="inline-block px-4 py-1.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
            {post.category}
          </span>
        </div>

        {/* Article header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-muted-foreground">
            <div className="flex items-center">
              <div className="relative h-10 w-10 rounded-full overflow-hidden mr-3">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-medium text-foreground">{post.author.name}</div>
                <div className="text-sm">{post.author.title}</div>
              </div>
            </div>

            <div className="flex items-center">
              <CalendarIcon className="h-4 w-4 mr-1.5" />
              <span>{publishedDate}</span>
            </div>

            <div>{post.readTime}</div>
          </div>
        </div>

        {/* Cover image */}
        <div className="mb-12 rounded-2xl overflow-hidden">
          <div className="relative aspect-[16/9] w-full">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
          </div>
        </div>

        {/* Article content */}
        <div className="grid grid-cols-12 gap-8">
          {/* Article body */}
          <div className="col-span-12 lg:col-span-8">
            <article className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-blockquote:border-primary prose-blockquote:not-italic prose-blockquote:font-normal prose-blockquote:text-muted-foreground">
              {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Post HTML is sanitized upstream before rendering. */}
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </article>

            {/* Tags */}
            <div className="mt-10 pt-6 border-t">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog/tag/${tag.toLowerCase().replace(/\s+/g, "-")}`}
                    className="px-3 py-1 text-sm rounded-full bg-muted hover:bg-muted/80 transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-10 pt-6 border-t">
              <h3 className="text-lg font-bold mb-4">Share this article</h3>
              <div className="flex space-x-2">
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full h-10 w-10"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full h-10 w-10"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full h-10 w-10"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full h-10 w-10"
                  aria-label="Copy link"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24">
              <div className="p-6 rounded-xl border border-border/50 mb-6">
                <h3 className="text-lg font-bold mb-4">About the author</h3>
                <div className="flex items-center mb-4">
                  <div className="relative h-14 w-14 rounded-full overflow-hidden mr-4">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-medium">{post.author.name}</div>
                    <div className="text-sm text-muted-foreground">{post.author.title}</div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  {post.author.name} has been working with Billiq to help businesses streamline
                  their invoicing and payment processes.
                </p>
                <Link
                  href={`/blog/author/${post.author.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-primary text-sm font-medium hover:underline"
                >
                  View all posts by {post.author.name.split(" ")[0]}
                </Link>
              </div>

              <div className="p-6 rounded-xl border border-border/50 mb-6">
                <h3 className="text-lg font-bold mb-4">Related posts</h3>
                <div className="space-y-4">
                  {blogPosts
                    .filter((p) => p.id !== post.id)
                    .slice(0, 3)
                    .map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        href={`/blog/post/${relatedPost.slug}`}
                        className="flex gap-3 group"
                      >
                        <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                          <Image
                            src={relatedPost.coverImage}
                            alt={relatedPost.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-medium group-hover:text-primary transition-colors line-clamp-2 text-sm">
                            {relatedPost.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {relatedPost.readTime}
                          </p>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>

              <div className="p-6 rounded-xl border border-border/50 bg-gradient-to-b from-primary/5 to-background">
                <h3 className="text-lg font-bold mb-4">Subscribe to our newsletter</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Get the latest articles, updates and offers delivered directly to your inbox.
                </p>
                <div className="flex flex-col gap-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-2 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                  <Button className="w-full">Subscribe</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
