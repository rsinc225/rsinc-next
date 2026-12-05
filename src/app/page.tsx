import type { Metadata } from "next";
import { ExpertiseRegistry } from "@/components/sections/accueil/ExpertiseRegistry";
import { Founder } from "@/components/sections/accueil/Founder";
import { Hero } from "@/components/sections/accueil/Hero";
import { OtherWorks } from "@/components/sections/accueil/OtherWorks";
import { RsincPlusBand } from "@/components/sections/accueil/RsincPlusBand";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

const TITLE = "RSINC Digital — votre application, votre site ou votre outil de paiement, à Abidjan";
const DESCRIPTION =
  "Pour les commerçants et PME de Côte d’Ivoire : une application Android à votre nom, un site lisible sur téléphone, le paiement Mobile Money pour vos clients. Depuis Abidjan.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.home,
  ogImage: { url: "/og/home.jpg", alt: "RSINC Digital" },
});

export default function Home() {
  return (
    <>
      <Hero />
      <ExpertiseRegistry />
      <RsincPlusBand />
      <OtherWorks />
      <Founder />
    </>
  );
}
