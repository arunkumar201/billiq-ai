'use client';

import type React from 'react';
import { useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

interface AuroraBackgroundProps {
  children: React.ReactNode;
  className?: string;
  backgroundClassName?: string;
}

export const AuroraBackground = ({
  children,
  className,
  backgroundClassName,
}: AuroraBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      mousePosition.current = { x, y };
    };

    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);
    resizeCanvas();

    // Animation
    let animationFrame: number;
    let hue = 0;

    const render = () => {
      if (!canvas || !ctx) return;

      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);

      // Create gradients
      const gradientRadius = Math.max(width, height) * 0.8;
      const gradient1 = ctx.createRadialGradient(
        mousePosition.current.x || width * 0.3,
        mousePosition.current.y || height * 0.3,
        0,
        mousePosition.current.x || width * 0.3,
        mousePosition.current.y || height * 0.3,
        gradientRadius,
      );
      gradient1.addColorStop(0, `oklch(0.7 0.25 ${hue})`);
      gradient1.addColorStop(1, 'transparent');

      const gradient2 = ctx.createRadialGradient(
        mousePosition.current.x || width * 0.7,
        mousePosition.current.y || height * 0.7,
        0,
        mousePosition.current.x || width * 0.7,
        mousePosition.current.y || height * 0.7,
        gradientRadius,
      );
      gradient2.addColorStop(0, `oklch(0.6 0.2 ${(hue + 140) % 360})`);
      gradient2.addColorStop(1, 'transparent');

      // Apply gradients
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Increment hue for color animation
      hue = (hue + 0.2) % 360;

      animationFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className={cn('relative overflow-hidden', className)}>
      <canvas
        ref={canvasRef}
        className={cn('absolute inset-0 z-0 transition-opacity duration-1000', backgroundClassName)}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};
