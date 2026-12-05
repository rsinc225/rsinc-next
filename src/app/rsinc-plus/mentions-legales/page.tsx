import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { APP_DOCUMENTS_LABEL, APP_INTRO } from "@/content/legal-texts";
import { readAppDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales de l’application RSINC+ — RSINC Digital",
  description: "Mentions légales de l’application mobile RSINC+ : éditeur, responsable de la publication, hébergeur, propriété intellectuelle.",
  path: ROUTES.appLegal,
});

export default function AppLegalNoticePage() {
  return <LegalPage document={readAppDocument("legalNotice")} eyebrow={APP_DOCUMENTS_LABEL} intro={APP_INTRO} />;
}
