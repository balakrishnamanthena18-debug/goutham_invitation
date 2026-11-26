/**
 * Centralized motion tokens for the invitation.
 * Prefer Motion for simple fades; reserve GSAP for later cinematic sequences.
 */

export const animationDurations = {
  control: 0.18,
  hover: 0.25,
  decorative: 0.75,
  editorial: 1.0,
  atmosphere: 1.3,
  entranceFuture: 3.0,
} as const;

export const animationEasing = {
  soft: [0.22, 1, 0.36, 1] as const,
  ceremonial: [0.16, 1, 0.3, 1] as const,
  settle: [0.2, 0.8, 0.2, 1] as const,
};

export const animationStagger = {
  tight: 0.06,
  normal: 0.1,
  relaxed: 0.16,
} as const;

export const animationOffsets = {
  subtleY: 12,
  editorialY: 20,
  decorativeY: 16,
} as const;

export const parallaxRanges = {
  gentle: 12,
  medium: 24,
} as const;

export const reducedMotion = {
  duration: 0.01,
  y: 0,
  stagger: 0,
} as const;

export const motionPresets = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: animationDurations.decorative, ease: animationEasing.soft },
  },
  revealUp: {
    initial: { opacity: 0, y: animationOffsets.editorialY },
    animate: { opacity: 1, y: 0 },
    transition: { duration: animationDurations.editorial, ease: animationEasing.ceremonial },
  },
  gentleFloat: {
    animate: { y: [0, -6, 0] },
    transition: {
      duration: 4.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
} as const;
