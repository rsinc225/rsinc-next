# Refonte vitrine : conventions (à lire avant de toucher une page)

Source de vérité : `design-mockups/refonte-vitrine-pro/` (rendu et textes mot pour mot). Rien d'inventé : ni prix, ni témoignage, ni chiffre absent de la maquette.

## Règle de page
Une page = `src/app/<page>/page.tsx` + `src/components/sections/<page>/`. Routes : `/services/`, `/portfolio/`, `/about/` (À propos), `/contact/` (constantes `ROUTES` de `src/lib/site.ts`). Le layout rend déjà : lien d'accès, barre, `<main id="main">`, barre « Demander un devis » (sauf `/contact`), pied de page. Une page ne rend donc que ses sections, jamais de barre, de pied ni de `<main>`.
Ancres attendues par le pied de page et l'accueil : Services `#x1` Application Android, `#x2` Paiement Mobile Money, `#x3` Vente de services, `#x4` Réseau de revendeurs, `#x5` Tableau de bord, `#x6` Outils de gestion, `#x7` Sécurité, `#x8` Mise en ligne, `#x9` Sites web, `#x10` Tâches automatisées, `#x11` Boutique, `#construire` `#encaisser` `#faire-tourner` ; Portfolio `#rsinc-plus` `#parcours` `#daflow` `#jyserai` `#postflow` `#grahik` ; À propos `#boutique`.

## Composants partagés (props)
- `ui/Button` : `href` (lien) ou bouton natif ; `variant` primary | secondary | night ; `size` md | sm ; `icon` ; `newTab`. UN seul bouton plein par écran.
- `ui/TextLink` : `href`, `block` (zone 48 px), `newTab`. `ui/Icon` : `name` (jeu de la maquette).
- `ui/Section` : `labelledBy`, `id`, `pad` both | bottom | none, `wrapClassName`. `ui/SectionHead` : `id`, `title`, `lede`. `ui/NightBand` : `labelledBy`, `id` (un seul bandeau sombre par page).
- `ui/Registry` contenant `ui/RegistryRow` (`id`, `title`, `proof`, `forYou`) et `ui/RegistryGroup` (`id`, `title`, `intro`, `first`).
- `ui/ReceiptList` : `items` `{label, value}`. Réservée aux faits vérifiables, trois emplois par page au plus.
- `shared/PhoneFrame` : `screen` (id de `src/lib/screens.ts`), `withCaption` (légende écrite dans screens.ts), `priority`. `shared/PhoneRail` : `label`, `three`. `shared/ScreensNote` : `withIndependenceNote`. `shared/ProjectCard` : `project`, `href` (accueil) ou sans `href` (portfolio : ancre, technologies, lien).
- `shared/ContactLinks` : `WhatsAppButton` (`variant`, `message`) ne rend rien sans `NEXT_PUBLIC_CONTACT_PHONE` ; `EmailLink`. `shared/ExpertiseRow` : une ligne du registre, lue dans `src/content/expertise.ts`. `shared/ProjectStatusLabel` : état d'un projet. `legal/LegalPage` : les cinq pages légales (Markdown rendu au build, feuille `src/styles/legal.css`) : `/mentions-legales/` et `/politique-confidentialite/` (textes du site) ; `/rsinc-plus/confidentialite/`, `/rsinc-plus/cgu/`, `/rsinc-plus/mentions-legales/` (documents de l'application). `consent/ConsentBanner` : bandeau de consentement.
- `src/lib/quote-request.ts` : `submitQuoteRequest(input, channel)` valide puis ouvre WhatsApp ou l'e-mail ; états du formulaire : vide, erreur de saisie, prêt. Jamais de « Demande envoyée ».
- `src/lib/site.ts` : `SITE` (dont `responseTime` et `freeQuote`, seules sources de « Devis gratuit, réponse sous 24 h »), `COMPANY` (identité et adresses), `ROUTES`, `NAV_LINKS`, `isExternal`, `whatsappUrl`, `mailtoUrl`. `src/lib/metadata.ts` : `pageMetadata` (une fonction pour les métadonnées de toute page). `src/lib/consent.ts` : GTM n'est chargé qu'après « Accepter ». `src/lib/cn.ts` : `cn` (clsx ; pas de tailwind-merge).

## Charte (classes et jetons)
- Classes : `wrap` (1280 px), `g12` (12 colonnes dès 900 px), `display` + `display-l`, `h-sec`, `lede`, `meta`, `lnk`, `lnk-b`, `i` (icône), `band-night`.
- Couleurs Tailwind : `paper surface soft tint line rule field ink ink-soft ink-mute action action-press action-text mark rule-green night alert on-night`. Clair et sombre passent par les variables de `globals.css` : jamais de `dark:` sur une couleur. Jamais de couleur hors charte, aucun dégradé.
- Coins : `rounded-btn` 12, `rounded-btn-sm` 10, `rounded-phone`, `rounded-photo` 4, registre 0. Ombres : seul le téléphone (`shadow-device`) ; le reste est plat, séparé par des filets.
- Paliers : `sm` 640, `desk` 900 (bureau), `lg` 1024, `wide` 1140, `xl` 1200. Mobile d'abord (390 px), puis bureau (1280 px).
- Aucune animation (seule celle du héros de l'accueil : `enter-rise`, `enter-lift`, réservées à `sections/accueil/Hero.tsx`).

## Interdit à un agent de page
Modifier : `src/components/ui/`, `src/components/shared/`, `src/components/layout/`, `src/lib/` (site, screens, quote-request, cn), `src/app/layout.tsx`, `globals.css`, `src/styles/`, `tailwind.config.ts`, `sitemap.ts`. Un besoin manquant : le signaler au CTO, ne pas contourner.

## Contenu partagé
- `src/content/expertise.ts` : les dix savoir-faire (accueil : six lignes choisies par identifiant ; Services : les dix en trois chapitres). `src/content/projects.ts` : UNE liste `PROJECTS` (index et « Autres réalisations » du portfolio et de l'accueil). `src/content/rsinc-plus.ts` : faits sur RSINC+ (`RSINC_PLUS_FACTS`), reçus, fonctions, parcours : « 500+ », « Wave, Orange » ne s'écrivent qu'ici. Jamais de texte recopié d'une page à l'autre.
- `src/content/legal/*.md` : copies octet pour octet des documents de l'application ; ne jamais les éditer. Textes légaux propres au site (Markdown) : `src/content/legal-site/` ; introduction des documents de l'application et texte du bandeau : `src/content/legal-texts.ts`. Le site ne reprend pas les documents de l'application comme ses propres textes légaux ; il n'a pas de page `/cgu`. Valeurs écrites deux fois (un Markdown ne lit pas une constante) : toute modification de `COMPANY`, `SITE.email` ou `CONSENT_MAX_AGE_MS` impose de relire `legal-site/*.md` et `CONSENT_BANNER_TEXT`. Condition d'activation de la publicité Google : invalider les choix « accepté » existants (nouvelle clé ou version dans `STORAGE_KEY` de `src/lib/consent.ts`) pour que le bandeau revienne avec le texte à jour ; Ni-san décide du moment, aucune action avant.
- Captures de l'application : `src/lib/screens.ts` et `docs/captures-ecrans.md`.

## Typographie française
- Espace insécable (U+00A0, caractère littéral) avant `:` `;` `!` `?` et à l'intérieur des guillemets « », dans les textes affichés (composants, `src/content`, `src/lib/screens.ts`). Un caractère littéral marche partout (texte JSX, attribut, chaîne, gabarit) sans échappement ; il est invisible, donc ne pas le « corriger » en espace normale. Hors périmètre : les trois documents de `src/content/legal/*.md` (copies exactes ; les Markdown de `src/content/legal-site/` suivent la convention), les métadonnées des pages (`description`), le message WhatsApp/e-mail construit par `quote-request.ts`.
