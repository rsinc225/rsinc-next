import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumb, graph } from "@/lib/structured-data";
import { AboutHero } from "@/components/sections/a-propos/AboutHero";
import { BoutiqueBand } from "@/components/sections/a-propos/BoutiqueBand";
import { Parcours } from "@/components/sections/a-propos/Parcours";
import { Team } from "@/components/sections/a-propos/Team";
import { ToolsAndLegal } from "@/components/sections/a-propos/ToolsAndLegal";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

const TITLE = "Développeur d’application mobile à Abidjan | RSINC Digital";
const DESCRIPTION =
  "N’douba Assemien Martial, fondateur de RSINC, conçoit et code vos applications mobiles et sites web à Abidjan. Boutique à Port-Bouët.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.about,
  ogImage: { url: "/og/about.jpg", alt: "RSINC Digital, à propos" },
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumb("À propos", ROUTES.about))} />
      <AboutHero />
      <Parcours />
      <Team />
      <BoutiqueBand />
      <ToolsAndLegal />
    </>
  );
}
