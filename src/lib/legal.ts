import { readFileSync } from "node:fs";
import path from "node:path";
import { ROUTES } from "@/lib/site";

/**
 * Deux familles de documents légaux, lues au build uniquement (composants serveur) :
 * - documents de l'APPLICATION RSINC+ : copies exactes (octet pour octet) des trois fichiers de rsinc_canalplus/assets/legal/
 *   (develop 3854232f), dans src/content/legal/. On ne les modifie jamais ici : le rendu réécrit les liens à l'affichage ;
 * - documents du SITE rsincdigital.online : Markdown propre au site, dans src/content/legal-site/.
 */

export type AppLegalKey = "privacy" | "terms" | "legalNotice";
export type SiteLegalKey = "legalNotice" | "privacy";

const APP_DIR = path.join(process.cwd(), "src", "content", "legal");
const SITE_DIR = path.join(process.cwd(), "src", "content", "legal-site");

const APP_FILES: Record<AppLegalKey, string> = {
  privacy: "privacy-policy.md",
  terms: "terms-of-use.md",
  legalNotice: "legal-notice.md",
};

const SITE_FILES: Record<SiteLegalKey, string> = {
  legalNotice: "mentions-legales.md",
  privacy: "politique-confidentialite.md",
};

/**
 * Dans l'application, les documents se renvoient les uns aux autres par nom de fichier : sur le site, ce sont les trois pages
 * « Application RSINC+ ». Une Map (et non un objet) : une cible comme « constructor » ou « __proto__ » ne résout jamais
 * vers une propriété héritée.
 */
const ROUTE_BY_FILE: ReadonlyMap<string, string> = new Map([
  [APP_FILES.privacy, ROUTES.appPrivacy],
  [APP_FILES.terms, ROUTES.appTerms],
  [APP_FILES.legalNotice, ROUTES.appLegal],
]);

/** Adresse d'un lien du document tel qu'affiché : lien relatif vers un autre document de l'application → page du site. */
export function rewriteLegalHref(href: string): string {
  const [target, ...fragment] = href.split("#");
  const route = ROUTE_BY_FILE.get(target.replace(/^\.\//, ""));
  return route ? [route, ...fragment].join("#") : href;
}

export type LegalDocumentSource = {
  /** En-tête du document : titre (h1), éditeur, version et date */
  header: string;
  /** Le reste du document, à partir de la première section */
  body: string;
};

/** Coupe un document avant la première section (« ## ») : l'ensemble gardé tel quel, seulement séparé en deux pour l'affichage. */
function readDocument(file: string): LegalDocumentSource {
  const text = readFileSync(file, "utf8");
  const split = text.search(/^## /m);
  if (split < 0) return { header: text, body: "" };
  return { header: text.slice(0, split), body: text.slice(split) };
}

export function readAppDocument(key: AppLegalKey): LegalDocumentSource {
  return readDocument(path.join(APP_DIR, APP_FILES[key]));
}

export function readSiteDocument(key: SiteLegalKey): LegalDocumentSource {
  return readDocument(path.join(SITE_DIR, SITE_FILES[key]));
}
