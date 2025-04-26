'use client';

import { Button } from '@billiq/ui/button';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

interface HeroProps {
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

export function Hero({ title, subtitle, primaryCta, secondaryCta }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const benefits = [
    { id: 'no-cc', text: 'No credit card required' },
    { id: 'trial', text: '14-day free trial' },
    { id: 'cancel', text: 'Cancel anytime' },
  ];

  // Sparkles animation variants
  const sparkleVariants = {
    initial: { scale: 0, rotate: 0 },
    animate: {
      scale: [0, 1, 0],
      rotate: [0, 90, 180],
      transition: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: 'loop' as const,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <section ref={ref} className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Animated Background */}
      <div className="absolute inset-0 w-full h-full">
        {/* Grid Pattern */}
        <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Gradient Orbs */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 2 }}
              className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 2, delay: 0.5 }}
              className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-teal-500/30 to-blue-500/30 rounded-full blur-3xl"
            />
          </div>
        </div>

        {/* Sparkles */}
        <div className="absolute inset-0 overflow-hidden">
          {[
            { id: 'top-left', position: { top: '20%', left: '20%' } },
            { id: 'center', position: { top: '50%', left: '50%' } },
            { id: 'bottom-right', position: { top: '80%', left: '80%' } },
          ].map((sparkle) => (
            <motion.div
              key={sparkle.id}
              variants={sparkleVariants}
              initial="initial"
              animate="animate"
              className="absolute"
              style={sparkle.position}
            >
              <Sparkles className="w-4 h-4 text-blue-500/50" />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container relative">
        <motion.div
          style={{ y, opacity }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-4xl space-y-8"
          >
            {/* Glowing Title */}
            <div className="relative">
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: 'reverse',
                  duration: 3,
                }}
                className="absolute -inset-2 rounded-lg bg-gradient-to-r from-blue-500 to-teal-500 opacity-20 blur-lg"
              />
              <h1 className="relative text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                {title.split(' ').map((word) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: title.split(' ').indexOf(word) * 0.1,
                      duration: 0.5,
                    }}
                    className={
                      title.split(' ').indexOf(word) === 1
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent'
                        : ''
                    }
                  >
                    {word}{' '}
                  </motion.span>
                ))}
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mx-auto max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                  <Button
                    size="lg"
                    className="relative bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500"
                    asChild
                  >
                    <Link href={primaryCta.href}>
                      {primaryCta.text}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>

                {secondaryCta && (
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="relative bg-background/50 hover:bg-accent border-blue-500/20 hover:border-blue-500/40"
                      asChild
                    >
                      <Link href={secondaryCta.href}>{secondaryCta.text}</Link>
                    </Button>
                  </motion.div>
                )}
              </div>

              {/* Benefits List */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground"
              >
                {benefits.map((benefit) => (
                  <motion.div
                    key={benefit.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 1 + benefits.indexOf(benefit) * 0.1,
                      duration: 0.5,
                    }}
                    className="flex items-center gap-2"
                  >
                    <div className="relative">
                      <div className="absolute -inset-1 bg-green-500/20 rounded-full blur-sm" />
                      <CheckCircle2 className="h-4 w-4 text-green-500 relative" />
                    </div>
                    <span>{benefit.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
