'use client';

import type React from 'react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

interface GradientCardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
  gradientClassName?: string;
}

export const GradientCard = ({
  className,
  children,
  gradientClassName,
  ...props
}: GradientCardProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      className={cn(
        'relative rounded-lg border border-border bg-card p-4 transition-all duration-200 dark:border-border/30 dark:bg-card/80 dark:backdrop-blur-sm',
        className,
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div className="relative z-10">{children}</div>
      <div
        className={cn(
          'pointer-events-none absolute -inset-px z-0 rounded-lg bg-gradient-to-br from-primary via-accent to-accent-foreground/50 opacity-0 transition-opacity duration-300',
          gradientClassName,
        )}
        style={{
          opacity,
          background: `radial-gradient(800px circle at ${position.x}px ${position.y}px, var(--primary)/20, transparent 40%)`,
        }}
      />
    </div>
  );
};
