import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { APP_DOCUMENTS_LABEL, APP_INTRO } from "@/content/legal-texts";
import { readAppDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "CGU et CGV de l’application RSINC+ — RSINC Digital",
  description: "Conditions générales d’utilisation et de vente (CGU/CGV) de l’application mobile RSINC+ et de ses services.",
  path: ROUTES.appTerms,
});

export default function AppTermsPage() {
  return <LegalPage document={readAppDocument("terms")} eyebrow={APP_DOCUMENTS_LABEL} intro={APP_INTRO} />;
}
