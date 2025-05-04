"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Type definition for stats items
interface Stat {
  id: string;
  label: string;
  value: string;
}

interface AnimatedStatsProps {
  stats: Stat[];
}

export function AnimatedStats({ stats }: AnimatedStatsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 5,
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <AnimatedStat key={stat.id} stat={stat} isVisible={isInView} delay={index * 0.1} />
        ))}
      </div>
    </motion.div>
  );
}

interface AnimatedStatProps {
  stat: Stat;
  isVisible: boolean;
  delay: number;
}

function AnimatedStat({ stat, isVisible, delay }: AnimatedStatProps) {
  const [animatedValue, setAnimatedValue] = useState("0");

  useEffect(() => {
    if (!isVisible) return;

    const end = Number.parseInt(stat.value.replace(/\D/g, ""));

    // Nothing to animate if value is not a number or too large to animate smoothly
    if (Number.isNaN(end) || end > 100000) {
      setAnimatedValue(stat.value);
      return;
    }

    // Animate from 0 to the value with a smooth effect
    const duration = 2000; // 2s animation
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    const easeOutQuad = (t: number) => t * (2 - t);

    let frame = 0;
    const counter = setInterval(() => {
      frame++;
      const progress = easeOutQuad(frame / totalFrames);
      const currentCount = Math.round(end * progress);

      // Format the value with the same suffix as the original
      const suffix = stat.value.replace(/[0-9]/g, "").replace(/,/g, "");
      setAnimatedValue(`${currentCount.toLocaleString()}${suffix}`);

      if (frame === totalFrames) {
        clearInterval(counter);
      }
    }, frameDuration);

    return () => clearInterval(counter);
  }, [isVisible, stat.value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center justify-center p-6 rounded-xl bg-accent/5 border border-border/30 backdrop-blur-sm"
    >
      <div className="relative mb-2">
        <motion.div
          className="absolute -inset-4 rounded-full bg-primary/5 blur-lg"
          animate={{
            scale: [0.9, 1.1, 0.9],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
        <motion.span
          className="relative text-3xl font-bold text-primary bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500"
          initial={{ scale: 0.5 }}
          animate={isVisible ? { scale: 1 } : {}}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: delay + 0.1,
          }}
        >
          {animatedValue}
        </motion.span>
      </div>
      <p className="text-sm text-muted-foreground text-center">{stat.label}</p>
    </motion.div>
  );
}
