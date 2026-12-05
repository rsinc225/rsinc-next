import { COMPANY } from "@/lib/site";

/**
 * Textes propres au site rsincdigital.online, affichés AU-DESSUS des documents de l'application (jamais dedans :
 * les trois fichiers de src/content/legal/ restent identiques à ceux de l'application).
 * Phrases d'introduction : préconisées par @compliance, validées par le CTO.
 * Encadrés : textes de @compliance adaptés aux réponses de Ni-san du 05/12/2026, validés par le CTO.
 */

export const LEGAL_INTRO = {
  privacy:
    "Ce document décrit le traitement des données personnelles dans le cadre de l’application mobile RSINC+ et de ses services associés. Les informations propres au présent site figurent dans l’encadré ci-dessous. Les mentions « dans l’application » désignent l’application RSINC+.",
  terms:
    "Ces conditions s’appliquent à l’utilisation de l’application mobile RSINC+ et de ses services. Les références à « l’application », à ses écrans ou à ses fonctions visent l’application RSINC+, disponible sur Google Play. La simple consultation du site n’y est pas soumise.",
  legalNotice:
    `Ces mentions légales concernent l’éditeur ${COMPANY.name}, l’application RSINC+ et le site rsincdigital.online. Les informations sur l’hébergement et la propriété intellectuelle du site figurent dans l’encadré ci-dessous.`,
} as const;

export const SITE_NOTICE_TITLE = "Sur ce site";

/** Encadrés « Sur ce site » : un tableau de paragraphes courts. Les CGU n'ont pas d'encadré : seulement la phrase d'introduction. */
export const SITE_NOTICE = {
  privacy: [
    "Ce site (rsincdigital.online) est un site statique : il ne collecte aucune donnée par formulaire. Le formulaire « Demander un devis » ouvre WhatsApp ou votre messagerie avec votre message prérempli. Ce que vous nous transmettez ainsi (nom, coordonnées, message) est reçu par RSINC par ces services, qui le traitent selon leurs propres conditions ; RSINC l’utilise uniquement pour répondre à votre demande. Votre demande est conservée 3 ans après notre dernier échange, puis supprimée.",
    "Avec votre accord seulement, ce site charge Google Tag Manager pour mesurer son audience et, à l’avenir, pour de la publicité Google. Votre navigateur contacte alors des serveurs de Google, qui peuvent se trouver hors de Côte d’Ivoire et hors CEDEAO (ce transfert n’est pas listé à la section 8 ci-dessous, qui concerne l’application), et des cookies et identifiants sont déposés sur votre appareil. Sans accord, rien n’est chargé. Votre choix est gardé sur votre appareil pendant 6 mois, puis la question vous est reposée. Vous pouvez changer d’avis à tout moment par le lien « Gérer les cookies » en bas de page : si vous retirez votre accord, le site supprime les cookies Google qu’il peut supprimer ; vous pouvez aussi les supprimer dans les réglages de votre navigateur.",
    "La section 10 (Cookies et traceurs) ci-dessous, ainsi que les passages du document qui écartent traceurs et profilage publicitaires, décrivent l’application RSINC+ ; ils ne valent pas pour ce site, qui utilise Google Tag Manager dans les conditions décrites ici. Pour exercer vos droits : sections 9 et 13 ci-dessous.",
  ],
  legalNotice: [
    `Le site rsincdigital.online est édité par ${COMPANY.name} (RSINC), avec les mêmes coordonnées et le même directeur de la publication que ci-dessous (sections 1 et 2). Il est hébergé par le même prestataire que l’application (section 4).`,
    `Propriété intellectuelle du site : l’ensemble des éléments du site (textes, images, logos, code source, charte graphique) est la propriété exclusive de ${COMPANY.name}, sauf mention contraire. Toute reproduction, représentation ou diffusion, totale ou partielle, est interdite sans autorisation écrite préalable.`,
  ],
} as const satisfies Record<string, readonly string[]>;
