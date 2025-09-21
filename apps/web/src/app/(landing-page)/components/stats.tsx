"use client";

import { motion, useInView } from "framer-motion";
import { Clock, DollarSign, Sparkles, TrendingUp, Users } from "lucide-react";
import type React from "react";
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

// Icon mapping for different stat types
const statIcons = {
  creators: Users,
  savings: DollarSign,
  content: TrendingUp,
  efficiency: Clock,
};

export function AnimatedStats({ stats }: AnimatedStatsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <div className="relative py-12">
      {/* Enhanced background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-2xl"
          animate={{
            scale: [0.8, 1.1, 0.8],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 4,
          }}
        />
      </div>

      <motion.div
        ref={containerRef}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-full text-sm font-medium text-primary border border-primary/20 mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Trusted by Creators Worldwide
          </div>
          <h2 className="text-2xl font-bold text-center mb-2">
            Join the Content Creation Revolution
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See why thousands of creators and businesses have made the switch to our all-in-one AI
            platform
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <AnimatedStat
              key={stat.id}
              stat={stat}
              isVisible={isInView}
              delay={index * 0.15}
              icon={statIcons[stat.id as keyof typeof statIcons]}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

interface AnimatedStatProps {
  stat: Stat;
  isVisible: boolean;
  delay: number;
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  icon?: React.ComponentType<any>;
}

function AnimatedStat({ stat, isVisible, delay, icon: Icon }: AnimatedStatProps) {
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
    const duration = 2500; // 2.5s animation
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
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        delay,
        type: "spring",
        stiffness: 200,
        damping: 20,
      }}
      whileHover={{
        y: -5,
        scale: 1.05,
        transition: { duration: 0.2 },
      }}
      className="group relative"
    >
      {/* Background card with enhanced styling */}
      <div className="relative p-8 rounded-2xl bg-gradient-to-br from-card/80 to-card/60 border border-border/40 backdrop-blur-md shadow-lg hover:shadow-xl transition-all duration-300 hover:border-primary/30 w-fit">
        {/* Icon section */}
        <div className="flex items-center justify-center mb-6">
          <motion.div
            className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-blue-500/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-blue-500/20 transition-all duration-300"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: delay * 0.5,
              }}
            />
            {Icon && (
              <Icon className="w-7 h-7 text-primary relative z-10 group-hover:scale-110 transition-transform duration-200" />
            )}
          </motion.div>
        </div>

        {/* Value section */}
        <div className="flex justify-center mb-4">
          <motion.div
            className="relative inline-block group"
            initial={{ scale: 0.5 }}
            animate={isVisible ? { scale: 1 } : {}}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
              delay: delay + 0.2,
            }}
          >
            <motion.span
              className="text-4xl lg:text-5xl font-bold 
                 bg-gradient-to-r from-foreground to-foreground/70 
                 bg-clip-text text-transparent 
                 bg-[length:200%_200%] bg-[position:0%_50%]"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <span className="">{animatedValue}</span>
            </motion.span>

            {/* Subtle glow effect */}
            <motion.div
              className="absolute -inset-4 rounded-lg 
                 bg-gradient-to-r from-primary/20 to-blue-500/20 
                 blur-xl opacity-0 group-hover:opacity-100 
                 transition-opacity duration-500 z-[-1]"
              animate={{
                scale: [0.8, 1.1, 0.8],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>

        {/* Label section */}
        <motion.p
          className="text-sm font-medium text-muted-foreground text-center group-hover:text-foreground/80 transition-colors duration-200"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.4, duration: 0.4 }}
        >
          {stat.label}
        </motion.p>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/5 to-transparent rounded-tr-2xl" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-bl-2xl" />
      </div>
    </motion.div>
  );
}
