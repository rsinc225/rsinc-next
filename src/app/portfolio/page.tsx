import type { Metadata } from "next";
import { OtherProjects } from "@/components/sections/portfolio/OtherProjects";
import { PortfolioHead } from "@/components/sections/portfolio/PortfolioHead";
import { RsincPlusSheet } from "@/components/sections/portfolio/RsincPlusSheet";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

const TITLE = "Portfolio — RSINC+ et autres réalisations — RSINC Digital";
const DESCRIPTION =
  "Une application en service, des outils en ligne, une contribution open source. Chaque projet avec son état réel : RSINC+, DAFlow, jyserai, PostFlow.io, Grahik.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.portfolio,
  ogImage: { url: "/og/portfolio.jpg", alt: "RSINC Digital, portfolio" },
});

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHead />
      <RsincPlusSheet />
      <OtherProjects />
    </>
  );
}
