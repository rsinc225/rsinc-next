import { ProfilePhoto } from "@/components/shared/ProfilePhoto";
import { ReceiptList } from "@/components/ui/ReceiptList";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { COMPANY, ROUTES } from "@/lib/site";

/** Qui construit le projet : photo, citation, faits de l'entreprise en lignes de reçu. */
export function Founder() {
  return (
    <Section labelledBy="h-who" pad="bottom" wrapClassName="grid justify-items-center gap-8 sm:justify-items-stretch sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center wide:gap-24 wide:px-24">
      <ProfilePhoto person="martial" alt="N’douba Assemien Martial, fondateur de RSINC Digital, assis à la boutique" />
      <div>
        <h2 id="h-who" className="sr-only">Qui construit votre projet</h2>
        <blockquote className="text-pretty font-display text-[clamp(24px,2vw+14px,34px)] font-bold leading-[1.25] tracking-[-0.02em]">
          <p>« Pas d’intermédiaire : vous parlez à celui qui conçoit, code et met en ligne votre projet. »</p>
        </blockquote>
        <p className="mt-6 text-[16px]">
          <b className="font-semibold">N’douba Assemien Martial</b> <span className="text-ink-soft">· fondateur et développeur</span>
        </p>
        <ReceiptList
          className="mt-7"
          items={[
            { label: "Entreprise", value: `${COMPANY.name}, ${COMPANY.legalForm}` },
            { label: "RCCM", value: COMPANY.rccm },
            { label: "Boutique", value: COMPANY.boutiqueAddress },
          ]}
        />
        <p className="mt-3">
          <TextLink href={ROUTES.about} block>Mon parcours</TextLink>
        </p>
      </div>
    </Section>
  );
}
