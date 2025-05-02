'use client';

import { useEffect, useRef } from 'react';

export function MeshGradient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let mouseX = 0;
    let mouseY = 0;

    const colors = [
      { r: 45, g: 74, b: 227 }, // Blue
      { r: 250, g: 5, b: 197 }, // Pink
      { r: 114, g: 9, b: 183 }, // Purple
      { r: 86, g: 11, b: 173 }, // Dark Purple
      { r: 72, g: 149, b: 239 }, // Light Blue
    ];

    const balls: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: { r: number; g: number; b: number };
    }> = [];

    // Create balls
    const createBalls = () => {
      const numBalls = 5; // Adjust number of gradient points

      for (let i = 0; i < numBalls; i++) {
        const radius = canvas.width * (0.1 + Math.random() * 0.1);

        balls.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: Math.random() * 0.5 - 0.25,
          vy: Math.random() * 0.5 - 0.25,
          radius,
          color: colors[i % colors.length] || { r: 0, g: 0, b: 0 }, // Default color to avoid undefined
        });
      }
    };

    // Resize canvas
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;

      balls.length = 0;
      createBalls();
    };

    // Draw gradient
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update ball positions
      for (const ball of balls) {
        ball.x += ball.vx;
        ball.y += ball.vy;

        // Bounce off edges
        if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width) {
          ball.vx *= -1;
        }

        if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
          ball.vy *= -1;
        }
      }

      // Create gradient
      for (const ball of balls) {
        const gradient = ctx.createRadialGradient(ball.x, ball.y, 0, ball.x, ball.y, ball.radius);

        gradient.addColorStop(0, `rgba(${ball.color.r}, ${ball.color.g}, ${ball.color.b}, 0.8)`);
        gradient.addColorStop(1, `rgba(${ball.color.r}, ${ball.color.g}, ${ball.color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Add noise texture overlay with reduced opacity
      addNoise(0.03);

      animationFrameId = requestAnimationFrame(draw);
    };

    // Add noise effect
    const addNoise = (opacity: number) => {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      // biome-ignore lint/suspicious/noExplicitAny: <explanation>
      const data = imageData.data as any;

      for (let i = 0; i < data.length; i += 4) {
        const noise = Math.random() * 255;

        data[i] = data[i] + noise * opacity;
        data[i + 1] = data[i + 1] + noise * opacity;
        data[i + 2] = data[i + 2] + noise * opacity;
      }

      ctx.putImageData(imageData, 0, 0);
    };

    // Handle mouse move to influence gradient
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      // Influence closest ball
      if (balls.length > 0) {
        let closestBall = balls[0];
        let closestDistance = Number.MAX_VALUE;

        for (const ball of balls) {
          const dx = ball.x - mouseX;
          const dy = ball.y - mouseY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < closestDistance) {
            closestDistance = distance;
            closestBall = ball;
          }
        }

        // Slightly move the closest ball toward mouse
        if (closestBall && closestDistance < 200) {
          const dirX = mouseX - closestBall.x;
          const dirY = mouseY - closestBall.y;
          const length = Math.sqrt(dirX * dirX + dirY * dirY);

          if (length !== 0) {
            closestBall.vx += (dirX / length) * 0.05;
            closestBall.vy += (dirY / length) * 0.05;
          }

          // Limit velocity
          const maxSpeed = 2;
          const speed = Math.sqrt(
            closestBall.vx * closestBall.vx + closestBall.vy * closestBall.vy,
          );

          if (speed > maxSpeed) {
            closestBall.vx = (closestBall.vx / speed) * maxSpeed;
            closestBall.vy = (closestBall.vy / speed) * maxSpeed;
          }
        }
      }
    };

    // Init
    resizeCanvas();
    draw();

    // Event listeners
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ filter: 'contrast(120%) brightness(90%)' }}
    />
  );
}
