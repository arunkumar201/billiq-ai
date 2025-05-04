import { Button } from "@billiq/ui/button";
import { DotPattern } from "@billiq/ui/components/ui/colorful-theme";
import { Input } from "@billiq/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@billiq/ui/tabs";
import { ArrowRight, Calendar, ChevronRight, Clock, Search } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | Billiq",
  description:
    "Insights, tips, and updates from the Billiq team on invoicing, payments, and business finance.",
  openGraph: {
    title: "Billiq Blog | Insights & Updates",
    description:
      "Stay up-to-date with the latest trends in invoicing, payments, and financial management for businesses of all sizes.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "Billiq Blog",
      },
    ],
  },
};

export default function BlogPage() {
  // Blog categories
  const categories = [
    { name: "All", slug: "all" },
    { name: "Product Updates", slug: "product-updates" },
    { name: "Tutorials", slug: "tutorials" },
    { name: "Case Studies", slug: "case-studies" },
    { name: "Industry Insights", slug: "industry-insights" },
    { name: "Company News", slug: "company-news" },
  ];

  // Featured post
  const featuredPost = {
    id: "introducing-ai-invoicing",
    title: "Introducing AI-Powered Invoice Generation: The Future of Billing",
    excerpt:
      "Learn how our new AI features can save you hours each month by automatically generating accurate invoices based on your work logs and project data.",
    category: "Product Updates",
    date: "May 1, 2025",
    author: {
      name: "Sarah Johnson",
      role: "Chief Product Officer",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    },
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&q=80",
    slug: "/blog/introducing-ai-invoicing",
  };

  // Recent posts
  const recentPosts = [
    {
      id: "optimize-cash-flow",
      title: "5 Strategies to Optimize Cash Flow for Small Businesses",
      excerpt:
        "Effective cash flow management is crucial for business success. Learn practical strategies that can help improve your cash flow situation.",
      category: "Industry Insights",
      date: "April 28, 2025",
      author: {
        name: "Michael Chen",
        role: "Financial Consultant",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
      },
      readTime: "8 min read",
      image:
        "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&q=80",
      slug: "/blog/optimize-cash-flow",
    },
    {
      id: "automation-workflows",
      title: "Setting Up Automated Payment Reminders: A Step-by-Step Guide",
      excerpt:
        "Reduce late payments by up to 35% by implementing automated reminder sequences. Follow our guide to set up effective reminder workflows.",
      category: "Tutorials",
      date: "April 22, 2025",
      author: {
        name: "Alex Rivera",
        role: "Customer Success Manager",
        avatar:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150",
      },
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80",
      slug: "/blog/automation-workflows",
    },
    {
      id: "client-portal-benefits",
      title: "How Client Portals Improve Customer Experience and Speed Up Payments",
      excerpt:
        "Discover how implementing a dedicated client portal can transform your customer relationships and accelerate your payment cycles.",
      category: "Case Studies",
      date: "April 15, 2025",
      author: {
        name: "Emily Foster",
        role: "Head of Marketing",
        avatar:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150",
      },
      readTime: "7 min read",
      image:
        "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80",
      slug: "/blog/client-portal-benefits",
    },
    {
      id: "q1-updates",
      title: "Q1 2025 Product Updates: New Features and Improvements",
      excerpt:
        "Explore all the new features, improvements, and bug fixes we've released in the first quarter of 2025 to make Billiq even better for you.",
      category: "Product Updates",
      date: "April 10, 2025",
      author: {
        name: "David Park",
        role: "Product Manager",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
      },
      readTime: "4 min read",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80",
      slug: "/blog/q1-updates",
    },
    {
      id: "invoicing-best-practices",
      title: "Invoicing Best Practices for Professional Services Firms",
      excerpt:
        "Learn the key strategies that leading professional services firms use to optimize their invoicing processes and improve client relationships.",
      category: "Industry Insights",
      date: "April 5, 2025",
      author: {
        name: "Natalie Wong",
        role: "Business Consultant",
        avatar:
          "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=150&h=150",
      },
      readTime: "9 min read",
      image:
        "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&q=80",
      slug: "/blog/invoicing-best-practices",
    },
    {
      id: "integration-quickbooks",
      title: "How to Integrate Billiq with QuickBooks Online in 10 Minutes",
      excerpt:
        "Follow our step-by-step tutorial to connect your Billiq account with QuickBooks Online for seamless financial data synchronization.",
      category: "Tutorials",
      date: "March 28, 2025",
      author: {
        name: "James Wilson",
        role: "Integration Specialist",
        avatar:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150",
      },
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80",
      slug: "/blog/integration-quickbooks",
    },
  ];

  // Popular tags
  const popularTags = [
    "Invoicing",
    "Payments",
    "Cash Flow",
    "Automation",
    "Client Management",
    "Accounting",
    "Integration",
    "Reports",
    "Financial Management",
    "AI",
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
              <span className="relative">Blog</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-500 dark:from-primary dark:via-purple-400 dark:to-blue-400 mb-6">
            Insights & Updates
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10">
            Stay informed with the latest trends, tips, and updates in invoicing, payments, and
            financial management for your business.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative mb-12">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-6 rounded-xl bg-background border border-border focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-colors text-lg"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-16">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground mb-8 gap-2">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.slug}
                  value={category.slug}
                  className="rounded-sm px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:dark:border-primary shadow-sm min-w-fit dark:border-1"
                >
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="all" className="mt-0">
              {/* Featured Post */}
              <div className="mb-16">
                <Link href={featuredPost.slug} className="block group">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative h-60 md:h-80 overflow-hidden rounded-2xl">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                      <div className="absolute top-4 left-4 z-20">
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                          {featuredPost.category}
                        </span>
                      </div>
                      <Image
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        width={800}
                        height={500}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2 text-muted-foreground text-sm">
                          <Calendar className="h-4 w-4" />
                          <span>{featuredPost.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm">
                          <Clock className="h-4 w-4" />
                          <span>{featuredPost.readTime}</span>
                        </div>
                      </div>
                      <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                        {featuredPost.title}
                      </h2>
                      <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden">
                          <Image
                            src={featuredPost.author.avatar}
                            alt={featuredPost.author.name}
                            width={40}
                            height={40}
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-medium">{featuredPost.author.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {featuredPost.author.role}
                          </div>
                        </div>
                      </div>
                      <div className="inline-flex items-center text-primary font-medium group-hover:underline">
                        Read article <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Recent Posts Grid */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-8">Recent Articles</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {recentPosts.map((post) => (
                    <Link key={post.id} href={post.slug} className="group">
                      <div className="h-full flex flex-col border border-border/50 rounded-xl overflow-hidden hover:border-border hover:shadow-md transition-all bg-card">
                        <div className="relative h-48 overflow-hidden">
                          <div className="absolute top-3 left-3 z-10">
                            <span className="inline-block px-2.5 py-0.5 text-xs font-medium bg-primary/90 text-primary-foreground rounded-full">
                              {post.category}
                            </span>
                          </div>
                          <Image
                            src={post.image}
                            alt={post.title}
                            width={400}
                            height={240}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex-1 p-6">
                          <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              <span>{post.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              <span>{post.readTime}</span>
                            </div>
                          </div>
                          <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                          <div className="mt-auto pt-4 flex items-center gap-3">
                            <div className="relative w-8 h-8 rounded-full overflow-hidden">
                              <Image
                                src={post.author.avatar}
                                alt={post.author.name}
                                width={32}
                                height={32}
                                className="object-cover"
                              />
                            </div>
                            <div className="text-sm">{post.author.name}</div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Load More Button */}
              <div className="text-center">
                <Link
                  href="/blog/archive"
                  className="inline-flex h-10 items-center justify-center rounded-full border border-border px-6 text-sm font-medium shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  View more articles
                </Link>
              </div>
            </TabsContent>

            {/* Other tab contents - these would be implemented with similar structure but filtered by category */}
            {categories.slice(1).map((category) => (
              <TabsContent key={category.slug} value={category.slug} className="mt-0">
                <div className="py-10 text-center">
                  <p className="text-muted-foreground">
                    {category.name} articles would be displayed here
                  </p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Sidebar and Tags */}
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Popular Topics</h2>
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              <div className="p-6 border border-border/50 rounded-xl bg-card">
                <h3 className="text-lg font-bold mb-3">Financial Management</h3>
                <p className="text-muted-foreground mb-4">
                  Expert advice on managing your business finances effectively.
                </p>
                <Link
                  href="/blog/category/financial-management"
                  className="text-primary hover:underline inline-flex items-center text-sm"
                >
                  View articles <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              <div className="p-6 border border-border/50 rounded-xl bg-card">
                <h3 className="text-lg font-bold mb-3">Automation Strategies</h3>
                <p className="text-muted-foreground mb-4">
                  Learn how to automate your invoicing and payment processes.
                </p>
                <Link
                  href="/blog/category/automation"
                  className="text-primary hover:underline inline-flex items-center text-sm"
                >
                  View articles <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              <div className="p-6 border border-border/50 rounded-xl bg-card">
                <h3 className="text-lg font-bold mb-3">Client Relationship Management</h3>
                <p className="text-muted-foreground mb-4">
                  Tips for building better client relationships through billing practices.
                </p>
                <Link
                  href="/blog/category/client-management"
                  className="text-primary hover:underline inline-flex items-center text-sm"
                >
                  View articles <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              <div className="p-6 border border-border/50 rounded-xl bg-card">
                <h3 className="text-lg font-bold mb-3">Product Tutorials</h3>
                <p className="text-muted-foreground mb-4">
                  Step-by-step guides to get the most out of Billiq features.
                </p>
                <Link
                  href="/blog/category/tutorials"
                  className="text-primary hover:underline inline-flex items-center text-sm"
                >
                  View articles <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>

          <div>
            <div className="sticky top-24">
              <h3 className="text-lg font-bold mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {popularTags.map((tag, index) => (
                  <Link
                    // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                    key={tag + index}
                    href={`/blog/tag/${tag.toLowerCase().replace(/ /g, "-")}`}
                    className="px-3 py-1 text-sm bg-muted rounded-full hover:bg-primary/10 transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              <h3 className="text-lg font-bold mb-4">Newsletter</h3>
              <div className="p-6 border border-border/50 rounded-xl bg-card">
                <p className="text-muted-foreground mb-4">
                  Subscribe to our newsletter to get the latest articles and updates delivered to
                  your inbox.
                </p>
                <div className="space-y-3">
                  <Input type="email" placeholder="Your email address" className="w-full" />
                  <Button className="w-full inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
