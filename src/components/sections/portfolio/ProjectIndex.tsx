import { ProjectStatusLabel } from "@/components/shared/ProjectStatusLabel";
import { PROJECTS } from "@/content/projects";

/** Index des projets : un registre cliquable, chaque projet avec son état réel. */
export function ProjectIndex() {
  return (
    <nav aria-label="Projets" className="mt-9 border-y-2 border-ink">
      {PROJECTS.map((project) => (
        <a
          key={project.id}
          href={`#${project.id}`}
          className="index-row group grid min-h-16 gap-1 border-b border-line py-[18px] no-underline last:border-b-0 hover:bg-soft desk:grid-cols-12 desk:items-baseline desk:gap-x-8 desk:py-[22px]"
        >
          <b className="font-display text-[20px] font-bold leading-[1.25] tracking-[-0.015em] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-[5px] desk:col-span-3">
            {project.name}
          </b>
          <span className="text-[15px] text-ink-soft desk:col-span-6">
            <span className="sr-only">. </span>
            {project.summary}
          </span>
          <ProjectStatusLabel status={project.status} className="gap-2 text-ink desk:col-span-3" />
        </a>
      ))}
    </nav>
  );
}
