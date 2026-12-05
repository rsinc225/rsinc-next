import { cn } from "@/lib/cn";
import type { ProjectStatus } from "@/content/projects";

type ProjectStatusLabelProps = {
  status: ProjectStatus;
  className?: string;
};

/** État réel d'un projet : point plein vert « En service », point creux sinon (le point est décoratif, le texte porte le sens). */
export function ProjectStatusLabel({ status, className }: ProjectStatusLabelProps) {
  return (
    <span className={cn("flex items-center text-[14px] font-medium", className)}>
      <span
        aria-hidden="true"
        className={cn("h-2 w-2 flex-none rounded-full", status.live ? "bg-mark" : "shadow-[inset_0_0_0_1.5px_var(--t2)]")}
      />
      {status.label}
    </span>
  );
}
