import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { readSiteDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales du site — RSINC Digital",
  description:
    "Mentions légales du site rsincdigital.online : éditeur Rehoboth Sther Inc. (RSINC), responsable de la publication, hébergeur, contact, propriété intellectuelle, droit applicable.",
  path: ROUTES.legal,
});

export default function MentionsLegalesPage() {
  return <LegalPage document={readSiteDocument("legalNotice")} />;
}
