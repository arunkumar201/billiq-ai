'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@billiq/ui/card';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Clock,
  CreditCard,
  Globe,
  LayoutTemplate,
  type LucideIcon,
  type LucideProps,
  Shield,
} from 'lucide-react';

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
    <section className="bg-gradient-to-b from-background via-background to-background/50 py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-2"
          >
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">{title}</h2>
            <p className="mx-auto max-w-[42rem] text-muted-foreground sm:text-xl">{subtitle}</p>
          </motion.div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 mt-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.1 * (index % 3), duration: 0.5 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-3">
                      <IconComponent name={feature.iconName} className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mt-2">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
