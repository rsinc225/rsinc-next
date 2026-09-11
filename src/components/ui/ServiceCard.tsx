"use client";

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import React from "react";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  technologies: string[];
  delay?: number;
};

export default function ServiceCard({ icon: Icon, title, description, technologies, delay = 0 }: ServiceCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    x.set(clientX - left);
    y.set(clientY - top);
  }

  const rotateX = useTransform(mouseY, [0, 400], [10, -10]);
  const rotateY = useTransform(mouseX, [0, 400], [-10, 10]);

  const entryAnim = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay },
        viewport: { once: true },
      };

  return (
    <motion.div
      {...entryAnim}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={onMouseMove}
        onMouseLeave={() => {
          x.set(200);
          y.set(200);
        }}
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative h-full overflow-hidden rounded-3xl border border-light-border/50 dark:border-dark-border/60 bg-light-surfaceElevated dark:bg-dark-surfaceElevated p-8 shadow-soft transition-all duration-300 hover:shadow-soft-hover hover:border-primary/20"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:bg-primary/10" />

        <div className="relative hidden md:block motion-reduce:hidden" style={{ transform: "translateZ(20px)" }}>
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
            <Icon size={28} />
          </div>

          <h3 className="mb-3 text-h3 text-light-text dark:text-dark-text group-hover:text-primary transition-colors">
            {title}
          </h3>

          <p className="mb-6 text-sm leading-relaxed text-light-textSecondary dark:text-dark-textSecondary">
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-light-border dark:border-dark-border bg-light-background/60 dark:bg-dark-background/50 px-3 py-1 text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary transition-colors group-hover:border-primary/20 group-hover:text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Fallback mobile + reduced motion (pas de tilt, pas de translateZ) */}
        <div className="relative md:hidden motion-reduce:block">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
            <Icon size={28} />
          </div>

          <h3 className="mb-3 text-h3 text-light-text dark:text-dark-text group-hover:text-primary transition-colors">
            {title}
          </h3>

          <p className="mb-6 text-sm leading-relaxed text-light-textSecondary dark:text-dark-textSecondary">
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-light-border dark:border-dark-border bg-light-background/60 dark:bg-dark-background/50 px-3 py-1 text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary transition-colors group-hover:border-primary/20 group-hover:text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
