/**
 * Écrans de l'application RSINC+ montrés sur le site : UNE seule liste.
 *
 * Captures réelles de l'app RSINC+ 2.8.6 et 2.8.8, publiées telles quelles, sans aucune retouche du contenu : décision de Ni-san du 05/12/2026
 * (y compris la capture du récapitulatif 1000893464, publiée telle quelle sur décision du propriétaire).
 * Où chaque écran apparaît n'est écrit qu'à un endroit : les parcours (src/content/rsinc-plus.ts) et les composants des pages.
 * Fichiers dans public/screens/, nommés d'après la capture d'origine, JPEG qualité 82, métadonnées retirées. Deux formats :
 *  - 720 x 1600 (rapport 9:20) : les captures 265535 à 265544 et 285998 ;
 *  - 720 x 1560 (rapport 9:19,5 déjà celui du cadre, sans recadrage) : les captures 1000893464 à 1000893466 et 1000914996 à 1000915006.
 * Le cadre du téléphone est en 9:19,5 : l'image le couvre et se recadre par le BAS (object-position: top), jamais par le haut.
 *
 * Remplacer un écran = déposer le fichier et mettre à jour l'entrée. Un fichier manquant fait échouer le build (toSlot) :
 * le site ne montre jamais un écran de remplacement.
 * Ce module lit le disque : à n'importer que depuis des composants serveur.
 * Marche à suivre complète : docs/captures-ecrans.md.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import { SITE } from "@/lib/site";

export type ScreenId =
  | "accueil"
  | "espace-canal"
  | "recharge-vide"
  | "recharge-remplie"
  | "recapitulatif"
  | "espace-partenaire"
  | "informatique"
  | "livre-de-caisse"
  | "historique"
  | "profil"
  | "recherche-canalbox"
  | "mon-equipe";

type ScreenDefinition = {
  /** Nom du fichier dans public/screens/ */
  file: string;
  /** Taille réelle du fichier, si elle diffère de SCREEN_IMAGE (déclarée à next/image) */
  image?: { width: number; height: number };
  /** Écran de l'application attendu sur la capture */
  expected: string;
  /** Texte alternatif de la capture */
  alt: string;
  /** Légende sous le téléphone, écrite une seule fois pour toutes les pages : intitulé en gras puis texte */
  caption: { title: string; text: string };
};

export type ScreenSlot = ScreenDefinition & { id: ScreenId };

/** Dimensions par défaut des fichiers de public/screens/ (rapport conservé) */
export const SCREEN_IMAGE = { width: 720, height: 1600 } as const;
/** Captures prises en 1080 x 2340 : rapport 9:19,5 du cadre */
const SCREEN_IMAGE_195 = { width: 720, height: 1560 } as const;

const DEFINITIONS: Record<ScreenId, ScreenDefinition> = {
  accueil: {
    file: "265535.jpg",
    expected: "Accueil connecté : solde rechargé, Mes points, Recharger, carte Livre de caisse, services Canal+ et CIE Prépayé (indisponible)",
    alt: "Accueil de l’application RSINC+ : solde rechargé de 415 000 F, boutons Mes points et Recharger, carte Livre de caisse (Caisse, tontine et dettes) avec le bouton Ouvrir ma caisse, services Canal+ et CIE Prépayé (indisponible).",
    caption: { title: "Accueil", text: "Solde, points, bouton Recharger, services." },
  },
  "espace-canal": {
    file: "1000914996.jpg",
    image: SCREEN_IMAGE_195,
    expected: "Espace Canal+ : réabonnement, modification, technicien (bientôt), réactivation, kits, code parental, astuces, transactions récentes",
    alt: "Espace Canal+ : carte Réabonnement (chaînes réactivées en environ 1 minute), Modification, Technicien (bientôt), Réactivation, Vente de kits, Code parental, Astuces, puis trois transactions récentes de réabonnement à 5 000 F, toutes réussies, et le bouton Besoin d’aide ? WhatsApp.",
    caption: { title: "Espace Canal+", text: "Réabonner, modifier, réactiver, transactions récentes." },
  },
  "recharge-vide": {
    file: "1000893465.jpg",
    image: SCREEN_IMAGE_195,
    expected: "Feuille « Recharger mon solde » vide : choix Wave ou Orange, numéro et montant à saisir, montants rapides, bouton grisé",
    alt: "Feuille « Recharger mon solde » dans RSINC+, au-dessus de l’accueil : solde rechargé de 405 000 F, choix de l’opérateur Wave (sélectionné) ou Orange, champs Numéro Wave à débiter et Montant à recharger vides, minimum 1 000 F, montants rapides de 5 000 F à 100 000 F, bouton grisé « Numéro à 10 chiffres requis » et mention « Paiement sécurisé · solde crédité en ~1 min ».",
    caption: { title: "Recharger son solde", text: "Wave ou Orange, numéro à débiter, montants rapides." },
  },
  "recharge-remplie": {
    file: "1000893466.jpg",
    image: SCREEN_IMAGE_195,
    expected: "Feuille « Recharger mon solde » remplie : numéro saisi, 50 000 F, frais opérateur 0 F, total débité, bouton Recharger 50 000 F",
    alt: "Feuille « Recharger mon solde » remplie : Wave sélectionné, numéro à débiter saisi, montant de 50 000 F, récapitulatif avec frais opérateur de 0 F pris en charge par RSINC et total débité de 50 000 F, bouton « Recharger 50 000 F » et mention « Paiement sécurisé · solde crédité en ~1 min ».",
    caption: { title: "Montant et frais", text: "Pour 50 000 F : frais opérateur 0 F, pris en charge par RSINC." },
  },
  recapitulatif: {
    file: "1000893464.jpg",
    image: SCREEN_IMAGE_195,
    expected: "Réabonnement, étape Récapitulatif : abonné, décodeur, téléphone, formule, durée, option, total à payer, bouton Payer",
    alt: "Réabonnement dans RSINC+, étape Récapitulatif, après Décodeur et Formule : « Tout est bon ? Vérifiez avant de payer. », avec l’abonné, le numéro de décodeur, le téléphone, la formule Access, la durée de 1 mois, l’option Aucune, le total à payer de 5 000 F et le bouton « Payer 5 000 F ».",
    caption: { title: "Récapitulatif avant de payer", text: "Abonné, décodeur, formule, durée, total à payer." },
  },
  "espace-partenaire": {
    file: "1000914999.jpg",
    image: SCREEN_IMAGE_195,
    expected: "Espace partenaire : solde et commissions, bouton Recharger, carte Canalbox « Réabonner la box d’un client », raccourcis",
    alt: "Espace partenaire de RSINC+ : solde partenaire de 262 000 F, dont 260 000 F de solde rechargé et 2 000 F de commissions, bouton Recharger, carte CanalBox « Réabonner la box d’un client » avec le bouton Réabonner, raccourcis Vendre un kit, Retirer et Statistiques.",
    caption: { title: "Espace partenaire", text: "Solde, commissions, réabonnement d’une box CanalBox." },
  },
  informatique: {
    file: "265544.jpg",
    expected: "Informatique : encadré « Un projet sur mesure ? », Devis gratuit, Réponse sous 24 h, packs et formations",
    alt: "Informatique dans RSINC+ : encadré « Un projet sur mesure ? Décrivez votre besoin, nous construisons la solution. Devis gratuit. » avec la mention Réponse sous 24 h et le bouton Demander un devis, lien Mes demandes, puis la liste Packs et formations avec leurs prix, dont le Pack Site Vitrine pour entreprise à 300 000 F.",
    caption: { title: "Informatique", text: `${SITE.freeQuote}, réponse ${SITE.responseTime}, packs et formations.` },
  },
  "livre-de-caisse": {
    file: "1000915006.jpg",
    image: SCREEN_IMAGE_195,
    expected: "Livre de caisse, écran d’un livre : solde, entrées et sorties, 7 derniers jours, outils Crédits, Stock, Tontine, Équipe",
    alt: "Livre de caisse de RSINC+, écran d’un livre : solde disponible à 0 F, synchronisé, entrées et sorties du jour, graphique des 7 derniers jours, outils Crédits, Stock, Tontine et Équipe, bouton Nouvelle écriture.",
    caption: { title: "Livre de caisse", text: "Solde, sept derniers jours, crédits, stock, tontine, équipe." },
  },
  historique: {
    file: "265542.jpg",
    expected: "Historique : recherche, filtres par service et par statut, réabonnements Canal+ réussis",
    alt: "Historique de RSINC+ : recherche, filtres par service (Tout, Canal+) et par statut (Tous statuts, Réussi), puis les réabonnements Canal+ d’hier à 5 000 F, tous au statut Réussi.",
    caption: { title: "Historique", text: "Recherche, filtres par service et par statut." },
  },
  profil: {
    file: "265537.jpg",
    expected: "Profil : recharges, points, filleuls, carte Parrainage, section Mon compte",
    alt: "Profil de RSINC+ : compte RSINC vérifié, 415 000 F de recharges, 0 point, 9 filleuls, carte Parrainage avec le code de parrainage et le bouton Inviter, section Mon compte avec Historique, Notifications et Modifier mes infos.",
    caption: { title: "Profil", text: "Recharges, points, parrainage, compte." },
  },
  "recherche-canalbox": {
    file: "285998.jpg",
    expected: "Réabonnement Canalbox, étape Abonné : recherche par numéro de box, d’abonnement, de compte ou de téléphone",
    alt: "Réabonnement CanalBox dans RSINC+, étape Abonné avant Offre et Paiement : champ « Votre numéro » vide, aide pour trouver le numéro de box, d’abonnement, de compte ou de téléphone, et bouton « Rechercher mon abonnement ».",
    caption: { title: "Retrouver l’abonnement", text: "Numéro de box, d’abonnement, de compte ou de téléphone." },
  },
  "mon-equipe": {
    file: "1000915001.jpg",
    image: SCREEN_IMAGE_195,
    expected: "Mon équipe sans agent : conditions à accepter, bouton « Inviter un agent », Invitations",
    alt: "Écran Mon équipe de RSINC+ : conditions de l’équipe à accepter, aucun agent pour le moment, explication (l’agent vend avec le solde de la société), bouton « Inviter un agent », choix des services de chaque agent et accès aux invitations.",
    caption: { title: "Mon équipe", text: "Inviter un agent et choisir ses services." },
  },
};

const SCREENS_DIR = path.join(process.cwd(), "public", "screens");

function toSlot(id: ScreenId, definition: ScreenDefinition): ScreenSlot {
  if (!existsSync(path.join(SCREENS_DIR, definition.file))) throw new Error(`Capture manquante : public/screens/${definition.file}`);
  return { ...definition, id };
}

export const SCREENS = Object.fromEntries(
  (Object.keys(DEFINITIONS) as ScreenId[]).map((id) => [id, toSlot(id, DEFINITIONS[id])]),
) as Record<ScreenId, ScreenSlot>;

export const screenSrc = (slot: ScreenSlot): string => `/screens/${slot.file}`;

/** Pied de légende sous les écrans. */
export const SCREENS_NOTE = "Captures de l’application";
export const SCREENS_DISCLAIMER =
  "versions 2.8.6 et 2.8.8. RSINC+ n’est pas une application officielle de CANAL+ ni de CanalBox. Les marques et logos appartiennent à leurs propriétaires respectifs.";
export const SCREENS_DISCLAIMER_EXTRA = "Service indépendant d’assistance et de facilitation de paiement.";
