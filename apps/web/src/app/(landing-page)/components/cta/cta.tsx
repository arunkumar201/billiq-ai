'use client';

import { Button } from '@billiq/ui/button';
import { AuroraBackground, DotPattern, Sparkles } from '@billiq/ui/components/ui/colorful-theme';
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
    <section className="border-t border-border/30">
      <div className="container py-24">
        <div className="relative rounded-3xl shadow-xl overflow-hidden">
          {/* Dot pattern for more texture */}
          <DotPattern
            dotColor="var(--accent)"
            dotSize={1.5}
            spacing={40}
            dotOpacity={0.3}
            className="absolute inset-0 z-0"
          />

          <AuroraBackground className="rounded-3xl" backgroundClassName="opacity-70">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl px-6 py-20"
            >
              {/* Background Pattern */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-[800px] w-[800px] rotate-12 transform rounded-full border-2 border-white/10" />
                <div className="absolute h-[600px] w-[600px] rotate-45 transform rounded-full border-2 border-white/20" />
              </div>

              {/* Animated circles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`circle-${i}`}
                  className="absolute rounded-full bg-gradient-to-r from-primary/10 via-accent/5 to-chart-4/10"
                  style={{
                    width: `${150 + i * 50}px`,
                    height: `${150 + i * 50}px`,
                    top: `${15 + i * 15}%`,
                    left: `${65 - i * 20}%`,
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, delay: i * 0.2 }}
                  animate={{
                    y: [0, 10, 0],
                    x: [0, 5, 0],
                    transition: {
                      duration: 6 + i * 2,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: 'reverse',
                    },
                  }}
                />
              ))}

              <div className="relative flex flex-col items-center gap-8 text-center">
                <Sparkles
                  particleCount={20}
                  colors={[
                    'var(--primary)',
                    'var(--accent)',
                    'var(--secondary)',
                    'var(--chart-1)',
                    'var(--chart-4)',
                  ]}
                  className="w-auto"
                >
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl md:text-5xl bg-clip-text bg-gradient-to-r from-foreground via-primary to-accent"
                  >
                    {title}
                  </motion.h2>
                </Sparkles>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mx-auto max-w-[42rem] leading-normal text-foreground/90 sm:text-lg sm:leading-8"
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
                    className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
                    asChild
                  >
                    <Link href={primaryCta.href}>
                      <span className="relative z-10 flex items-center">
                        {primaryCta.text}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      <span className="absolute inset-0 z-0 bg-gradient-to-r from-primary via-accent to-chart-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </Link>
                  </Button>
                  {secondaryCta && (
                    <Button
                      size="lg"
                      variant="outline"
                      className="group relative overflow-hidden border-primary/20 text-foreground hover:border-primary/40 backdrop-blur-sm bg-background/30"
                      asChild
                    >
                      <Link href={secondaryCta.href}>
                        <span className="relative z-10">{secondaryCta.text}</span>
                        <span className="absolute inset-0 z-0 bg-gradient-to-tl from-accent/20 via-transparent to-primary/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </Link>
                    </Button>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </AuroraBackground>
        </div>
      </div>
    </section>
  );
}
