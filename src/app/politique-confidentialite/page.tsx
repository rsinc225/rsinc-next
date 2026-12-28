import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumb, graph } from "@/lib/structured-data";
import { LegalPage } from "@/components/legal/LegalPage";
import { readSiteDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Confidentialité du site | RSINC Digital",
  description: "Confidentialité de rsincdigital.online : demande de devis, durée de conservation, cookies et Google Tag Manager avec votre accord, vos droits.",
  path: ROUTES.privacy,
});

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <JsonLd data={graph(breadcrumb("Politique de confidentialité", ROUTES.privacy))} />
      <LegalPage document={readSiteDocument("privacy")} />
    </>
  );
}
