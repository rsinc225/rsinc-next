import { ReceiptList } from "@/components/ui/ReceiptList";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { COMPANY, ROUTES } from "@/lib/site";

/** Savoir-faire 11 : la boutique de proximité, traitée à part du registre (ancre #x11). */
export function BoutiqueBlock() {
  return (
    <Section
      id="x11"
      labelledBy="h-bout"
      pad="none"
      className="scroll-mt-16 pb-[72px] pt-16 desk:scroll-mt-[72px] desk:pb-28 desk:pt-24"
      wrapClassName="g12 grid gap-y-6"
    >
      <div className="desk:col-span-6">
        <h2 id="h-bout" className="h-sec">Boutique de proximité</h2>
        <p className="lede mt-4">
          Une vraie boutique à Port-Bouët : accueil, Canal+, imprimerie et SAV. Un interlocuteur que l’on peut rencontrer.
        </p>
        <p className="mt-3">
          <TextLink href={ROUTES.boutique} block>Voir la boutique</TextLink>
        </p>
      </div>
      <ReceiptList
        className="desk:col-span-5 desk:col-start-8 desk:self-start"
        items={[
          { label: "Adresse", value: COMPANY.boutiqueAddress },
          { label: "Sur place", value: "accueil, Canal+, imprimerie, SAV" },
          { label: "Entreprise", value: `${COMPANY.name}, ${COMPANY.legalForm}` },
        ]}
      />
    </Section>
  );
}
