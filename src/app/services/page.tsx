import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumb, faqNode, graph, serviceNodes } from "@/lib/structured-data";
import { Faq } from "@/components/sections/services/Faq";
import { BoutiqueBlock } from "@/components/sections/services/BoutiqueBlock";
import { ServicesHeader } from "@/components/sections/services/ServicesHeader";
import { ServicesRegistry } from "@/components/sections/services/ServicesRegistry";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

const TITLE = "Création de site web et app Android, Côte d’Ivoire | RSINC";
const DESCRIPTION =
  "Création de site web, application Android, paiement Mobile Money, livre de caisse et espace revendeurs : les services de RSINC à Abidjan.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.services,
  ogImage: { url: "/og/services.jpg", alt: "RSINC Digital, services" },
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumb("Services", ROUTES.services), ...serviceNodes(), faqNode())} />
      <ServicesHeader />
      <ServicesRegistry />
      <BoutiqueBlock />
      <Faq />
    </>
  );
}
