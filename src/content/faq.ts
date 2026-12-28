import { COMPANY, SITE, hasWhatsApp } from "@/lib/site";

export type FaqItem = { question: string; answer: string };

/** Questions fréquentes : affichées sur Services et reprises dans les données structurées. Uniquement des faits déjà présents sur le site. */
export const FAQ: readonly FaqItem[] = [
  {
    question: "Que fait RSINC Digital ?",
    answer: `RSINC Digital, de l’entreprise ${COMPANY.name}, crée des applications Android, des sites web et des outils avec paiement Mobile Money pour les commerçants et PME de Côte d’Ivoire.`,
  },
  {
    question: "Où se trouve RSINC ?",
    answer: `RSINC est à Abidjan, en Côte d’Ivoire. Sa boutique est à l’adresse suivante : ${COMPANY.boutiqueAddress}.`,
  },
  {
    question: "Quels services propose RSINC ?",
    answer:
      "RSINC propose des applications Android, des sites web, la vente de services en ligne, des espaces revendeurs, des tableaux de bord et des outils de gestion. Sa boutique assure l’accueil, Canal+, l’imprimerie et le SAV.",
  },
  {
    question: "Qu’est-ce que RSINC+ ?",
    answer:
      "RSINC+ est l’application Android de RSINC, publiée sur Google Play. Elle permet de réabonner Canal+ et CanalBox, de tenir un livre de caisse et de suivre ses opérations.",
  },
  {
    question: "Quels paiements Mobile Money fonctionnent dans RSINC+ ?",
    answer: "Dans RSINC+, on recharge son solde par Mobile Money avec Wave ou Orange, puis on paie avec ce solde.",
  },
  {
    question: "Comment demander un devis ?",
    answer: `Décrivez votre projet sur la page Contact ou ${hasWhatsApp() ? "par WhatsApp, ou " : ""}par e-mail à ${SITE.email}. ${SITE.freeQuote}. Réponse ${SITE.responseTime}.`,
  },
];
