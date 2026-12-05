import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { LEGAL_INTRO, SITE_NOTICE } from "@/content/legal-site";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales — RSINC Digital",
  description:
    "Mentions légales de Rehoboth Sther Inc. (RSINC), éditeur de l’application RSINC+ et du site rsincdigital.online : éditeur, hébergement, droit applicable.",
  path: ROUTES.legal,
});

export default function MentionsLegalesPage() {
  return <LegalPage document="legalNotice" intro={LEGAL_INTRO.legalNotice} notice={SITE_NOTICE.legalNotice} />;
}
