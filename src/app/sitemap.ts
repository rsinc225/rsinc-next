import { MetadataRoute } from "next";
import { ROUTES, SITE } from "@/lib/site";

export const dynamic = "force-static";

/** Date de la dernière modification de contenu : à changer à la main quand une page change (jamais la date du build). */
const UPDATED = "2026-12-28";

/** Plan du site : une entrée par page du site (adresses avec barre finale, comme l'export statique). */
const PAGES: readonly { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number; lastModified: string }[] = [
  { path: ROUTES.home, changeFrequency: "monthly", priority: 1, lastModified: UPDATED },
  { path: ROUTES.services, changeFrequency: "weekly", priority: 0.8, lastModified: UPDATED },
  { path: ROUTES.portfolio, changeFrequency: "weekly", priority: 0.8, lastModified: UPDATED },
  { path: ROUTES.about, changeFrequency: "monthly", priority: 0.5, lastModified: UPDATED },
  { path: ROUTES.contact, changeFrequency: "monthly", priority: 0.8, lastModified: UPDATED },
  { path: ROUTES.legal, changeFrequency: "yearly", priority: 0.2, lastModified: UPDATED },
  { path: ROUTES.privacy, changeFrequency: "yearly", priority: 0.2, lastModified: UPDATED },
  { path: ROUTES.appPrivacy, changeFrequency: "yearly", priority: 0.2, lastModified: UPDATED },
  { path: ROUTES.appTerms, changeFrequency: "yearly", priority: 0.2, lastModified: UPDATED },
  { path: ROUTES.appLegal, changeFrequency: "yearly", priority: 0.2, lastModified: UPDATED },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, changeFrequency, priority, lastModified }) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
