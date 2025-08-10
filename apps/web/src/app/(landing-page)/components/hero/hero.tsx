"use client";

import { Button } from "@billiq/ui/button";
import { DotPattern, Sparkles } from "@billiq/ui/components/ui/colorful-theme";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { HeroAnimation } from "./hero-animation";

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
  const benefits = [
    { id: "no-cc", text: "No credit card required" },
    { id: "trial", text: "14-day free trial" },
    { id: "cancel", text: "Cancel anytime" },
  ];

  // Animated text highlighting
  const titleWords = title.split(" ");
  const sparkleIds = ["sparkle-0", "sparkle-1", "sparkle-2", "sparkle-3", "sparkle-4"];

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Dot pattern background */}
      <DotPattern
        dotColor="var(--primary)"
        dotSize={1.2}
        spacing={35}
        dotOpacity={0.3}
        className="opacity-50"
      />

      {/* Animated highlight overlay for section */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-20 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto container px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-3xl">
            <Sparkles particleCount={8} className="inline-block">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
              >
                {titleWords.map((word, i) => (
                  <motion.span
                    key={word}
                    className={i === 0 || i === 3 ? "inline-block relative" : "inline-block"}
                  >
                    {i === 0 || i === 3 ? (
                      <span className="relative">
                        {word}{" "}
                        <motion.span
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{
                            delay: 0.5 + i * 0.1,
                            duration: 0.8,
                            ease: "easeInOut",
                          }}
                          className="absolute bottom-2 left-0 h-3 bg-primary/20 -z-10 rounded-sm"
                        />
                      </span>
                    ) : (
                      <span>{word} </span>
                    )}
                  </motion.span>
                ))}
              </motion.h1>
            </Sparkles>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3,
                ease: "easeOut",
              }}
              className="text-xl text-muted-foreground mb-8 leading-relaxed"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.4,
                ease: "easeOut",
              }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Button size="lg" asChild className="relative group overflow-hidden">
                <Link href={primaryCta.href}>
                  <span className="relative z-10">{primaryCta.text}</span>
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-chart-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </Link>
              </Button>
              {secondaryCta && (
                <Button variant="outline" size="lg" asChild className="relative overflow-hidden">
                  <Link href={secondaryCta.href}>
                    <span className="relative z-10">{secondaryCta.text}</span>
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-tl from-accent/20 via-transparent to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      initial={{ y: "100%" }}
                      whileHover={{ y: "0%" }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    />
                  </Link>
                </Button>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.6,
                ease: "easeOut",
              }}
              className="flex flex-wrap gap-6"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.7 + index * 0.1,
                  }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{benefit.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative z-10"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-3xl blur-lg opacity-50" />
              <div className="relative">
                <HeroAnimation />
              </div>
            </motion.div>

            {/* Sparkles */}
            {sparkleIds.map((id) => (
              <motion.div
                key={id}
                className="absolute w-1 h-1 rounded-full bg-primary/70"
                style={{
                  top: `${15 + Math.random() * 70}%`,
                  left: `${15 + Math.random() * 70}%`,
                  scale: Math.random() * 0.5 + 0.5,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 2,
                  repeatDelay: Math.random() * 3 + 2,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Gradient lines at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
