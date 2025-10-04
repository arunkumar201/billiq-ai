import { Badge } from "@billiq/ui/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@billiq/ui/components/ui/card";
import { CalendarDays, Clock, User } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog Posts | Billiq AI",
  description: "Read the latest articles and insights from the Billiq AI team",
};

export default function BlogPostsPage() {
  // Mock blog posts
  const posts = [
    {
      id: 1,
      title: "Getting Started with AI Image Generation",
      excerpt:
        "Learn how to create stunning images using artificial intelligence with our comprehensive guide.",
      author: "Billiq AI Team",
      date: "2024-01-15",
      readTime: "5 min read",
      category: "Tutorial",
      slug: "getting-started-with-ai-image-generation",
    },
    {
      id: 2,
      title: "The Future of AI in Creative Industries",
      excerpt:
        "Exploring how artificial intelligence is revolutionizing creative workflows and empowering artists.",
      author: "Sarah Johnson",
      date: "2024-01-12",
      readTime: "8 min read",
      category: "Industry",
      slug: "future-of-ai-in-creative-industries",
    },
    {
      id: 3,
      title: "Best Practices for Prompt Engineering",
      excerpt:
        "Master the art of writing effective prompts to get the best results from AI models.",
      author: "Mike Chen",
      date: "2024-01-10",
      readTime: "6 min read",
      category: "Guide",
      slug: "best-practices-prompt-engineering",
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Blog Posts</h1>
          <p className="text-xl text-muted-foreground">
            The latest articles, tutorials, and insights from our team
          </p>
        </div>

        <div className="space-y-8">
          {posts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <CardTitle className="text-2xl">
                      <Link
                        href={`/blog/post/${post.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {post.title}
                      </Link>
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-lg leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <CalendarDays className="h-4 w-4" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            More posts coming soon! Subscribe to our newsletter to stay updated.
          </p>
        </div>
      </div>
    </div>
  );
}
