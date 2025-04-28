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
      <div className="container mx-auto py-24">
        {/* Constrain width to a reasonable size */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl shadow-xl overflow-hidden min-h-[400px]">
            {/* Aurora background directly in the main container */}
            <AuroraBackground
              className="absolute inset-0 rounded-3xl"
              backgroundClassName="opacity-80"
            >
              {/* Empty div to ensure proper rendering */}
              <div />
            </AuroraBackground>

            {/* Dot pattern for more texture */}
            <DotPattern
              dotColor="var(--accent)"
              dotSize={1.5}
              spacing={40}
              dotOpacity={0.3}
              className="absolute inset-0 z-0"
            />

            {/* Content container positioned on top of the background */}
            <div className="relative z-10 px-6 py-16 sm:py-20 flex flex-col justify-center min-h-[400px]">
              {/* Background Pattern */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-[400px] w-[400px] rotate-12 transform rounded-full border-2 border-white/10" />
                <div className="absolute h-[300px] w-[300px] rotate-45 transform rounded-full border-2 border-white/20" />
              </div>

              {/* Animated circles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`circle-${i}`}
                  className="absolute rounded-full bg-gradient-to-r from-primary/20 via-accent/10 to-chart-4/20"
                  style={{
                    width: `${80 + i * 30}px`,
                    height: `${80 + i * 30}px`,
                    top: `${20 + i * 15}%`,
                    left: `${70 - i * 20}%`,
                    zIndex: 1,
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

              {/* Content area with higher z-index */}
              <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8 text-center">
                <Sparkles
                  particleCount={15}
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
                    className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                  >
                    <span className="text-white dark:text-white">{title}</span>
                  </motion.h2>
                </Sparkles>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mx-auto max-w-xl leading-normal text-white/90 dark:text-white/90 sm:text-lg sm:leading-8"
                >
                  {subtitle}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4 mt-2"
                >
                  <Button
                    size="lg"
                    className="group relative overflow-hidden bg-white text-primary hover:bg-white/90 shadow-lg shadow-white/20 border-0"
                    asChild
                  >
                    <Link href={primaryCta.href}>
                      <span className="relative z-10 flex items-center">
                        {primaryCta.text}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      <span className="absolute inset-0 z-0 bg-gradient-to-r from-white/80 via-white to-white/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </Link>
                  </Button>

                  {secondaryCta && (
                    <Button
                      size="lg"
                      variant="outline"
                      className="group relative overflow-hidden border-white text-white hover:border-white backdrop-blur-sm bg-transparent"
                      asChild
                    >
                      <Link href={secondaryCta.href}>
                        <span className="relative z-10">{secondaryCta.text}</span>
                        <span className="absolute inset-0 z-0 bg-white/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </Link>
                    </Button>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
