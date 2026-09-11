"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { OtherProject } from "./types";

type ProjectCardProps = {
  project: OtherProject;
  cardAnim: (idx: number) => object;
  index: number;
};

export default function ProjectCard({ project, cardAnim, index }: ProjectCardProps) {
  return (
    <motion.div
      key={project.title}
      {...cardAnim(index)}
      className="group p-8 rounded-3xl border border-light-border/50 dark:border-dark-border/60 bg-light-surfaceElevated dark:bg-dark-surfaceElevated hover:border-primary/30 transition-all duration-300 hover:shadow-soft-hover"
    >
      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary group-hover:text-white">
        <project.icon size={28} />
      </div>

      <h4 className="text-2xl font-bold text-light-text dark:text-dark-text mb-3 group-hover:text-primary transition-colors">
        {project.title}
      </h4>

      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors mb-4"
        >
          Voir le projet
          <ExternalLink size={16} />
        </a>
      )}

      <p className="text-light-textSecondary dark:text-dark-textSecondary leading-relaxed mb-6">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-full bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border text-xs font-medium text-light-textSecondary dark:text-dark-textSecondary"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
