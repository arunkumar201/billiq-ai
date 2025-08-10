"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

// Dot Pattern component inspired by Magic UI
function DotPattern({
  width = 16,
  height = 16,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1,
  className = "",
  glow = false,
  id = "dot-pattern",
}: {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  cx?: number;
  cy?: number;
  cr?: number;
  className?: string;
  glow?: boolean;
  id?: string;
}) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <svg
        width="100%"
        height="100%"
        className="absolute inset-0"
        style={{
          filter: glow ? "drop-shadow(0 0 0.75rem rgba(99, 102, 241, 0.4))" : "none",
        }}
        aria-hidden="true"
      >
        <title>Background Dot Pattern</title>
        <pattern id={id} x={x} y={y} width={width} height={height} patternUnits="userSpaceOnUse">
          <circle cx={cx} cy={cy} r={cr} className="fill-muted-foreground/25" />
        </pattern>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

export function BackgroundMaze() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particleIds = Array.from({ length: 30 }, (_, i) => `particle-${i}`);
  const lineIds = Array.from({ length: 8 }, (_, i) => `line-${i}`);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas to be fullscreen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-5" />

      {/* Main Dot Pattern */}
      <DotPattern width={20} height={20} cr={0.7} className="opacity-70" id="dot-pattern-main" />

      {/* Secondary smaller Dot Pattern with offset */}
      <DotPattern
        width={40}
        height={40}
        x={10}
        y={10}
        cr={0.5}
        className="opacity-50"
        id="dot-pattern-secondary"
      />

      {/* Glowing dots in specific areas */}
      <DotPattern
        width={80}
        height={80}
        x={5}
        y={5}
        cr={1.2}
        glow={true}
        className="opacity-30"
        id="dot-pattern-glow"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent to-background/90" />

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-blue-500/10 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[30vw] h-[30vw] rounded-full bg-indigo-500/10 blur-[100px]" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particleIds.map((id, i) => (
          <motion.div
            key={id}
            className={`absolute rounded-full ${
              i % 5 === 0
                ? "w-2 h-2 bg-blue-400/20"
                : i % 3 === 0
                  ? "w-1.5 h-1.5 bg-indigo-400/30"
                  : "w-1 h-1 bg-primary/20"
            }`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, Math.random() * 0.5 + 0.3, 0],
              scale: [0, Math.random() * 0.7 + 0.3, 0],
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Floating subtle lines */}
      <div className="absolute inset-0 overflow-hidden">
        {lineIds.map((id, i) => (
          <motion.div
            key={id}
            className={`absolute h-px ${
              i % 2 === 0 ? "w-20 bg-gradient-to-r" : "w-16 bg-gradient-to-l"
            } from-transparent via-primary/20 to-transparent`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              rotate: `${Math.random() * 360}deg`,
            }}
            animate={{
              opacity: [0, 0.7, 0],
              scale: [0.5, 1, 0.5],
              rotate: [`${Math.random() * 360}deg`, `${Math.random() * 360 + 180}deg`],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </>
  );
}
