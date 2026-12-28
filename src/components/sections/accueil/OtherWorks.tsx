import { ProjectCard } from "@/components/shared/ProjectCard";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { DETAILED_PROJECTS } from "@/content/projects";
import { ROUTES } from "@/lib/site";

/** DAFlow et jyserai : les deux projets mis en avant sur l'accueil, lus dans la liste du portfolio. */
const FEATURED_IDS: readonly string[] = ["daflow", "jyserai"];
const FEATURED = DETAILED_PROJECTS.filter((project) => FEATURED_IDS.includes(project.id));

/** Autres réalisations : DAFlow et jyserai, le reste renvoie au portfolio. */
export function OtherWorks() {
  return (
    <Section labelledBy="h-proj">
      <h2 id="h-proj" className="h-sec">Autres réalisations</h2>
      <div className="proj-grid mt-10 grid gap-12 desk:mt-14 desk:grid-cols-12 desk:gap-x-8 desk:gap-y-[72px]">
        {FEATURED.map((work, index) => (
          <ProjectCard
            key={work.id}
            project={work}
            href={`${ROUTES.portfolio}#${work.id}`}
            className={index % 2 === 1 ? "desk:col-start-7" : undefined}
          />
        ))}
      </div>
      <div className="mt-12 flex flex-col gap-1 border-t border-line pt-3 desk:mt-[72px] desk:flex-row desk:items-center desk:justify-between">
        <p className="py-3 text-[15px] text-ink-soft">Aussi : contribution open source à PostFlow.io, et Grahik, place de marché en alpha.</p>
        <TextLink href={ROUTES.portfolio} block>Tout le portfolio</TextLink>
      </div>
    </Section>
  );
}
