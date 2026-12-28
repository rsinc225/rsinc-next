import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHead } from "@/components/ui/SectionHead";
import { COMPANY, ROUTES } from "@/lib/site";

type Entry = { title: string; text: string; link?: { href: string; label: string } };

/** Ce que j'ai bâti : aucune date, uniquement des faits que la boutique, le Play Store et le portfolio permettent de vérifier. */
const ENTRIES: readonly Entry[] = [
  {
    title: COMPANY.name,
    text: "Mon entreprise, enregistrée en Côte d’Ivoire : un cadre professionnel et contractuel pour vos projets.",
  },
  {
    title: "La boutique de Port-Bouët",
    text: "Accueil, Canal+, imprimerie et SAV, au contact direct des clients.",
    link: { href: "#boutique", label: "Voir la boutique" },
  },
  {
    title: "RSINC+",
    text: "Mon application Android, publiée sur Google Play, que je mets en ligne et que je fais tourner.",
    link: { href: `${ROUTES.portfolio}#rsinc-plus`, label: "La fiche RSINC+" },
  },
  {
    title: "DAFlow et jyserai",
    text: "Un outil de relance d’abonnements, en service, et une page d’événement avec envoi de photo.",
    link: { href: `${ROUTES.portfolio}#daflow`, label: "Dans le portfolio" },
  },
  {
    title: "PostFlow.io",
    text: "Une plateforme open source à laquelle je contribue.",
    link: { href: `${ROUTES.portfolio}#postflow`, label: "Dans le portfolio" },
  },
];

function Row({ title, text, link }: Entry) {
  return (
    <div className="grid gap-1.5 border-b border-line py-[22px] last:border-b-0 desk:grid-cols-12 desk:items-baseline desk:gap-x-8">
      <dt className="font-display text-[20px] font-bold leading-[1.25] tracking-[-0.015em] desk:col-span-4">{title}</dt>
      <dd className="max-w-[60ch] text-[16px] text-ink-soft desk:col-span-8">
        {text}
        {link ? (
          <>
            {" "}
            <Link
              href={link.href}
              className="-my-2.5 inline-block py-2.5 font-semibold text-ink underline decoration-field underline-offset-4 hover:text-action-text hover:decoration-current"
            >
              {link.label}
            </Link>
          </>
        ) : null}
      </dd>
    </div>
  );
}

/** « Ce que j'ai bâti » : un registre (filet fort en haut et en bas, filets fins entre les lignes). */
export function Parcours() {
  return (
    <Section labelledBy="h-path">
      <SectionHead
        id="h-path"
        title="Ce que j’ai bâti"
        lede="Une entreprise enregistrée, une boutique ouverte au public, une application en service et des outils réalisés en ligne."
      />
      <dl className="mt-9 border-y-2 border-ink">
        {ENTRIES.map((entry) => (
          <Row key={entry.title} {...entry} />
        ))}
      </dl>
    </Section>
  );
}
