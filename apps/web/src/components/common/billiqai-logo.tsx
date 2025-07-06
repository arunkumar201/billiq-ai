import type { FC } from "react";

/**
 * BilliqAILogo
 *
 * A modern, reusable logo component for BilliqAI. Combines a unique SVG mark (inspired by Universe, Hero Patterns, and fffuel) with the brand name. Scales for use in headers, sidebars, and splash screens.
 *
 * @param className - Optional additional class names for styling
 * @param showName - Whether to display the brand name next to the logo mark (default: true)
 */
export interface BilliqAILogoProps {
  className?: string;
  showName?: boolean;
}

export const BilliqAILogo: FC<BilliqAILogoProps> = ({ className = "", showName = true }) => (
  <span
    className={`inline-flex items-center gap-2 select-none ${className}`}
    aria-label="BilliqAI logo"
  >
    {/* SVG Mark: Abstract AI/mesh-inspired shape */}
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-9 h-9 drop-shadow-sm"
    >
      <title>BilliqAI Logo</title>
      <defs>
        <radialGradient id="billiqai-gradient" cx="50%" cy="50%" r="70%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#A21CAF" />
          <stop offset="100%" stopColor="#F472B6" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="16" fill="url(#billiqai-gradient)" opacity="0.85" />
      <path
        d="M10 18c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8-8-3.582-8-8zm8-5a5 5 0 100 10 5 5 0 000-10z"
        fill="#fff"
        fillOpacity="0.95"
      />
      <path
        d="M18 13.5c2.485 0 4.5 2.015 4.5 4.5s-2.015 4.5-4.5 4.5-4.5-2.015-4.5-4.5 2.015-4.5 4.5-4.5z"
        fill="#6366F1"
        fillOpacity="0.7"
      />
    </svg>
    {showName && (
      <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
        BilliqAI
      </span>
    )}
  </span>
);

export default BilliqAILogo;
