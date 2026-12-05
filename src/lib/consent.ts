/**
 * Consentement aux cookies et à Google Tag Manager (GTM).
 * Règle : GTM n'est chargé qu'après un clic sur « Accepter ». Refus ou absence de choix : rien n'est chargé.
 * Le choix est gardé sur l'appareil (localStorage), pour une durée limitée ; chaque accès au stockage est protégé :
 * s'il est refusé par le navigateur, le choix n'est pas retenu et rien n'est chargé.
 */

export const GTM_ID = "GTM-KKVPPRKW";

export type ConsentChoice = "accepted" | "refused";

const STORAGE_KEY = "rsinc-consent";
const GTM_SCRIPT_ID = "gtm-script";

/** Durée de validité du choix : 6 mois, puis le bandeau revient (durée à confirmer par @compliance). */
export const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

type StoredConsent = { choice: ConsentChoice; at: number };

function isStoredConsent(value: unknown): value is StoredConsent {
  if (typeof value !== "object" || value === null) return false;
  const { choice, at } = value as Record<string, unknown>;
  return (choice === "accepted" || choice === "refused") && typeof at === "number";
}

/** Choix mémorisé et encore valable, sinon null (aucun choix, choix expiré, stockage indisponible ou illisible). */
export function readConsent(now: number = Date.now()): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const stored: unknown = JSON.parse(raw);
    if (!isStoredConsent(stored) || now - stored.at > CONSENT_MAX_AGE_MS) return null;
    return stored.choice;
  } catch {
    return null;
  }
}

/** Mémorise le choix. Retourne false si le navigateur refuse l'écriture : le choix n'est alors pas retenu. */
export function writeConsent(choice: ConsentChoice, now: number = Date.now()): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, at: now } satisfies StoredConsent));
    return true;
  } catch {
    return false;
  }
}

type WindowWithDataLayer = Window & { dataLayer?: unknown[] };

/** Injecte GTM une seule fois. À n'appeler qu'après un consentement explicite. */
export function loadGtm(): void {
  if (typeof document === "undefined" || document.getElementById(GTM_SCRIPT_ID)) return;
  const win: WindowWithDataLayer = window;
  win.dataLayer = win.dataLayer ?? [];
  win.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

/** Cookies posés par Google Analytics et Google Tag Manager (mesure d'audience, publicité) : _ga, _ga_<ID>, _gid, _gat, _gcl_*. */
const GOOGLE_COOKIE = /^(_ga|_gid|_gat|_gcl_)/;

/**
 * Supprime les cookies Google déjà déposés (retrait du consentement). Un cookie ne s'efface qu'avec les mêmes domaine et chemin
 * que ceux de sa création : on essaie donc l'hôte seul, puis chaque domaine parent (« .rsincdigital.online »).
 * Un cookie d'un autre domaine (ou HttpOnly) ne peut pas être supprimé d'ici.
 */
export function clearGoogleCookies(): void {
  if (typeof document === "undefined") return;
  const labels = window.location.hostname.split(".");
  const domains = ["", ...labels.slice(0, -1).map((_, i) => `.${labels.slice(i).join(".")}`)];
  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=")[0].trim();
    if (!GOOGLE_COOKIE.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
