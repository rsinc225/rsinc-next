import Link from "next/link";
import { ProjectStatusLabel } from "@/components/shared/ProjectStatusLabel";
import { TextLink } from "@/components/ui/TextLink";
import type { DetailedProject } from "@/content/projects";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: DetailedProject;
  /** Accueil : le nom du projet renvoie vers cette adresse (l'ancre du portfolio) ; la carte n'a alors ni ancre, ni technologies, ni lien */
  href?: string;
  /** Position dans la grille (ex. « desk:col-start-7 ») */
  className?: string;
};

const TITLE =
  "mt-3.5 text-[clamp(30px,2.4vw+10px,40px)] font-extrabold leading-[1.05] tracking-[-0.03em]";

/** Carte d'un projet des « Autres réalisations » : filet en haut, état, nom, texte. Sans `href` (portfolio) : ancre, technologies et lien. */
export function ProjectCard({ project, href, className }: ProjectCardProps) {
  const full = href === undefined;
  return (
    <article
      id={full ? project.id : undefined}
      className={cn("border-t border-ink pt-[22px] desk:col-span-6", full && "scroll-mt-20", className)}
    >
      <ProjectStatusLabel status={project.status} className="mt-3.5 gap-2.5 text-ink-soft" />
      <h3 className={TITLE}>
        {href ? (
          <Link href={href} className="no-underline hover:underline hover:decoration-2 hover:underline-offset-[6px]">
            {project.name}
          </Link>
        ) : (
          project.name
        )}
      </h3>
      <p className="mt-3.5 max-w-[46ch] text-ink-soft">{project.text}</p>
      {full ? <p className="mt-4 text-[14px] font-medium text-ink-soft">{project.tech}</p> : null}
      {full && project.link ? (
        <p className="mt-3.5">
          <TextLink href={project.link.href} block>{project.link.label}</TextLink>
        </p>
      ) : null}
    </article>
  );
}
