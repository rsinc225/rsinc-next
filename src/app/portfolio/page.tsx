import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { appNode, breadcrumb, graph, videoNode } from "@/lib/structured-data";
import { OtherProjects } from "@/components/sections/portfolio/OtherProjects";
import { PortfolioHead } from "@/components/sections/portfolio/PortfolioHead";
import { RsincPlusSheet } from "@/components/sections/portfolio/RsincPlusSheet";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/site";

const TITLE = "RSINC+ : réabonnement Canal+ et CanalBox | RSINC Digital";
const DESCRIPTION =
  "RSINC+, application Android de réabonnement Canal+ et CanalBox avec livre de caisse et recharge Wave ou Orange. Et les autres projets de RSINC.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.portfolio,
  ogImage: { url: "/og/portfolio.jpg", alt: "RSINC Digital, portfolio" },
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumb("Portfolio", ROUTES.portfolio), appNode(), videoNode())} />
      <PortfolioHead />
      <RsincPlusSheet />
      <OtherProjects />
    </>
  );
}
