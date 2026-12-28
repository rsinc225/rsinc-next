import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { appNode, graph, videoNode } from "@/lib/structured-data";
import { ExpertiseRegistry } from "@/components/sections/accueil/ExpertiseRegistry";
import { Founder } from "@/components/sections/accueil/Founder";
import { Hero } from "@/components/sections/accueil/Hero";
import { OtherWorks } from "@/components/sections/accueil/OtherWorks";
import { RsincPlusBand } from "@/components/sections/accueil/RsincPlusBand";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

const TITLE = "Application mobile et site web à Abidjan | RSINC Digital";
const DESCRIPTION =
  "RSINC crée à Abidjan des applications Android, des sites web et le paiement Mobile Money (Wave, Orange) pour les commerçants et PME de Côte d’Ivoire.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.home,
  ogImage: { url: "/og/home.jpg", alt: "RSINC Digital" },
});

export default function Home() {
  return (
    <>
      <JsonLd data={graph(appNode(), videoNode())} />
      <Hero />
      <ExpertiseRegistry />
      <RsincPlusBand />
      <OtherWorks />
      <Founder />
    </>
  );
}
