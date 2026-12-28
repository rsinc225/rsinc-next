/** Les cinq projets du portfolio : textes de la maquette, mot pour mot. UNE seule liste, lue par l'index, par « Autres réalisations » du portfolio et par l'accueil. */

export type ProjectStatus = { label: string; live: boolean };

const IN_SERVICE: ProjectStatus = { label: "En service", live: true };
const EVENT: ProjectStatus = { label: "Réalisé pour un événement", live: false };
const OPEN_SOURCE: ProjectStatus = { label: "Contribution open source", live: false };
const ALPHA: ProjectStatus = { label: "En alpha", live: false };

export type Project = {
  id: string;
  name: string;
  status: ProjectStatus;
  /** Une ligne, dans l'index du portfolio */
  summary: string;
  /** Présentation complète (« Autres réalisations ») : absente pour RSINC+, qui a sa propre fiche */
  text?: string;
  tech?: string;
  link?: { label: string; href: string };
};

/** Un projet présenté en entier dans « Autres réalisations » */
export type DetailedProject = Project & { text: string; tech: string };

export const PROJECTS: readonly Project[] = [
  {
    id: "rsinc-plus",
    name: "RSINC+",
    summary: "Application Android : solde rechargé en Mobile Money, Canal+, CanalBox, livre de caisse",
    status: IN_SERVICE,
  },
  {
    id: "daflow",
    name: "DAFlow",
    summary: "Outil en ligne de relance avant l’échéance d’un abonnement",
    status: IN_SERVICE,
    text: "Outil en ligne pour relancer ses clients avant l’échéance de leur abonnement : envoi de messages programmés, import de la liste des abonnés, suivi des relances.",
    tech: "Next.js · NestJS · PostgreSQL",
  },
  {
    id: "jyserai",
    name: "jyserai",
    summary: "Page d’événement avec envoi de photo et galerie souvenir",
    status: EVENT,
    text: "Page d’événement avec envoi de photo : les participants s’inscrivent, envoient leur photo et récupèrent leur image, avec une galerie souvenir.",
    tech: "Next.js · NestJS · PostgreSQL",
  },
  {
    id: "postflow",
    name: "PostFlow.io",
    summary: "Planification de publications sur plusieurs réseaux sociaux",
    status: OPEN_SOURCE,
    text: "Plateforme open source pour planifier et publier du contenu sur plusieurs réseaux sociaux depuis un seul tableau de bord. J’y contribue.",
    tech: "Next.js · TypeScript · Tailwind · Zustand",
    link: { label: "Voir sur GitHub", href: "https://github.com/Kether-Labs/PostFlow.io" },
  },
  {
    id: "grahik",
    name: "Grahik",
    summary: "Place de marché entre graphistes, imprimeries et clients",
    status: ALPHA,
    text: "Place de marché en Côte d’Ivoire reliant graphistes, imprimeries et clients, avec un tiers de confiance jusqu’à la validation de la livraison.",
    tech: "Flutter · NestJS",
    link: { label: "grahik.com", href: "https://grahik.com" },
  },
];

/** Les projets qui ont une présentation complète (tous sauf RSINC+). */
export const DETAILED_PROJECTS: readonly DetailedProject[] = PROJECTS.filter(
  (project): project is DetailedProject => project.text !== undefined && project.tech !== undefined,
);
