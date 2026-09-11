"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CallToAction() {
  const shouldReduceMotion = useReducedMotion();

  const cardAnim = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.95 },
        whileInView: { opacity: 1, scale: 1 },
        transition: { duration: 0.6 },
        viewport: { once: true },
      };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 dark:from-primary/10 dark:to-primary/10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          {...cardAnim}
          className="rounded-[2.5rem] bg-light-surfaceElevated dark:bg-dark-surfaceElevated border border-light-border dark:border-dark-border p-12 md:p-16 shadow-2xl relative overflow-hidden"
        >
          {/* Abstract Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8">
            <Sparkles size={16} />
            <span>Prêt à encaisser ?</span>
          </div>

          <h2 className="text-h2 text-light-text dark:text-dark-text mb-6">
            Un site, une appli, un devis.
          </h2>

          <p className="text-lg text-light-textSecondary dark:text-dark-textSecondary mb-10 max-w-2xl mx-auto leading-relaxed">
            Sites, applications, Mobile Money. Discutons de ce dont vous avez besoin — réponse sous 48h ouvrées.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2 group hover:-translate-y-1"
            >
              Je Veux Ma Solution
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-white/5 border border-light-border dark:border-white/10 text-light-text dark:text-white hover:bg-light-surface dark:hover:bg-white/10 rounded-2xl font-semibold text-lg transition-all flex items-center justify-center gap-2"
            >
              Nous Contacter
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
