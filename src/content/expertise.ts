import { RSINC_PLUS_FACTS } from "@/content/rsinc-plus";
import { ROUTES } from "@/lib/site";

/**
 * Les savoir-faire du registre : UNE seule liste, lue par l'accueil (six lignes) et par Services (dix lignes, en trois chapitres).
 * Textes de la maquette, mot pour mot. La preuve est une suite de morceaux : du texte, ou un lien vers le projet concerné.
 * La boutique (x11) est traitée à part, sur Services.
 */

export type ProofPart = string | { text: string; href: string };

export type ExpertiseId = "x1" | "x2" | "x3" | "x4" | "x5" | "x6" | "x7" | "x8" | "x9" | "x10";

export type Expertise = {
  id: ExpertiseId;
  title: string;
  proof: readonly ProofPart[];
  forYou: string;
};

const RSINC_PLUS = `${ROUTES.portfolio}#rsinc-plus`;
const PARCOURS = `${ROUTES.portfolio}#parcours`;
const DAFLOW = `${ROUTES.portfolio}#daflow`;
const JYSERAI = `${ROUTES.portfolio}#jyserai`;

const rsincPlus = { text: "RSINC+", href: RSINC_PLUS } as const;

export const EXPERTISE: readonly Expertise[] = [
  {
    id: "x1",
    title: "Votre application Android",
    proof: [rsincPlus, ` est publiée sur Google Play : ${RSINC_PLUS_FACTS.downloads} téléchargements.`],
    forYou: "Une application à votre nom, publiée sur Google Play, pensée pour les connexions faibles.",
  },
  {
    id: "x2",
    title: "Paiement Mobile Money pour vos clients",
    proof: [
      "Dans ",
      { text: "RSINC+", href: PARCOURS },
      ", on recharge son solde en Mobile Money, puis on paie avec le solde. Chaque opération reste dans l’historique.",
    ],
    forYou: "Vos clients rechargent et paient depuis leur téléphone, et retrouvent chaque opération.",
  },
  {
    id: "x3",
    title: "Vente de services en ligne",
    proof: [rsincPlus, " vend déjà des abonnements Canal+ et CanalBox, et des services informatiques."],
    forYou: "Vendre un abonnement ou une prestation en quelques écrans.",
  },
  {
    id: "x4",
    title: "Réseau de revendeurs",
    proof: [
      rsincPlus,
      " a un espace pour ses revendeurs, dans l’application et sur un portail web, avec leurs ventes, leurs recharges et leurs gains.",
    ],
    forYou: "Un espace pour vos revendeurs : leurs ventes, leurs recharges, leurs gains.",
  },
  {
    id: "x5",
    title: "Tableau de bord de votre activité",
    proof: [rsincPlus, " a son espace d’administration : utilisateurs, transactions, statistiques et promotions."],
    forYou: "Suivre votre activité au quotidien, au même endroit.",
  },
  {
    id: "x6",
    title: "Outils de gestion pour commerçants",
    proof: [rsincPlus, " inclut un livre de caisse avec export du journal."],
    forYou: "Un livre de caisse avec export, pour suivre vos entrées et sorties.",
  },
  {
    id: "x7",
    title: "Sécurité et protection des données",
    proof: [rsincPlus, " protège les comptes de ses utilisateurs et publie ses pages légales : mentions légales, CGU et confidentialité."],
    forYou: "Des comptes protégés, et vos pages légales publiées dès le départ.",
  },
  {
    id: "x8",
    title: "Mise en ligne et suivi de votre service",
    proof: ["Je mets ", rsincPlus, " en ligne et je l’exploite moi-même, avec des sauvegardes et des mises à jour contrôlées."],
    forYou: "Votre service en ligne, sauvegardé, mis à jour avec soin.",
  },
  {
    id: "x9",
    title: "Sites web et espaces en ligne",
    proof: [
      "Ce site, le portail web des revendeurs RSINC+, ",
      { text: "DAFlow", href: DAFLOW },
      " et la page d’événement ",
      { text: "jyserai", href: JYSERAI },
      ".",
    ],
    forYou: "Un site ou un espace client rapide, lisible sur téléphone.",
  },
  {
    id: "x10",
    title: "Tâches répétitives automatisées",
    proof: [{ text: "DAFlow", href: DAFLOW }, " programme à l’avance les relances d’abonnement."],
    forYou: "Moins de saisie à la main, moins d’erreurs.",
  },
];

export function expertiseById(id: ExpertiseId): Expertise {
  const item = EXPERTISE.find((entry) => entry.id === id);
  if (!item) throw new Error(`Savoir-faire inconnu : ${id}`);
  return item;
}
