import { readFileSync } from "node:fs";
import path from "node:path";
import { ROUTES } from "@/lib/site";

/**
 * Documents légaux : copies exactes (octet pour octet) des trois fichiers de l'application RSINC+ (rsinc_canalplus/assets/legal/,
 * develop 3854232f), dans src/content/legal/. On ne les modifie jamais ici : le rendu réécrit les liens à l'affichage.
 * Module lu au build uniquement (composants serveur).
 */

export type LegalKey = "privacy" | "terms" | "legalNotice";

const LEGAL_DIR = path.join(process.cwd(), "src", "content", "legal");

const FILES: Record<LegalKey, string> = {
  privacy: "privacy-policy.md",
  terms: "terms-of-use.md",
  legalNotice: "legal-notice.md",
};

/**
 * Dans l'application, les documents se renvoient les uns aux autres par nom de fichier : sur le site, ce sont ces trois pages.
 * Une Map (et non un objet) : une cible comme « constructor » ou « __proto__ » ne résout jamais vers une propriété héritée.
 */
const ROUTE_BY_FILE: ReadonlyMap<string, string> = new Map([
  [FILES.privacy, ROUTES.privacy],
  [FILES.terms, ROUTES.terms],
  [FILES.legalNotice, ROUTES.legal],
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

/** Lit un document et le coupe avant la première section (« ## ») : l'ensemble gardé tel quel, seulement séparé en deux pour l'affichage. */
export function readLegalDocument(key: LegalKey): LegalDocumentSource {
  const text = readFileSync(path.join(LEGAL_DIR, FILES[key]), "utf8");
  const split = text.search(/^## /m);
  if (split < 0) return { header: text, body: "" };
  return { header: text.slice(0, split), body: text.slice(split) };
}
