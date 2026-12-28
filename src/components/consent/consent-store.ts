import { clearGoogleCookies, loadGtm, readConsent, writeConsent, type ConsentChoice } from "@/lib/consent";

/**
 * État du consentement, partagé entre le bandeau et le lien « Gérer les cookies » du pied de page
 * (lu par useSyncExternalStore). Hors React : aucun fournisseur à monter.
 */
export type ConsentState = {
  /** false tant que le stockage n'a pas été lu (rendu serveur et première peinture : aucun bandeau) */
  ready: boolean;
  choice: ConsentChoice | null;
  /** Bandeau rouvert depuis « Gérer les cookies » */
  panelOpen: boolean;
  /** Stockage indisponible : le bandeau est fermé jusqu'au prochain chargement de page, rien n'est chargé */
  dismissed: boolean;
  /** Phrase annoncée par la zone aria-live après un choix */
  announcement: string;
};

const INITIAL: ConsentState = { ready: false, choice: null, panelOpen: false, dismissed: false, announcement: "" };

let state: ConsentState = INITIAL;
const listeners = new Set<() => void>();

function update(next: Partial<ConsentState>): void {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getSnapshot = (): ConsentState => state;
export const getServerSnapshot = (): ConsentState => INITIAL;

export function isBannerVisible(current: ConsentState): boolean {
  return current.ready && (current.panelOpen || (current.choice === null && !current.dismissed));
}

/**
 * Lit le choix mémorisé (une fois, côté navigateur) ; GTM ne se charge que si le choix est « accepté ».
 * Sans choix valable (jamais choisi, choix expiré après 6 mois, stockage vidé), les cookies Google restants sont effacés.
 */
export function initConsent(): void {
  if (state.ready) return;
  const choice = readConsent();
  update({ ready: true, choice });
  if (choice === "accepted") loadGtm();
  else clearGoogleCookies();
}

export function openConsent(): void {
  update({ panelOpen: true });
}

export function clearAnnouncement(): void {
  update({ announcement: "" });
}

export function chooseConsent(choice: ConsentChoice): void {
  const previous = state.choice;
  const wasReopened = state.panelOpen;
  const saved = writeConsent(choice);

  if (saved && choice === "accepted") loadGtm();
  // GTM ne se décharge pas : passer d'accepté à refusé efface les cookies Google déjà posés, puis recharge la page.
  // Tout refus efface les cookies Google, même si le choix précédent a expiré ou si le stockage a été vidé (previous === null).
  // Le rechargement n'est utile que si GTM tournait dans cette page.
  if (saved && choice === "refused") {
    clearGoogleCookies();
    if (previous === "accepted") {
      window.location.reload();
      return;
    }
  }

  update({
    choice: saved ? choice : previous,
    panelOpen: false,
    dismissed: !saved,
    announcement: saved
      ? "Préférence enregistrée."
      : "Choix non enregistré : votre navigateur bloque le stockage. Rien n’est chargé.",
  });
  if (wasReopened) document.getElementById("cookie-settings")?.focus();
}
