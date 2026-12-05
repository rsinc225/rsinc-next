import { ProjectIndex } from "@/components/sections/portfolio/ProjectIndex";
import { Section } from "@/components/ui/Section";

/** En-tête de page : le titre, une phrase, l'index des cinq projets. */
export function PortfolioHead() {
  return (
    <Section labelledBy="h-page" pad="none" className="pb-12 pt-10 desk:pb-16 desk:pt-[72px]">
      <h1 id="h-page" className="display">
        <span>Réalisations</span>
      </h1>
      <p className="lede mt-[18px]">
        Une application en service, des outils en ligne, une contribution open source. Chaque projet avec son état réel.
      </p>
      <ProjectIndex />
    </Section>
  );
}
