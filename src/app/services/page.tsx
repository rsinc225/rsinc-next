import type { Metadata } from "next";
import { BoutiqueBlock } from "@/components/sections/services/BoutiqueBlock";
import { ServicesHeader } from "@/components/sections/services/ServicesHeader";
import { ServicesRegistry } from "@/components/sections/services/ServicesRegistry";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

const TITLE = "Services — ce que j’ai déjà construit, et ce que je peux faire pour vous — RSINC Digital";
const DESCRIPTION =
  "Chaque savoir-faire s’appuie sur quelque chose qui existe et qui tourne : l’application RSINC+, un projet du portfolio, ou la boutique de Port-Bouët.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.services,
  ogImage: { url: "/og/services.jpg", alt: "RSINC Digital, services" },
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHeader />
      <ServicesRegistry />
      <BoutiqueBlock />
    </>
  );
}
