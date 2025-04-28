'use client';

import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

interface SparkleType {
  id: string;
  createdAt: number;
  size: number;
  color: string;
  style: {
    top: string;
    left: string;
    zIndex: number;
    transform: string;
  };
}

interface SparklesProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  minSize?: number;
  maxSize?: number;
  particleCount?: number;
  particleLifespan?: number;
}

const COLORS = [
  'var(--primary)',
  'var(--secondary)',
  'var(--accent)',
  'var(--chart-1)',
  'var(--chart-2)',
];

function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function generateSparkle(colors: string[], minSize: number, maxSize: number): SparkleType {
  return {
    id: String(random(10000, 99999)),
    createdAt: Date.now(),
    color: colors[random(0, colors.length)] ?? 'var(--primary)',
    size: random(minSize, maxSize),
    style: {
      top: `${random(0, 100)}%`,
      left: `${random(0, 100)}%`,
      zIndex: random(1, 3),
      transform: `rotate(${random(0, 360)}deg)`,
    },
  };
}

const Sparkle = ({ size, color, style }: Omit<SparkleType, 'id' | 'createdAt'>) => {
  return (
    <svg
      className="absolute animate-sparkle-spin"
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      style={style}
      aria-hidden="true"
      role="presentation"
    >
      <title>Sparkle Effect</title>
      <path
        d="M80 0C80 0 84.2846 41.2925 101.496 58.504C118.707 75.7154 160 80 160 80C160 80 118.707 84.2846 101.496 101.496C84.2846 118.707 80 160 80 160C80 160 75.7154 118.707 58.504 101.496C41.2925 84.2846 0 80 0 80C0 80 41.2925 75.7154 58.504 58.504C75.7154 41.2925 80 0 80 0Z"
        fill={color}
      />
    </svg>
  );
};

export function Sparkles({
  children,
  className,
  colors = COLORS,
  minSize = 10,
  maxSize = 20,
  particleCount = 15,
  particleLifespan = 650,
}: SparklesProps) {
  const [sparkles, setSparkles] = useState<SparkleType[]>([]);
  const prefersReducedMotion = useRef(false);
  const frame = useRef<number>(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      prefersReducedMotion.current = window.matchMedia?.(
        '(prefers-reduced-motion: reduce)',
      ).matches;
    }

    if (prefersReducedMotion.current) return;

    // Create initial sparkles
    const initialSparkles = Array.from({ length: particleCount }, () =>
      generateSparkle(colors, minSize, maxSize),
    );
    setSparkles(initialSparkles);

    // Set up animation frame for continuous sparkle updates
    const updateSparkles = () => {
      const now = Date.now();
      setSparkles((currentSparkles) => {
        // Remove expired sparkles
        const filtered = currentSparkles.filter((sparkle) => {
          const lifetime = now - sparkle.createdAt;
          return lifetime < particleLifespan;
        });

        // Add new sparkles to replace expired ones
        const newSparkles = Array.from({ length: particleCount - filtered.length }, () =>
          generateSparkle(colors, minSize, maxSize),
        );

        return [...filtered, ...newSparkles];
      });

      frame.current = requestAnimationFrame(updateSparkles);
    };

    frame.current = requestAnimationFrame(updateSparkles);

    return () => {
      cancelAnimationFrame(frame.current);
    };
  }, [colors, maxSize, minSize, particleCount, particleLifespan]);

  return (
    <div className={cn('relative inline-block', className)}>
      {sparkles.map((sparkle) => (
        <Sparkle key={sparkle.id} color={sparkle.color} size={sparkle.size} style={sparkle.style} />
      ))}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
