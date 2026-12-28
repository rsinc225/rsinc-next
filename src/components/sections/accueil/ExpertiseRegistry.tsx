import { ExpertiseRow } from "@/components/shared/ExpertiseRow";
import { Button } from "@/components/ui/Button";
import { Registry } from "@/components/ui/Registry";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { expertiseById, type ExpertiseId } from "@/content/expertise";
import { ROUTES } from "@/lib/site";

/** Les six lignes de l'accueil, choisies dans la liste commune (les dix sont sur Services). */
const HOME_IDS: readonly ExpertiseId[] = ["x1", "x2", "x4", "x5", "x8", "x10"];

export function ExpertiseRegistry() {
  return (
    <Section labelledBy="h-reg">
      <SectionHead
        id="h-reg"
        title="Ce que j’ai déjà construit"
        lede="RSINC+ n’est pas une maquette : c’est un produit que je construis et que j’exploite. Chaque ligne part de ce que j’ai fait, puis dit ce que ça change pour vous."
      />
      <Registry>
        {HOME_IDS.map((id) => (
          <ExpertiseRow key={id} item={expertiseById(id)} />
        ))}
      </Registry>
      <div className="pt-7">
        <Button href={ROUTES.services} variant="secondary">Les 11 savoir-faire en détail</Button>
      </div>
    </Section>
  );
}
