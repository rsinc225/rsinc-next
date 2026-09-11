"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import PhoneMockup from "./PhoneMockup";

const EASE_OUT_SOFT = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const baseTransition = (delay: number, duration = 0.5) =>
    shouldReduceMotion
      ? { duration: 0 }
      : { duration, delay, ease: EASE_OUT_SOFT };

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: baseTransition(delay),
        };

  const mockupAnim = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 32, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.7, delay: 1.0, ease: EASE_OUT_SOFT },
      };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-16"
    >
      {/* Background blobs */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/[0.08] rounded-full blur-3xl -z-10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/[0.06] rounded-full blur-3xl -z-10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          {/* Left column — text */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              {...fadeUp(0.2)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surfaceElevated dark:bg-dark-surfaceElevated border border-light-border dark:border-dark-border shadow-sm text-sm font-medium text-primary mb-6"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Agence Digitale & Mobile Money
            </motion.div>

            {/* H1 */}
            <motion.h1
              {...fadeUp(0.4)}
              className="text-display mb-6 leading-[1.1]"
            >
              Sites, applications, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-light to-secondary">
                automatisations.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              {...fadeUp(0.6)}
              className="max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl text-light-textSecondary dark:text-dark-textSecondary leading-relaxed font-medium mb-10"
            >
              Nous concevons et développons vos outils digitaux : sites web rapides, applications sur mesure, automatisations. Pour commerçants, entrepreneurs et PME en Côte d&apos;Ivoire.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.8)}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href="/contact"
                className="w-full sm:w-auto min-h-12 py-4 px-8 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold text-lg transition-all shadow-primary-md hover:shadow-primary-lg flex items-center justify-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="flex items-center gap-2">
                  Demander un devis
                  <ArrowRight
                    className="group-hover:translate-x-1 transition-transform"
                    size={20}
                    aria-hidden="true"
                  />
                </span>
              </Link>

              <Link
                href="/portfolio"
                className="w-full sm:w-auto min-h-12 py-4 px-8 bg-white dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-text dark:text-white hover:bg-light-surface dark:hover:bg-dark-surfaceElevated rounded-2xl font-semibold text-lg transition-all flex items-center justify-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Zap
                  size={20}
                  className="text-yellow-500 group-hover:scale-110 transition-transform"
                  aria-hidden="true"
                />
                Voir nos projets
              </Link>
            </motion.div>

            {/* Services tags */}
            <motion.div
              {...fadeUp(1.0)}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              {["Sites web", "Applications mobiles", "Automatisations", "Mobile Money"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-light-surfaceElevated dark:bg-dark-surfaceElevated border border-light-border dark:border-dark-border text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right column — phone mockup */}
          <motion.div
            {...mockupAnim}
            className="flex justify-center lg:justify-end mt-12 lg:mt-0"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
