import { Sparkles } from "@billiq/ui/components/ui/colorful-theme";
import { ArrowLeft, Home, Search } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found - BilliqAI",
  description:
    "The page you're looking for doesn't exist. Explore our AI generation studio features or return to the homepage.",
  robots: "noindex, nofollow",
};

export default function NotFound() {
  const popularPages = [
    { name: "Features", href: "/features", description: "Explore our AI generation capabilities" },
    { name: "Pricing", href: "/pricing", description: "View our affordable plans" },
    { name: "Blog", href: "/blog", description: "Latest AI and content creation insights" },
    { name: "Documentation", href: "/documentation", description: "Learn how to use BilliqAI" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Animation */}
        <div className="mb-8">
          <Sparkles className="inline-block">
            <div className="text-8xl font-bold text-primary/20 mb-4">404</div>
          </Sparkles>
        </div>

        {/* Error Message */}
        <h1 className="text-4xl font-bold tracking-tight mb-4">Oops! Page Not Found</h1>

        <p className="text-xl text-muted-foreground mb-8">
          The page you're looking for seems to have vanished into the digital void. But don't worry
          – our AI generation studio is still here to help you create amazing content!
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 transition-colors"
          >
            <Home className="h-5 w-5" />
            Back to Homepage
          </Link>

          <Link
            href="/features"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border text-base font-medium rounded-md bg-background hover:bg-accent transition-colors"
          >
            <Search className="h-5 w-5" />
            Explore Features
          </Link>
        </div>

        {/* Popular Pages */}
        <div className="text-left">
          <h2 className="text-2xl font-semibold mb-6 text-center">Popular Pages</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {popularPages.map((page) => (
              <Link
                key={page.name}
                href={page.href}
                className="block p-4 border border-border rounded-lg hover:bg-accent transition-colors group"
              >
                <div className="flex items-start gap-3">
                  <ArrowLeft className="h-5 w-5 text-primary mt-0.5 group-hover:translate-x-1 transition-transform" />
                  <div>
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {page.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{page.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-12 p-6 bg-accent/10 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
          <p className="text-muted-foreground mb-4">
            If you believe this is an error or you're looking for something specific, our support
            team is here to help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Contact Support →
          </Link>
        </div>
      </div>
    </div>
  );
}
