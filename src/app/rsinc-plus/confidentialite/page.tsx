import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { APP_DOCUMENTS_LABEL, APP_INTRO } from "@/content/legal-texts";
import { readAppDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité de l’application RSINC+ — RSINC Digital",
  description: "Politique de confidentialité de l’application mobile RSINC+ : données personnelles, durées de conservation, droits, cookies et traceurs.",
  path: ROUTES.appPrivacy,
});

export default function AppPrivacyPage() {
  return <LegalPage document={readAppDocument("privacy")} eyebrow={APP_DOCUMENTS_LABEL} intro={APP_INTRO} />;
}
