import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/a-propos/AboutHero";
import { BoutiqueBand } from "@/components/sections/a-propos/BoutiqueBand";
import { Parcours } from "@/components/sections/a-propos/Parcours";
import { Team } from "@/components/sections/a-propos/Team";
import { ToolsAndLegal } from "@/components/sections/a-propos/ToolsAndLegal";
import { pageMetadata } from "@/lib/metadata";
import { COMPANY, ROUTES } from "@/lib/site";

const TITLE = "À propos — N’douba Assemien Martial, la boutique de Port-Bouët — RSINC Digital";
const DESCRIPTION =
  `Je suis N’douba Assemien Martial, fondateur et développeur de ${COMPANY.name}, à Abidjan. Pas d’intermédiaire : vous parlez à celui qui conçoit, code et met en ligne votre projet.`;

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.about,
  ogImage: { url: "/og/about.jpg", alt: "RSINC Digital, à propos" },
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Parcours />
      <Team />
      <BoutiqueBand />
      <ToolsAndLegal />
    </>
  );
}
