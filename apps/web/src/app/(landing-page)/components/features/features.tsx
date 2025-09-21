"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@billiq/ui/card";
import { Sparkles } from "@billiq/ui/components/ui/colorful-theme";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  Clock,
  CreditCard,
  Globe,
  LayoutTemplate,
  type LucideIcon,
  type LucideProps,
  Shield,
} from "lucide-react";

export interface Feature {
  title: string;
  description: string;
  iconName: string;
}

interface FeaturesProps {
  title: string;
  subtitle: string;
  features: Feature[];
}

// Map string icon names to actual Lucide icon components
const iconComponents: Record<string, LucideIcon> = {
  BarChart3,
  Clock,
  CreditCard,
  Globe,
  LayoutTemplate,
  Shield,
};

// Icon component that renders the appropriate icon based on name
const IconComponent = ({ name, ...props }: { name: string } & LucideProps) => {
  const Icon = iconComponents[name] || BarChart3; // Fallback to BarChart3 if icon not found
  return <Icon {...props} />;
};

export function Features({ title, subtitle, features }: FeaturesProps) {
  return (
    <section className="relative bg-gradient-to-b from-background via-background/90 to-accent/5 py-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 -right-20 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-green-500/5 to-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 3,
          }}
        />
      </div>

      <div className="container px-4 md:px-6 relative">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-full text-sm font-medium text-primary border border-primary/20">
              <Sparkles className="w-4 h-4 mr-2">One Platform, All Tools</Sparkles>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                {title}
              </span>
            </h2>
            <p className="mx-auto max-w-[42rem] text-muted-foreground sm:text-xl leading-relaxed">
              {subtitle}
            </p>
          </motion.div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 mt-16 max-w-7xl">
            {features.map((feature, index) => {
              const isHighlighted = index === 1; // Highlight the second card
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: 0.1 * (index % 3),
                    duration: 0.6,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="relative group"
                >
                  <Card
                    className={`h-full relative overflow-hidden border-2 transition-all duration-300 hover:shadow-xl ${
                      isHighlighted
                        ? "border-primary/30 shadow-lg bg-gradient-to-br from-primary/5 to-blue-500/5"
                        : "border-border/50 hover:border-primary/30 bg-card/50 backdrop-blur-sm"
                    }`}
                  >
                    {/* Gradient overlay for highlighted card */}
                    {isHighlighted && (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/10 pointer-events-none" />
                    )}

                    {/* Popular badge */}
                    {isHighlighted && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-blue-500 text-primary-foreground text-xs font-medium rounded-full shadow-lg">
                        Most Popular
                      </div>
                    )}

                    <CardHeader className="relative">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl mb-4 transition-all duration-300 group-hover:scale-110 ${
                          isHighlighted
                            ? "bg-gradient-to-br from-primary to-blue-500 shadow-lg"
                            : "bg-gradient-to-br from-primary/10 to-blue-500/10 group-hover:from-primary/20 group-hover:to-blue-500/20"
                        }`}
                      >
                        <IconComponent
                          name={feature.iconName}
                          className={`h-6 w-6 transition-colors ${
                            isHighlighted ? "text-primary-foreground" : "text-primary"
                          }`}
                        />
                      </div>
                      <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative">
                      <CardDescription className="text-base leading-relaxed mb-4">
                        {feature.description}
                      </CardDescription>

                      {/* Call-to-action */}
                      <div className="flex items-center text-sm font-medium text-primary group-hover:text-primary/80 transition-colors">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        <span>Available in all plans</span>
                        <ArrowRight className="h-4 w-4 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </div>
                    </CardContent>

                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
