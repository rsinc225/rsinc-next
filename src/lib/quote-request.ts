import { SITE, mailtoUrl, whatsappUrl } from "@/lib/site";

/**
 * Demande de devis : UNE seule fonction (submitQuoteRequest). Le site est statique, sans serveur :
 * la fonction valide la saisie puis ouvre WhatsApp (action principale) ou l'e-mail (lien secondaire) avec le message prérempli.
 * Aucun envoi à un service tiers, aucune confirmation « envoyée » : rien ne prouve l'envoi.
 * Le jour où un serveur existe, seul le corps de cette fonction change (envoi réel, statut « sent » à ajouter à QuoteOutcome).
 */

export const PROJECT_TYPES = [
  "Une application Android",
  "Un site web",
  "Le paiement Mobile Money",
  "Automatiser des tâches",
  "Autre chose",
] as const;

export type QuoteChannel = "whatsapp" | "email";

export type QuoteInput = {
  name: string;
  email: string;
  /** Une valeur de PROJECT_TYPES, ou vide */
  projectType: string;
  message: string;
};

export type QuoteField = keyof QuoteInput;
export type QuoteFieldErrors = Partial<Record<QuoteField, string>>;

export type QuoteOutcome =
  | { status: "invalid"; errors: QuoteFieldErrors }
  /** WhatsApp demandé mais NEXT_PUBLIC_CONTACT_PHONE est absente : proposer l'e-mail */
  | { status: "unavailable"; channel: "whatsapp" }
  /** Message ouvert dans WhatsApp ou dans l'application de messagerie ; `url` sert au bouton de secours (jamais à un href) */
  | { status: "ready"; channel: QuoteChannel; url: string };

/** Messages d'erreur : mot pour mot de la maquette. Nom et type de projet sont facultatifs. */
export const QUOTE_ERRORS = {
  email: "Indiquez une adresse e-mail valide, par exemple nom@exemple.com.",
  message: "Décrivez votre projet en quelques mots.",
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN_LENGTH = 10;

export function validateQuote(input: QuoteInput): QuoteFieldErrors {
  const errors: QuoteFieldErrors = {};
  if (!EMAIL_PATTERN.test(input.email.trim())) errors.email = QUOTE_ERRORS.email;
  if (input.message.trim().length < MESSAGE_MIN_LENGTH) errors.message = QUOTE_ERRORS.message;
  return errors;
}

export function quoteMessage(input: QuoteInput): string {
  const lines = ["Bonjour, je souhaite un devis."];
  if (input.name.trim()) lines.push(`Nom : ${input.name.trim()}`);
  lines.push(`E-mail : ${input.email.trim()}`);
  if (input.projectType) lines.push(`Projet : ${input.projectType}`);
  lines.push("", input.message.trim());
  return lines.join("\n");
}

/** Valide puis ouvre le canal choisi. À appeler depuis un clic (le navigateur bloque les ouvertures hors geste de l'utilisateur). */
export function submitQuoteRequest(input: QuoteInput, channel: QuoteChannel): QuoteOutcome {
  const errors = validateQuote(input);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const text = quoteMessage(input);
  const url = channel === "whatsapp" ? whatsappUrl(text) : mailtoUrl(`Demande de devis ${SITE.name}`, text);
  if (!url) return { status: "unavailable", channel: "whatsapp" };

  openQuoteChannel(channel, url);
  return { status: "ready", channel, url };
}

/**
 * Ouvre WhatsApp (nouvel onglet) ou l'application de messagerie. Le texte saisi par le visiteur n'est jamais écrit dans un
 * attribut href de la page : le lien de secours est un bouton qui rappelle cette fonction (sinon un outil de mesure
 * qui lit l'adresse des liens cliqués, comme Google Tag Manager, recevrait le message).
 */
export function openQuoteChannel(channel: QuoteChannel, url: string): void {
  if (channel === "whatsapp") window.open(url, "_blank", "noopener,noreferrer");
  else window.location.href = url;
}
