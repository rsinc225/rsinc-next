/** Liens, coordonnées et navigation du site. Source unique : aucune page ne recopie ces valeurs. */

export const SITE = {
  name: "RSINC Digital",
  url: "https://rsincdigital.online",
  email: "contact@rsincdigital.online",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.rsinc.rsinc_canalplus",
  facebookUrl: "https://www.facebook.com/share/17nr1gf1mJ/",
  linkedinUrl: "https://www.linkedin.com/in/assemien-ines-martial-d-n-douba-087482377/",
  /** Promesse de réponse : reprend les mots de l'application (écran Informatique). Une seule source pour tout le site. */
  responseTime: "sous 24 h",
  /** Mots de l'application, affichés près de « Demander un devis ». */
  freeQuote: "Devis gratuit",
} as const;

/**
 * Identité de l'entreprise : une seule source pour le pied de page, l'accueil, À propos, Services, Contact et les données structurées.
 * Ces informations sont publiques (documents légaux de l'application RSINC+). Le numéro de téléphone n'est PAS ici :
 * il ne vient que de NEXT_PUBLIC_CONTACT_PHONE pour les liens WhatsApp ; seuls les documents de l'application (src/content/legal/, pages /rsinc-plus/) contiennent le numéro de l'éditeur.
 */
export const COMPANY = {
  /** Raison sociale : la graphie des documents légaux et du RCCM */
  name: "Rehoboth Sther Inc.",
  legalForm: "SARL",
  rccm: "CI-ABJ-03-2024-B13-01933",
  taxId: "2400695Y",
  taxRegime: "Réel normal",
  capital: "1 000 000 FCFA",
  district: "Port-Bouët Adjoufou",
  city: "Abidjan",
  country: "Côte d’Ivoire",
  /** Adresse de la boutique, telle qu'écrite sur Services, À propos et Contact */
  boutiqueAddress: "Port-Bouët, Adjoufou Casier Belleville, Abidjan",
} as const;

/** Routes du site (export statique avec barre finale). Les pages de la refonte vivent à ces adresses. */
export const ROUTES = {
  home: "/",
  services: "/services/",
  portfolio: "/portfolio/",
  about: "/about/",
  boutique: "/about/#boutique",
  contact: "/contact/",
  legal: "/mentions-legales/",
  privacy: "/politique-confidentialite/",
  /** Documents de l'application RSINC+ (distincts des pages légales du site) */
  appPrivacy: "/rsinc-plus/confidentialite/",
  appTerms: "/rsinc-plus/cgu/",
  appLegal: "/rsinc-plus/mentions-legales/",
} as const;

export type NavLink = { label: string; href: string };

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Accueil", href: ROUTES.home },
  { label: "Services", href: ROUTES.services },
  { label: "Portfolio", href: ROUTES.portfolio },
  { label: "À propos", href: ROUTES.about },
  { label: "Boutique", href: ROUTES.boutique },
];

/** Vrai pour un lien qui sort du site (http, mailto, tel) : rendu en <a> plutôt qu'en <Link>. */
export const isExternal = (href: string): boolean => /^(https?:|mailto:|tel:)/.test(href);

/** Vrai si `pathname` est la page `href` (barre finale ignorée). Les liens avec ancre ne sont jamais « courants ». */
export function isCurrentPage(pathname: string | null, href: string): boolean {
  if (!pathname || href.includes("#")) return false;
  const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
  return clean(pathname) === clean(href);
}

/**
 * Numéro des LIENS WhatsApp : uniquement depuis NEXT_PUBLIC_CONTACT_PHONE (.env.local, jamais écrit en dur dans le code).
 * Il se retrouve dans le HTML exporté (variable NEXT_PUBLIC) : c'est voulu, le numéro est public. Les documents légaux copiés de
 * l'application (src/content/legal/) contiennent aussi le numéro de l'éditeur : c'est voulu aussi, ce sont ses mentions légales.
 * Retourne les chiffres seuls au format international, ou null si la variable est absente ou invalide.
 */
function whatsappDigits(): string | null {
  const raw = process.env.NEXT_PUBLIC_CONTACT_PHONE;
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

export function hasWhatsApp(): boolean {
  return whatsappDigits() !== null;
}

/** Lien WhatsApp (avec message prérempli facultatif), ou null : dans ce cas aucun bouton WhatsApp n'est rendu. */
export function whatsappUrl(message?: string): string | null {
  const digits = whatsappDigits();
  if (!digits) return null;
  return message ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : `https://wa.me/${digits}`;
}

export function mailtoUrl(subject?: string, body?: string): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${SITE.email}${params.length ? `?${params.join("&")}` : ""}`;
}
