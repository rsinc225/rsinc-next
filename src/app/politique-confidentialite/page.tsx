import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { readSiteDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité du site — RSINC Digital",
  description:
    "Politique de confidentialité du site rsincdigital.online : demande de devis, durée de conservation, cookies et Google Tag Manager (avec votre accord), vos droits.",
  path: ROUTES.privacy,
});

export default function PolitiqueConfidentialitePage() {
  return <LegalPage document={readSiteDocument("privacy")} />;
}
