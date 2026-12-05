import { MetadataRoute } from "next";
import { ROUTES, SITE } from "@/lib/site";

export const dynamic = "force-static";

/** Plan du site : une entrée par page du site (adresses avec barre finale, comme l'export statique). */
const PAGES: readonly { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: ROUTES.home, changeFrequency: "monthly", priority: 1 },
  { path: ROUTES.services, changeFrequency: "weekly", priority: 0.8 },
  { path: ROUTES.portfolio, changeFrequency: "weekly", priority: 0.8 },
  { path: ROUTES.about, changeFrequency: "monthly", priority: 0.5 },
  { path: ROUTES.contact, changeFrequency: "monthly", priority: 0.8 },
  { path: ROUTES.legal, changeFrequency: "yearly", priority: 0.2 },
  { path: ROUTES.privacy, changeFrequency: "yearly", priority: 0.2 },
  { path: ROUTES.appPrivacy, changeFrequency: "yearly", priority: 0.2 },
  { path: ROUTES.appTerms, changeFrequency: "yearly", priority: 0.2 },
  { path: ROUTES.appLegal, changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, changeFrequency, priority }) => ({
    url: path === ROUTES.home ? SITE.url : `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
