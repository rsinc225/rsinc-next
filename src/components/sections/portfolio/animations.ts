"use client";

import { useReducedMotion } from "framer-motion";

export function usePortfolioAnimations() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
      };

  const h2Anim = shouldReduceMotion
    ? {}
    : {
        ...fadeUp,
        transition: { duration: 0.5 },
      };

  const pAnim = shouldReduceMotion
    ? {}
    : {
        ...fadeUp,
        transition: { duration: 0.5, delay: 0.1 },
      };

  const featuredAnim = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
        viewport: { once: true },
      };

  const shotAnim = (idx: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, x: 20 },
          whileInView: { opacity: 1, x: 0 },
          transition: { duration: 0.5, delay: idx * 0.1 },
          viewport: { once: true },
        };

  const cardAnim = (idx: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.2 + idx * 0.1 },
          viewport: { once: true },
        };

  const ctaAnim = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        transition: { duration: 0.5, delay: 0.4 },
        viewport: { once: true },
      };

  return { h2Anim, pAnim, featuredAnim, shotAnim, cardAnim, ctaAnim };
}
