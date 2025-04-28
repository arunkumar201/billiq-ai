'use client';

import { useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

interface DotPatternProps {
  className?: string;
  dotColor?: string;
  dotSize?: number;
  spacing?: number;
  dotOpacity?: number;
}

export const DotPattern = ({
  className,
  dotColor = 'var(--primary)',
  dotSize = 1,
  spacing = 28,
  dotOpacity = 0.4,
}: DotPatternProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      drawDots();
    };

    const drawDots = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Parse color to get RGB values
      let color = dotColor;

      if (color.startsWith('var(')) {
        // Get the CSS variable
        const varName = color.slice(4, -1);
        color = getComputedStyle(document.documentElement).getPropertyValue(varName);
      }

      ctx.fillStyle = color;
      ctx.globalAlpha = dotOpacity;

      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      // Draw the grid of dots
      for (let x = spacing; x < width; x += spacing) {
        for (let y = spacing; y < height; y += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    // Initial draw and resize handling
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [dotColor, dotSize, spacing, dotOpacity]);

  return (
    <canvas ref={canvasRef} className={cn('absolute inset-0 z-0 pointer-events-none', className)} />
  );
};
