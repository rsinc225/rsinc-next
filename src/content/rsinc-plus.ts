import type { ReceiptItem } from "@/components/ui/ReceiptList";
import type { Tool } from "@/components/ui/ToolLogo";
import type { ScreenId } from "@/lib/screens";
import { SITE } from "@/lib/site";

/**
 * Faits sur RSINC+ et contenu de sa fiche : textes de la maquette, mot pour mot, sauf les mots de l'application
 * (« Devis gratuit », « Réponse sous 24 h »). Chaque fait n'est écrit qu'ici ; l'accueil, le portfolio et les
 * savoir-faire (src/content/expertise.ts) le lisent.
 */
export const RSINC_PLUS_FACTS = {
  platform: "Android, sur Google Play",
  downloads: "500+",
  topUpOperators: "Mobile Money : Wave, Orange",
  builtBy: "moi-même",
} as const;

/** Les quatre lignes communes aux deux reçus, plus une ligne propre à chacun (placée en quatrième). */
function receipt(own: ReceiptItem): readonly ReceiptItem[] {
  return [
    { label: "Plateforme", value: RSINC_PLUS_FACTS.platform },
    { label: "Téléchargements", value: RSINC_PLUS_FACTS.downloads },
    { label: "Recharge du solde", value: RSINC_PLUS_FACTS.topUpOperators },
    own,
    { label: "Construit et exploité par", value: RSINC_PLUS_FACTS.builtBy },
  ];
}

/** Reçu de l'accueil (bandeau sombre) */
export const HOME_FACTS = receipt({ label: "Services", value: "Canal+, CanalBox, livre de caisse, informatique" });

/** Reçu de la fiche du portfolio */
export const RECEIPT = receipt({ label: "Conçue pour", value: "les connexions faibles" });

export const FEATURES: readonly { title: string; text: string }[] = [
  { title: "Canal+", text: "Souscrire, renouveler, modifier sa formule." },
  { title: "CanalBox", text: "Retrouver l’abonnement par numéro de box, d’abonnement, de compte ou de téléphone, puis réabonner." },
  { title: "Électricité prépayée", text: "Affichée sur l’écran d’accueil de l’app, indisponible pour le moment." },
  { title: "Livre de caisse", text: "Entrées, sorties, totaux et export du journal." },
  { title: "Informatique", text: `Packs, formations et ${SITE.freeQuote.toLowerCase()} sur mesure ; réponse ${SITE.responseTime}.` },
  { title: "Revendeurs", text: "Un espace dans l’app et un portail web : ventes, recharges, gains. Le titulaire invite ses agents et choisit leurs services ; ils vendent avec le solde de la société." },
  { title: "Historique", text: "Chaque opération garde son statut, avec recherche et filtres." },
];

export type Flow = {
  /** Ancre de la section (seul le premier parcours en porte une : #parcours) */
  id?: string;
  title: string;
  intro: string;
  /** Rangée de trois téléphones : celui du milieu est relevé dès 1140 px */
  three?: boolean;
  /** Nom accessible de la rangée (elle défile au clavier) */
  railLabel: string;
  /** Écrans de la rangée : légende et image viennent de src/lib/screens.ts */
  screens: readonly ScreenId[];
};

export const FLOWS: readonly Flow[] = [
  {
    id: "parcours",
    title: "Voir son solde, choisir un service",
    intro:
      "L’accueil montre le solde rechargé, le bouton Recharger et les services ; l’espace Canal+ regroupe réabonnement, modification, réactivation et transactions récentes.",
    railLabel: "Accueil et espace Canal+ : deux écrans",
    screens: ["accueil", "espace-canal"],
  },
  {
    title: "Recharger son solde, puis payer",
    intro:
      "On recharge son solde par Mobile Money, Wave ou Orange, puis on paie un service avec ce solde. Les deux premiers écrans montrent la recharge ; le troisième, le récapitulatif d’un réabonnement avant de payer.",
    three: true,
    railLabel: "Recharger son solde puis payer : trois écrans",
    screens: ["recharge-vide", "recharge-remplie", "recapitulatif"],
  },
  {
    title: "Revendre, avec son équipe",
    intro:
      "Le revendeur voit son solde et ses commissions, puis retrouve l’abonnement CanalBox d’un client avant de le réabonner. Le titulaire invite ses agents, qui vendent avec le solde de la société.",
    three: true,
    railLabel: "Espace partenaire, recherche CanalBox et équipe : trois écrans",
    screens: ["espace-partenaire", "recherche-canalbox", "mon-equipe"],
  },
  {
    title: "Suivre son compte",
    intro: "Chaque opération garde son statut. Le profil rassemble recharges, points, parrainage et compte.",
    railLabel: "Historique et profil : deux écrans",
    screens: ["historique", "profil"],
  },
  {
    title: "Livre de caisse et informatique",
    intro: `Le livre de caisse, accessible aussi depuis l’ordinateur ; l’informatique, avec ${SITE.freeQuote.toLowerCase()} et réponse ${SITE.responseTime}.`,
    railLabel: "Livre de caisse et informatique : deux écrans",
    screens: ["livre-de-caisse", "informatique"],
  },
];

export const TOOLS: readonly Tool[] = [
  { name: "Flutter", logo: { src: "/logos/flutter.svg" } },
  { name: "Node.js", logo: { src: "/logos/node.png" } },
  { name: "Prisma", logo: { src: "/logos/prisma.png", invert: true } },
  { name: "PostgreSQL", logo: { src: "/logos/postgresql.svg" } },
  { name: "Redis" },
];
