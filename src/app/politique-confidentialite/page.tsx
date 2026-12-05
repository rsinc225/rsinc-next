import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { LEGAL_INTRO, SITE_NOTICE } from "@/content/legal-site";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité — RSINC Digital",
  description:
    "Politique de confidentialité de l’application RSINC+ et informations propres au site rsincdigital.online : données personnelles, durées de conservation, droits, cookies.",
  path: ROUTES.privacy,
});

export default function PolitiqueConfidentialitePage() {
  return <LegalPage document="privacy" intro={LEGAL_INTRO.privacy} notice={SITE_NOTICE.privacy} />;
}
