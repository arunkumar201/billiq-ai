'use client';

import { Button } from '@billiq/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface CtaProps {
  title: string;
  subtitle: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
}

export function Cta({ title, subtitle, primaryCta, secondaryCta }: CtaProps) {
  return (
    <section className="border-t">
      <div className="container py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-primary/80 via-primary to-primary-foreground/20 px-6 py-20 shadow-xl"
        >
          {/* Background Pattern */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-[800px] w-[800px] rotate-12 transform rounded-full border-2 border-white/10" />
            <div className="absolute h-[600px] w-[600px] rotate-45 transform rounded-full border-2 border-white/20" />
          </div>

          <div className="relative flex flex-col items-center gap-8 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl font-bold tracking-tighter text-primary-foreground sm:text-4xl md:text-5xl"
            >
              {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mx-auto max-w-[42rem] leading-normal text-primary-foreground/80 sm:text-lg sm:leading-8"
            >
              {subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Button
                size="lg"
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                asChild
              >
                <Link href={primaryCta.href}>
                  {primaryCta.text}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              {secondaryCta && (
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/20 dark:text-primary-foreground 
									text-primary
									hover:bg-primary-foreground/10"
                  asChild
                >
                  <Link href={secondaryCta.href}>{secondaryCta.text}</Link>
                </Button>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
