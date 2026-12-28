import { Fragment } from "react";
import { ExpertiseRow } from "@/components/shared/ExpertiseRow";
import { Registry } from "@/components/ui/Registry";
import { RegistryGroup } from "@/components/ui/RegistryGroup";
import { Section } from "@/components/ui/Section";
import { RegistryRecall } from "@/components/sections/services/RegistryRecall";
import { expertiseById, type ExpertiseId } from "@/content/expertise";

type Chapter = { id: string; title: string; intro: string; ids: readonly ExpertiseId[]; recall?: boolean };

const CHAPTERS: readonly Chapter[] = [
  { id: "construire", title: "Construire", intro: "Ce que vos clients ont entre les mains.", ids: ["x1", "x9", "x3"], recall: true },
  { id: "encaisser", title: "Encaisser et gérer", intro: "L’argent, les revendeurs, le suivi au quotidien.", ids: ["x2", "x4", "x5", "x6"] },
  { id: "faire-tourner", title: "Faire tourner", intro: "Ce qui compte après la mise en ligne.", ids: ["x8", "x7", "x10"] },
];

/** Registre des savoir-faire 1 à 10 en trois chapitres, lus dans la liste commune ; la boutique (11) est traitée à part. */
export function ServicesRegistry() {
  return (
    <Section ariaLabel="Ce que je sais faire, ce que j’ai fait, ce que ça change pour vous" pad="none" className="pt-6">
      <Registry>
        {CHAPTERS.map((chapter, index) => (
          <Fragment key={chapter.id}>
            <RegistryGroup first={index === 0} id={chapter.id} title={chapter.title} intro={chapter.intro} />
            {chapter.ids.map((id) => (
              <ExpertiseRow key={id} item={expertiseById(id)} anchor />
            ))}
            {chapter.recall ? <RegistryRecall /> : null}
          </Fragment>
        ))}
      </Registry>
    </Section>
  );
}
