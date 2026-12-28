import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumb, graph } from "@/lib/structured-data";
import { LegalPage } from "@/components/legal/LegalPage";
import { APP_DOCUMENTS_LABEL, APP_INTRO } from "@/content/legal-texts";
import { readAppDocument } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Confidentialité de l’application RSINC+ | RSINC Digital",
  description: "Politique de confidentialité de l’application mobile RSINC+ : données personnelles, durées de conservation, droits, cookies et traceurs.",
  path: ROUTES.appPrivacy,
});

export default function AppPrivacyPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumb("Confidentialité RSINC+", ROUTES.appPrivacy))} />
      <LegalPage document={readAppDocument("privacy")} eyebrow={APP_DOCUMENTS_LABEL} intro={APP_INTRO} />
    </>
  );
}
