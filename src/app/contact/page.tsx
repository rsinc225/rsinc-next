import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumb, graph } from "@/lib/structured-data";
import { DirectContact } from "@/components/sections/contact/DirectContact";
import { PageHead } from "@/components/sections/contact/PageHead";
import { QuoteForm } from "@/components/sections/contact/QuoteForm";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES, SITE } from "@/lib/site";

const TITLE = "Devis application mobile et site web, Abidjan | RSINC";
const DESCRIPTION =
  `Demandez un devis à RSINC pour une application Android, un site web ou le paiement Mobile Money à Abidjan. ${SITE.freeQuote}, réponse ${SITE.responseTime}.`;

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.contact,
  ogImage: { url: "/og/contact.jpg", alt: "RSINC Digital, demander un devis" },
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumb("Contact", ROUTES.contact))} />
      <PageHead />
      <Section pad="none" className="pb-24" wrapClassName="contact-grid g12 grid gap-14">
        <QuoteForm />
        <DirectContact />
      </Section>
    </>
  );
}
