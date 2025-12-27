import type { Variants } from "framer-motion";

// Sidebar expand/collapse animation
export const sidebarVariants: Variants = {
  expanded: {
    width: "16rem",
    transition: { duration: 0.2, ease: "easeOut" },
  },
  collapsed: {
    width: "3rem",
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

// Navigation section collapse animation
export const navSectionVariants: Variants = {
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.2, ease: "easeOut" },
      opacity: { duration: 0.15, ease: "easeOut" },
    },
  },
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.15, ease: "easeIn" },
      opacity: { duration: 0.1, ease: "easeIn" },
    },
  },
};

// Navigation item stagger animation
export const navItemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -8,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.15, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.1, ease: "easeIn" },
  },
};

// Stagger children animation
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

// Dropdown menu animation
export const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.15, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -8,
    transition: { duration: 0.1, ease: "easeIn" },
  },
};

// Command palette animation
export const commandPaletteVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.15, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.1, ease: "easeIn" },
  },
};

// Mobile drawer animation
export const mobileDrawerVariants: Variants = {
  hidden: {
    x: "-100%",
    opacity: 0.5,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  exit: {
    x: "-100%",
    opacity: 0.5,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

// Overlay fade animation
export const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15 },
  },
};

// Chevron rotation animation
export const chevronVariants: Variants = {
  open: {
    rotate: 90,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  closed: {
    rotate: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

// Active indicator animation
export const activeIndicatorVariants: Variants = {
  hidden: {
    scaleY: 0,
    opacity: 0,
  },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

// Hover lift effect (for nav items)
export const hoverLiftVariants: Variants = {
  rest: {
    x: 0,
    transition: { duration: 0.15, ease: "easeOut" },
  },
  hover: {
    x: 2,
    transition: { duration: 0.15, ease: "easeOut" },
  },
};

// Scale on press
export const pressScaleVariants: Variants = {
  rest: { scale: 1 },
  pressed: { scale: 0.98 },
};

// Tooltip animation
export const tooltipVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -4,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.15, ease: "easeOut" },
  },
};
