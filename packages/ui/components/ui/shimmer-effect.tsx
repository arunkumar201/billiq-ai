'use client';

import type React from 'react';
import { cn } from '../../lib/utils';

interface ShimmerEffectProps {
  className?: string;
  children: React.ReactNode;
}

export const ShimmerEffect = ({ className, children }: ShimmerEffectProps) => {
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <div className="relative z-10">{children}</div>
      <div
        className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 transition-opacity duration-[1500ms] group-hover:opacity-100 group-hover:animate-shimmer"
        style={{
          backgroundSize: '1000px 100%',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: '-1000px 0',
        }}
      />
    </div>
  );
};
