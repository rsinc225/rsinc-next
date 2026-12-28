import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumb, graph } from "@/lib/structured-data";
import { LegalPage } from "@/components/legal/LegalPage";
import { readSiteDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales du site | RSINC Digital",
  description: "Mentions légales de rsincdigital.online : éditeur Rehoboth Sther Inc. (RSINC), hébergeur, contact, propriété intellectuelle, droit applicable.",
  path: ROUTES.legal,
});

export default function MentionsLegalesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumb("Mentions légales", ROUTES.legal))} />
      <LegalPage document={readSiteDocument("legalNotice")} />
    </>
  );
}
