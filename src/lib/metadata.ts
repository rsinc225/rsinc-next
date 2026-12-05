import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/** Langue des métadonnées de partage : la même sur tout le site (layout et pages). */
export const OG_LOCALE = "fr_FR";

/** Image de partage par défaut (pages sans visuel propre : pages légales, 404) */
const DEFAULT_OG_IMAGE = "/og-image.png";

type PageMetadataInput = {
  title: string;
  description: string;
  /** Adresse de la page (avec barre finale) : sert d'adresse canonique et d'adresse de partage */
  path: string;
  /** Visuel de partage 1200 x 630 ; absent : image par défaut du site */
  ogImage?: { url: string; alt: string };
};

/**
 * Métadonnées d'une page : titre complet (le modèle du layout n'est pas appliqué, aucun « | RSINC » ajouté),
 * description, adresse canonique et blocs openGraph / twitter. Une seule fonction pour toutes les pages.
 */
export function pageMetadata({ title, description, path, ogImage }: PageMetadataInput): Metadata {
  const image = ogImage ?? { url: DEFAULT_OG_IMAGE, alt: SITE.name };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title,
      description,
      siteName: SITE.name,
      locale: OG_LOCALE,
      images: [{ url: image.url, width: 1200, height: 630, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
