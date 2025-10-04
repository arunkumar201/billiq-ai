import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Image Studio",
  description:
    "Create professional images, logos, and graphics with advanced AI models. Replace Midjourney, DALL-E, and Stable Diffusion subscriptions.",
  keywords:
    "AI image generation, logo maker, graphic design, Midjourney alternative, DALL-E alternative, stable diffusion",
};

export default function ImageStudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="space-y-6">{children}</div>;
}
