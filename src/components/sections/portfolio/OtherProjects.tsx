import { ProjectCard } from "@/components/shared/ProjectCard";
import { Section } from "@/components/ui/Section";
import { DETAILED_PROJECTS } from "@/content/projects";

/** Autres réalisations : DAFlow, jyserai, PostFlow.io, Grahik (ancres #daflow #jyserai #postflow #grahik). */
export function OtherProjects() {
  return (
    <Section labelledBy="h-proj">
      <h2 id="h-proj" className="h-sec">Autres réalisations</h2>
      <div className="proj-grid mt-10 grid gap-12 desk:mt-14 desk:grid-cols-12 desk:gap-x-8 desk:gap-y-[72px]">
        {DETAILED_PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} className={index % 2 === 1 ? "desk:col-start-7" : undefined} />
        ))}
      </div>
    </Section>
  );
}
