"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";

export function HeroAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Floating animation for the 3D effect
  const floatingAnimation = {
    initial: { y: 0 },
    animate: { y: [0, -10, 0] },
  };

  return (
    <div
      ref={ref}
      className="relative h-full min-h-[400px] w-full rounded-2xl overflow-hidden border border-border/30 backdrop-blur-sm bg-gradient-to-br from-background/70 via-background/40 to-background/70"
      style={{
        // Apply subtle opacity change based on scroll progress
        opacity: `${Math.max(1 - scrollYProgress.get() * 0.5, 0.5)}`,
      }}
    >
      {/* Animated 3D Content */}
      <div className="absolute inset-0 w-full h-full p-8">
        {/* Dashboard Mockup */}
        <div className="relative z-10 bg-card rounded-xl shadow-xl border border-border/40 p-4 h-full">
          {/* Nav bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 mx-4 h-4 rounded-full bg-accent/50" />
            <div className="w-8 h-8 rounded-full bg-primary/20" />
          </div>

          {/* Content */}
          <div className="grid grid-cols-4 gap-4 h-[calc(100%-2.5rem)]">
            {/* Sidebar */}
            <div className="col-span-1 bg-accent/20 rounded-lg p-2 flex flex-col gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-8 bg-accent/30 rounded-md" />
              ))}
              <div className="mt-auto h-8 bg-primary/20 rounded-md" />
            </div>

            {/* Main content */}
            <div className="col-span-3 flex flex-col gap-4">
              {/* Header */}
              <div className="h-16 bg-accent/20 rounded-lg p-3">
                <div className="flex justify-between">
                  <div className="w-24 h-6 bg-accent/30 rounded-md" />
                  <div className="w-32 h-6 bg-primary/20 rounded-md" />
                </div>
              </div>

              {/* Charts section */}
              <div className="grid grid-cols-2 gap-4 flex-1">
                <motion.div
                  variants={floatingAnimation}
                  initial="initial"
                  animate="animate"
                  transition={{
                    duration: 6,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                    ease: [0.42, 0, 0.58, 1],
                  }}
                  className="bg-accent/20 rounded-lg p-3 flex flex-col"
                >
                  <div className="w-20 h-5 bg-accent/30 rounded-md mb-3" />
                  <div className="flex-1 bg-gradient-to-t from-primary/20 to-primary/5 rounded-md" />
                </motion.div>

                <motion.div
                  variants={floatingAnimation}
                  initial="initial"
                  animate="animate"
                  transition={{
                    duration: 6,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                    ease: [0.42, 0, 0.58, 1],
                    delay: 0.2,
                  }}
                  className="bg-accent/20 rounded-lg p-3 flex flex-col"
                >
                  <div className="w-20 h-5 bg-accent/30 rounded-md mb-3" />
                  <div className="flex-1 bg-gradient-to-t from-blue-500/20 to-blue-500/5 rounded-md" />
                </motion.div>
              </div>

              {/* Table section */}
              <motion.div
                variants={floatingAnimation}
                initial="initial"
                animate="animate"
                transition={{
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                  ease: [0.42, 0, 0.58, 1],
                  delay: 0.4,
                }}
                className="h-32 bg-accent/20 rounded-lg p-3 flex flex-col gap-2"
              >
                <div className="flex justify-between mb-1">
                  <div className="w-24 h-5 bg-accent/30 rounded-md" />
                  <div className="w-16 h-5 bg-primary/10 rounded-md" />
                </div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-6 bg-accent/30 rounded-md" />
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <motion.div
          animate={{
            y: [-5, 5, -5],
            x: [3, -3, 3],
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-6 right-4 w-16 h-16 rounded-lg bg-blue-500/20 blur-md -z-10"
        />
        <motion.div
          animate={{
            y: [5, -5, 5],
            x: [-3, 3, -3],
            rotate: [0, -2, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute bottom-6 left-4 w-20 h-20 rounded-full bg-primary/20 blur-md -z-10"
        />
      </div>
    </div>
  );
}
