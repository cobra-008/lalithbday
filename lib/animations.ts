import type { Variants } from "framer-motion";

// ============================================================
// Shared Framer Motion variants used across all components
// ============================================================

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -120 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
};

export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 120 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
};

export const glowPulse: Variants = {
  initial: { opacity: 0.7, scale: 1 },
  animate: {
    opacity: [0.7, 1, 0.7],
    scale: [1, 1.04, 1],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

export const floatLoop: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-8, 8, -8],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
};

export const wrongAnswerShake: Variants = {
  initial: { x: 0 },
  shake: {
    x: [-12, 12, -10, 10, -6, 6, 0],
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1] },
  },
};

export const heartBeat: Variants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.2, 1, 1.15, 1],
    transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" },
  },
};
