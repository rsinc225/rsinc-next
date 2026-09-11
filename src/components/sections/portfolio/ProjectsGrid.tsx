"use client";

import ProjectCard from "./ProjectCard";
import type { OtherProject } from "./types";

type ProjectsGridProps = {
  projects: OtherProject[];
  isHomePage: boolean;
  cardAnim: (idx: number) => object;
};

export default function ProjectsGrid({
  projects,
  isHomePage,
  cardAnim,
}: ProjectsGridProps) {
  const gridClass = isHomePage
    ? "mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
    : "mt-20 grid gap-8 md:grid-cols-2";

  return (
    <div className={gridClass}>
      {projects.map((project, idx) => (
        <ProjectCard
          key={project.title}
          project={project}
          cardAnim={cardAnim}
          index={idx}
        />
      ))}
    </div>
  );
}
