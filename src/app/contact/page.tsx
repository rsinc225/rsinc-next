import type { Metadata } from "next";
import { DirectContact } from "@/components/sections/contact/DirectContact";
import { PageHead } from "@/components/sections/contact/PageHead";
import { QuoteForm } from "@/components/sections/contact/QuoteForm";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES, SITE } from "@/lib/site";

const TITLE = "Demander un devis — RSINC Digital";
const DESCRIPTION = `Décrivez votre projet en quelques lignes. ${SITE.freeQuote}. Réponse ${SITE.responseTime}.`;

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.contact,
  ogImage: { url: "/og/contact.jpg", alt: "RSINC Digital, demander un devis" },
});

export default function ContactPage() {
  return (
    <>
      <PageHead />
      <Section pad="none" className="pb-24" wrapClassName="g12 grid gap-14">
        <QuoteForm />
        <DirectContact />
      </Section>
    </>
  );
}
