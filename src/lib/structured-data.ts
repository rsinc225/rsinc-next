import { PORTRAITS } from "@/components/shared/ProfilePhoto";
import { VIDEO } from "@/content/video";
import { EXPERTISE } from "@/content/expertise";
import { FAQ } from "@/content/faq";
import { RSINC_PLUS_FACTS } from "@/content/rsinc-plus";
import { COMPANY, ROUTES, SITE } from "@/lib/site";

/** Toutes les données structurées (schema.org) du site. Les nœuds se référencent par des @id stables. */
type Node = { "@type": string | readonly string[]; "@id"?: string; [key: string]: unknown };
export type Graph = { "@context": "https://schema.org"; "@graph": Node[] };

const abs = (path: string) => `${SITE.url}${path}`;
const ORG = abs("/#organization");
const FOUNDER = abs("/#founder");
const APP = abs("/#rsinc-plus");
const AREA = { "@type": "Country", name: "Côte d’Ivoire" };

export const graph = (...nodes: Node[]): Graph => ({ "@context": "https://schema.org", "@graph": nodes });

export function siteGraph(): Graph {
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.replace(/\D/g, "");
  return graph(
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG,
      name: SITE.name,
      legalName: COMPANY.name,
      alternateName: "RSINC",
      url: abs("/"),
      logo: abs("/icons/icon-512.png"),
      image: abs("/og/home.jpg"),
      email: SITE.email,
      ...(phone ? { telephone: `+${phone}` } : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: "Port-Bouët, Adjoufou Casier Belleville",
        addressLocality: COMPANY.city,
        addressCountry: "CI",
      },
      areaServed: AREA,
      founder: { "@id": FOUNDER },
      taxID: COMPANY.taxId,
      identifier: { "@type": "PropertyValue", propertyID: "RCCM", value: COMPANY.rccm },
      sameAs: [SITE.facebookUrl],
    },
    {
      "@type": "Person",
      "@id": FOUNDER,
      name: "N’douba Assemien Martial",
      jobTitle: "Fondateur et développeur",
      image: abs(PORTRAITS.martial.src),
      worksFor: { "@id": ORG },
      sameAs: [SITE.linkedinUrl],
    },
    { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: SITE.name, inLanguage: "fr", publisher: { "@id": ORG } },
  );
}

export function breadcrumb(name: string, path: string): Node {
  const items = [{ name: "Accueil", path: ROUTES.home }, { name, path }];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(path)}#breadcrumb`,
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(item.path) })),
  };
}

export const appNode = (): Node => ({
  "@type": "MobileApplication",
  "@id": APP,
  name: "RSINC+",
  description: "Application Android : solde rechargé en Mobile Money (Wave, Orange), Canal+, CanalBox, livre de caisse.",
  operatingSystem: "Android",
  applicationCategory: "BusinessApplication",
  inLanguage: "fr",
  installUrl: SITE.playStoreUrl,
  publisher: { "@id": ORG },
  featureList: `${RSINC_PLUS_FACTS.topUpOperators}, réabonnement Canal+ et CanalBox, livre de caisse`,
});

export const videoNode = (): Node => ({
  "@type": "VideoObject",
  "@id": abs(`${VIDEO.src}#video`),
  name: "RSINC+ en vidéo",
  description: "Présentation de RSINC+ : réabonnements Canal+ et CanalBox, livre de caisse, compte partenaire.",
  contentUrl: abs(VIDEO.src),
  thumbnailUrl: abs(VIDEO.poster),
  uploadDate: "2026-12-28",
  duration: "PT41S",
  inLanguage: "fr",
  transcript: VIDEO.transcript,
  publisher: { "@id": ORG },
});

export const serviceNodes = (): Node[] =>
  EXPERTISE.map((item) => ({
    "@type": "Service",
    "@id": `${abs(ROUTES.services)}#${item.id}`,
    name: item.title,
    description: item.forYou,
    provider: { "@id": ORG },
    areaServed: AREA,
  }));

export const faqNode = (): Node => ({
  "@type": "FAQPage",
  "@id": `${abs(ROUTES.services)}#questions`,
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});
