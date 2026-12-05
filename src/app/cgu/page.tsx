import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { LEGAL_INTRO } from "@/content/legal-site";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Conditions générales d’utilisation et de vente — RSINC Digital",
  description: "Conditions générales d’utilisation et de vente (CGU/CGV) de l’application mobile RSINC+ et de ses services.",
  path: ROUTES.terms,
});

export default function CguPage() {
  return <LegalPage document="terms" intro={LEGAL_INTRO.terms} />;
}
