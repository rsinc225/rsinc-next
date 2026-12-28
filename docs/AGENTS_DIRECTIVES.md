Rapport CTO - SEO, favicons, export statique

Résumé des changements
- Metadata globales enrichies: title template, description, keywords, OG/Twitter, canonical, robots.
- Manifest PWA ajouté avec icônes 192/512 et theme_color.
- Fichiers SEO copiés dans public: og-image, favicon, apple-touch-icon, icons.
- Export statique activé via next.config.js.

Valeur business
- Améliore CTR social et SEO, cohérence de marque, meilleure indexation.
- Impact direct attendu: hausse du trafic organique et conversion.

Coût et risques
- Coût faible: configuration et copies d’assets.
- Risque faible: rollback simple en retirant config et assets.

Rollback
- Supprimer next.config.js, manifest.ts et les assets ajoutés dans public.
- Revenir aux metadata minimales dans layout.tsx.

Validation
- Build et lint OK.

---

Rapport CTO - Mise à jour Portfolio (4 projets)

Résumé des changements
- Section Portfolio mise à jour: RSINC+ en projet vedette + grille projets.
- Home (Réalisations Phares): ajout d'une mise en avant des 3 projets complémentaires (Backend Node.js PostgreSQL/Prisma, Bot Python Paiement 24/7, PostFlow.io).

Valeur business
- Clarifie l'offre produit et renforce la crédibilité (preuve de delivery + vision produit) → meilleure conversion.

Coût et risques
- Coût faible: changement de copy uniquement.
- Risque faible: aucun impact runtime, pas de dépendances ajoutées.

Rollback
- Revenir à la version précédente de src/components/sections/Portfolio.tsx (restaurer l'ancien contenu otherProjects + intitulés RSINC).

Validation
- Lint OK, build OK.

Décision / Accord CTO requis
- Copy “Bot Python de Paiement (24/7)” et promesse “temps réel” (risque légal/attentes): valider wording exact à afficher.
- Lien externe ajouté en home vers https://grahik.com : valider domaine/landing avant mise en prod.

Rapport CTO - Ajustements Contact

Résumé des changements
- Page Contact: téléphone “Nos Coordonnées” mis à jour (+225 07 88 32 91 17).
- Page Contact: ajout LinkedIn dans “Suivez-nous” après Facebook.

Valeur business
- Réduit friction de prise de contact et renforce la preuve sociale.

Coût et risques
- Coût faible: UI/copy uniquement.
- Risque faible: vérifier que l’URL LinkedIn est bien la bonne.

Rollback
- Revenir au tel:+2252732795772 et retirer l’icône LinkedIn dans src/app/contact/page.tsx.

Validation
- Lint OK, build OK.

Décision / Accord CTO requis
- Confirmer que l’URL LinkedIn à afficher sur la page Contact est la bonne (profil vs page entreprise).

Rapport CTO - Fix Theme Toggle (first-visit)

Résumé des changements
- ThemeToggle synchronisé sur resolvedTheme (au lieu de theme) pour éviter l’état initial incohérent en “system” (double-clic).

Valeur business
- Réduit friction UX dès la première visite, améliore perception qualité et conversion.

Coût et risques
- Coût faible: changement logique localisé.
- Risque faible: comportement standard next-themes (defaultTheme=system) respecté.

Rollback
- Revenir à l’ancien calcul isDark basé sur theme dans src/components/ui/ThemeToggle.tsx.

Validation
- Lint OK, build OK.

Rapport CTO - SEO + Google Analytics / Google Tag

Résumé des changements
- Metadata enrichies (applicationName, authors, publisher, category, OG locale).
- Ajout tracking: Google Tag Manager (GTM-KKVPPRKW) via gtm.js + noscript iframe.
- Ajout Schema.org Organization (JSON-LD) avec coordonnées et réseaux sociaux.

Valeur business
- Mesure fiable des conversions/attribution → optimisation CAC/LTV et arbitrages budget.
- Améliore compréhension du site par Google (rich results + brand entity) → SEO et CTR.

Coût et risques
- Coût faible: code centralisé dans layout.
- Risque moyen: conformité consentement cookies (à activer via CMP si nécessaire).
- Risque faible: légère augmentation JS initiale (scripts afterInteractive).

Rollback
- Retirer les balises Script et les champs metadata ajoutés dans src/app/layout.tsx.

Validation
- Lint OK, build OK.

---

Rapport Senior Frontend - Retraits chirurgicaux visibilité publique (2026-06-06)

Changements
- `src/components/sections/Portfolio.tsx` : description du "Bot Python de Paiement" passée de "Outil interne qui parse les notifications Mobile Money Orange et MTN pour réconcilier les paiements de RSINC+." à "Outil d'automatisation interne écrit en Python." Technos remplacées par ["Python", "Automatisation", "Backend"] (suppression de "Parsing", "Webhooks", "Mobile Money" qui révelaient le rôle).
- `src/components/sections/About.tsx` : suppression de la stat { value: "0", label: "Projets clients" } (3 stats restantes au lieu de 4). Grille passée de md:grid-cols-4 à md:grid-cols-3.

Décision sur le titre "Bot Python de Paiement"
- Conservé tel quel. C'est un intitulé public acceptable : il décrit la techno (Python) et la catégorie (Paiement) sans révéler le mécanisme (notifications, Orange, MTN, réconciliation, RSINC+). Renommer en "Automatisation Python" aurait cassé la cohérence avec les autres cards techniques (Backend Node.js, VibeShop, Grahik) qui annoncent leur stack. La description courte suffit à évacuer les détails sensibles.

Vérifications
- grep source : 0 hit sur "Projets clients", "parse les notifications", "réconcilier", "Mobile Money Orange".
- HTTP : / 200, /portfolio 200 (après 308 trailing slash), /about 200 (après 308).
- Rendu HTML de /portfolio confirme présence de "Bot Python de Paiement" et "Outil d&#x27;automatisation interne écrit en Python."

Hors scope
- Pas de modification de Footer, Hero, Services, layout, ni des autres cards.
- Aucun fichier Flutter ou backend touché.
- Pas de modification du titre du Bot ni de la card FeaturedProject (RSINC+).

Rollback
- Restaurer les 3 anciens blocs exacts dans Portfolio.tsx (l.26-31) et About.tsx (l.8-13 + grille l.106).

---

Rapport Senior Frontend - OG images par page (2026-06-06)

Changements
- Script Python `scripts/build_og_images.py` (PIL) : génère 5 JPG 1200x630 (quality 85, progressive) dans `public/og/`. Charte respectée (primary #1E8F2A, slate #020617, secondary indigo). Police Montserrat via Windows (fallback Arial/Segoe). Tailles : home 45.3 KB, about 72.3 KB, services 50.8 KB, portfolio 43.6 KB, contact 49.8 KB (toutes < 100 KB).
- `app/page.tsx` : ajout `metadata` export avec openGraph + twitter + canonical `/`. og:image = `/og/home.jpg`.
- `app/about/page.tsx` : metadata enrichie (openGraph + twitter + canonical). og:image = `/og/about.jpg`.
- `app/services/page.tsx` : idem. og:image = `/og/services.jpg`.
- `app/portfolio/page.tsx` : idem. og:image = `/og/portfolio.jpg`.
- `app/contact/page.tsx` : idem. og:image = `/og/contact.jpg`.
- `layout.tsx` : non touché. Le default `/og-image.png` reste comme fallback pour toute page future sans metadata propre.

Valeur business
- Chaque partage de lien (WhatsApp, Facebook, Twitter, LinkedIn) affiche désormais un aperçu spécifique à la page → CTR social attendu en hausse, branding cohérent.
- Bande passante réduite : 5 JPG < 100 KB chacun vs PNG générique non optimisé.

Coût et risques
- Coût faible : script local idempotent, pas de dépendance ajoutée.
- Risque faible : changement metadata + ajout d'assets statiques. Rollback = retirer le bloc metadata de chaque page + supprimer `public/og/`.

Vérifications
- HTTP 200 sur les 5 images, tailles 44-74 KB (toutes < 100 KB).
- HTML servi par `/`, `/about`, `/services`, `/portfolio`, `/contact` contient bien `og:image` = `/og/<page>.jpg` (vérifié via curl -sL).
- Twitter card : `name="twitter:image"` correctement par page.
- `tsc --noEmit` : 0 erreur.

Hors scope / signalements
- `layout.tsx` garde le default `/og-image.png` : OK, sert de fallback pour pages futures (mentions-legales, politique-confidentialite, blog à venir). Si un blog est ajouté, prévoir `og:type: "article"` + champs `publishedTime`/`author` — pas applicable aujourd'hui (pas de blog).
- Pas de fichier Flutter ou backend touché.
- Pas de PNG régénéré ; le `/og-image.png` racine n'est plus utilisé par les pages existantes.

Rollback
- Retirer le bloc `export const metadata` ajouté dans chaque `page.tsx` (5 fichiers).
- Supprimer `public/og/` (5 JPG) et `scripts/build_og_images.py`.

---

Rapport Senior Frontend - Hero Phase 3 + 3 maquettes (2026-06-06)

Changements
- `docs/maquettes/hero/01-hero-phone.html` : V1 (recommandée) — mockup téléphone Mobile Money, grille 55/45.
- `docs/maquettes/hero/02-hero-dashboard.html` : V2 — mockup laptop dashboard analytics, grille 45/55.
- `docs/maquettes/hero/03-hero-centered.html` : V3 — centré premium, 1 CTA + 1 lien, pas de mockup.
- `docs/maquettes/hero/index.html` : navigateur des 3 variantes.
- `src/components/sections/Hero.tsx` : refonte V1 intégrée. Layout `lg:grid-cols-[1.1fr_0.9fr]`, badge + H1 gradient + sous-titre + 2 CTAs + preuves sociales (395+ / 14j). Mockup téléphone extrait dans `PhoneMockup.tsx`.
- `src/components/sections/PhoneMockup.tsx` (nouveau, 66 lignes) : composant mockup téléphone (frame noir #0F172A, notch pilule, écran simulé avec solde + 2 transactions Mobile Money).
- Suppressions demandées par Designer : grille SVG décorative, 2 blobs `animate-pulse-slow` (remplacés par 2 blobs statiques `bg-primary/[0.08]` et `bg-secondary/[0.06]`), marquee logos (remplacé par preuves sociales inline), tout `bg-blue-500/*` hardcodé (debt Phase 1).

Standards
- Charte respectée : primary `#1E8F2A` (tokens réels du tailwind.config.ts, pas `#16A34A` qui est `success`).
- Animations framer-motion : délais 0.2/0.4/0.6/0.8/1.0s sur badge/H1/p/CTAs/preuves, mockup à 1.0s avec scale.
- `useReducedMotion()` : tout mis à `duration: 0` et spread `{}` quand activé.
- Touch targets : CTAs `min-h-12 py-4 px-8` (= 48px+).
- Focus visible : `focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2` sur les 2 CTAs.
- Tailles : Hero.tsx 152 lignes, PhoneMockup.tsx 66 lignes (max 200 respecté).

Vérifications
- `tsc --noEmit` : 0 erreur.
- `curl /` : HTTP 200, 240ms.
- HTML servi contient : "Sites livrés en 14 jours.", "Mobile Money intégré.", "395+", "14j", couleurs `bg-secondary` et `primary-softer`.
- Aucun `bg-blue-500`, aucun `animate-pulse-slow`, aucun `marquee` ne subsiste.

Hors scope / signalements
- Dette Phase 1 sur `bg-blue-500` (traces dans Hero.tsx) éliminée localement. Reste à grepper le projet complet (`grep -r "blue-500" src/`) pour identifier d'autres occurrences éventuelles — pas fait ici (hors scope Hero).
- Mockup : le composant est volontairement simplifié (pas d'image, HTML/CSS pur) → l'écran reste "léger" visuellement. Si on veut un visuel plus crédible, prévoir un screenshot statique servi via `next/image` (1 mockup par variante) — pas appliqué (mission = mockup HTML/CSS inline).
- Preuves sociales "395+ téléchargements RSINC+ / 14j délai" hardcodées dans le composant : si elles changent, un seul fichier à éditer. Si on veut les rendre dynamiques, les brancher sur un endpoint API ou un fichier de config — pas demandé.

Rollback
- Restaurer l'ancien `src/components/sections/Hero.tsx` (162 lignes, contient grille SVG + blobs `animate-pulse-slow` + marquee).
- Supprimer `src/components/sections/PhoneMockup.tsx`.
- Supprimer `docs/maquettes/hero/` (4 fichiers HTML).
---

Rapport Senior Frontend - Hero recentré client-first (2026-06-06)

Changements
- src/components/sections/Hero.tsx : recentrage du pitch sur ce qu'on fait pour le client (sites / applications / automatisations), Mobile Money rétrogradé en exemple dans le sous-titre et en tag service.
  - H1 (l.71-74) : "Sites livrés en 14 jours. / Mobile Money intégré." -> "Sites, applications, / automatisations." (gradient conservé sur le 2e segment).
  - Sous-titre (l.82) : "Sites web, applications et Mobile Money. Pour commerçants et entrepreneurs en Côte d'Ivoire." -> "Nous concevons et développons vos outils digitaux : sites web rapides, applications sur mesure, automatisations sur Mobile Money. Pour commerçants, entrepreneurs et PME en Côte d'Ivoire."
  - Bloc preuves sociales "395+ téléchargements RSINC+ / 14j délai" (l.117-138) : SUPPRIMÉ. Remplacé par 4 tags services ("Sites web", "Applications mobiles", "Automatisations", "Mobile Money") en chips rounded-full bg-surfaceElevated, conservant la même place (mt-10) et le même délai d'animation (fadeUp 1.0s) pour ne pas casser la séquence 0.2/0.4/0.6/0.8/1.0s.
  - Badge "Agence Digitale & Mobile Money" : CONSERVÉ. C'est un intitulé de positionnement de marque, pas le pitch client-first. Cohérent avec la mention Mobile Money dans le sous-titre et le tag.
  - PhoneMockup.tsx : NON TOUCHÉ. Le mockup RSINC+ reste comme preuve de capacité technique Mobile Money, cohérent avec le positionnement.
  - Tailles : Hero.tsx = 130 lignes (max 200 OK), PhoneMockup.tsx = 66 lignes (inchangé).

Décisions
- Badge : garder "Agence Digitale & Mobile Money" - c'est le nom du positionnement, validé Designer Phase 3, et le H1/sous-titre portent déjà le message client-first. Le changer aurait cassé la continuité avec le reste du site (Footer, page Services).
- PhoneMockup : garder le mockup RSINC+. C'est une preuve "on sait faire des apps Mobile Money", même si ce n'est plus le pitch central. Rendre le mockup générique aurait nécessité de nouveaux assets (logo client fictif, écran) hors scope. Le mockup actuel complète bien le sous-titre qui mentionne Mobile Money.
- Preuves sociales : suppression totale du Hero. "395+" et "14j" sont déjà visibles dans About (stat Téléchargements RSINC+) et dans le Portfolio (card FeaturedProject RSINC+). Pas de perte d'information.

Standards
- Charte respectée (tokens Tailwind, pas de bg-blue-500).
- Animations framer-motion : délais 0.2/0.4/0.6/0.8/1.0s préservés. Tags services à 1.0s comme le bloc précédent.
- useReducedMotion() : intact (séquence passe à duration: 0 + spread {}).
- Tokens : chips utilisent bg-light-surfaceElevated dark:bg-dark-surfaceElevated + border-light-border dark:border-dark-border + text-light-textSecondary dark:bg-dark-textSecondary.
- Touch targets : CTAs min-h-12 py-4 px-8 inchangés.
- Focus visible : focus:outline-none focus-visible:ring-2 inchangé.

Vérifications
- tsc --noEmit : 0 erreur.
- curl -sL http://localhost:3001/ :
  - Présents : "Sites, applications", "automatisations", "Mobile Money" (sous-titre + tag), "Demander un devis", "Voir nos projets".
  - Absent du Hero : "395+", "14j" (preuves sociales supprimées).
  - "395+" reste présent dans la page mais vient de About.tsx (l.9) et FeaturedProject.tsx (l.52) - comportement attendu, pas une régression.
- Hero.tsx = 130 lignes (max 200 OK).

Hors scope / signalements
- Aucun fichier Flutter, backend ou route API touché.
- Les 3 maquettes dans docs/maquettes/hero/ restent comme variantes historiques Designer, non mises à jour (consigne explicite).
- PhoneMockup.tsx non modifié : si tu veux un mockup plus neutre (client-type générique) plus tard, prévoir nouveaux assets - à planifier en mission séparée.

Rollback
- Restaurer les 3 anciens blocs dans Hero.tsx :
  - H1 (l.71-74) -> ancien "Sites livrés en 14 jours. / Mobile Money intégré."
  - Sous-titre (l.82) -> ancien "Sites web, applications et Mobile Money..."
  - Bloc tags services (l.117-138) -> ancien bloc preuves sociales "395+ / 14j".
- Le badge et le PhoneMockup n'ont pas changé, rien à rollback dessus.

---

Rapport senior-frontend - Enrichissement PhoneMockup Hero (client-first)

Resume
- PhoneMockup.tsx reecrit : passe d'un mockup "solde Mobile Money + 2 transactions" a un mini-dashboard admin d'un site web client ("Boutique Adjame" / boutique-adjame.ci).
- Contenu du mockup (de haut en bas) :
  1. Header site : avatar "BA" + nom "Boutique Adjame" + URL + badge "En ligne" (success).
  2. 3 KPI cards : Visites 247 (+12%), Ventes 18 (+4), Panier 14 200 FCFA.
  3. Mini bar chart 7 jours en CSS pur (7 barres, samedi mis en avant en primary plein).
  4. 2 commandes recentes : A. Konan 12 500 F "Payee" (success), M. Diallo 8 200 F "Attente" (warning).
  5. Bandeau preuve "Auto WhatsApp -> +12 500 F Orange Money envoye" (couvre le pilier automatisation + Mobile Money en 1 ligne).
  6. Gradient mask en bas -> suggere plus de contenu scrollable.
- Bottom fade gradient blanc/dark-background en absolute pour effet "il y a plus".

Piste choisie : A (Dashboard site web admin).
Justification : le Hero vend "Sites, applications, automatisations" donc le mockup doit montrer un back-office de site concret. Le visiteur projette immediatement sa propre boutique. La ligne "Auto WhatsApp -> Orange Money" en pied couvre les 2 autres piliers sans surcharger.

Charte
- Tokens respectes : primary, primary/10/15/25, secondary, success, warning, info, light-*, dark-*.
- Pas de bg-blue-* ni de couleur hardcoded (hormis bg-[#0F172A] du frame telephone, identique a l'original).
- Dark mode : tous les conteneurs utilisent light-surface/dark-surface, texte light-text/dark-white. Les KPIs, commandes et bandeau secondaire restent lisibles en dark.
- Touch targets : la zone interne du mockup depasse 32px de hauteur par commande (p-2 + h-6 avatar + 2 lignes texte = ~38px).

Verifications
- tsc --noEmit : 0 erreur (exit 0).
- 186 lignes (max 200 OK).
- Aucun fichier Flutter, backend, ou route API touche.
- Tailwind tokens : pas d'invention de couleurs, pas de bg-blue-*.

Hors scope
- Animation d'entree du mockup : reste geree par le parent Hero.tsx (motion framer-motion), pas touchee.
- Maquettes docs/maquettes/hero/ non mises a jour (consigne explicite).
- Pas de lib ajoutee (chart en CSS pur, pas de recharts/Chart.js).

Rollback
- Restaurer la version precedente de PhoneMockup.tsx (66 lignes) - mockup solde Mobile Money + 2 transactions Orange/MTN.

---

Rapport senior-frontend - CTA final PhoneMockup (2026-06-06)

Resume
- PhoneMockup.tsx : ajout d'un bouton primary "Voir le site ↗" en bas du mockup, sous le bandeau "Auto WhatsApp → +12 500 F Orange Money envoyé" et au-dessus du bottom fade. Ancre la lecture "outil utilisable" au lieu de "dashboard passif".
- PhoneMockupCta.tsx (nouveau) : extraction du bloc bouton dans un sous-composant dedie (19 lignes) pour respecter la regle 200 lignes/fichier (sinon PhoneMockup.tsx serait passe a 208).

Piste choisie : Option A (CTA pleine largeur "Voir le site ↗").
Justification : transforme la lecture "je regarde un dashboard" en "j'utilise un outil". Le commercant se projette immediatement : c'est exactement le bouton qu'il aurait envie de cliquer. Visuellement, ancre le mockup par le bas et equilibre la composition. L'option B (toast notification) aurait surcharge un mockup deja dense visuellement.

Charte
- Tokens : bg-primary, hover:bg-primary-dark, text-white, rounded-lg, text-[10px]. Aucun bg-blue-*.
- Touch target : min-h-[32px] + py-1.5 (≥ 32px meme dans le mockup, conformement aux standards).
- Dark mode : texte blanc sur primary #1E8F2A (contraste 4.84:1) - lisible. Hover assombrit avec primary-dark #15731F, coherent.
- Responsive 280px : w-full dans container px-5 (~240px dispo) - "Voir le site ↗" + icone = ~85px, ne deborde pas.
- Bottom fade reste en absolute bottom-0 h-10 pointer-events-none - suggere du contenu au-dela du CTA sans bloquer le clic.

Verifications
- tsc --noEmit : 0 erreur (exit 0).
- PhoneMockup.tsx = 191 lignes, PhoneMockupCta.tsx = 19 lignes (max 200 OK sur les deux).
- Aucun fichier Flutter, backend, ou route API touche.
- Tokens Tailwind verifies dans tailwind.config.ts (primary, primary-dark, primary-light, primary-softer tous definis).

Hors scope / signalements
- Pas d'animation sur le CTA (hover transition-colors uniquement). Si tu veux une micro-animation d'entree (fadeUp 0.3s apres le bandeau), c'est 3 lignes a ajouter - pas demande.
- Le CTA est un <button> sans onClick - intentionnel (mockup statique). Pour le rendre interactif, brancher sur un router.push("/portfolio") ou une modale - hors scope mockup.

Rollback
- Restaurer le PhoneMockup.tsx a 186 lignes (sans le bloc CTA final) et supprimer PhoneMockupCta.tsx.

---

Rapport Senior Frontend - Portfolio : correction sous-titre RSINC+ + réintégration Screenshots (2026-06-06)

Changements
- `src/components/sections/portfolio/FeaturedProject.tsx` : sous-titre corrigé. Avant = "Application Mobile Money native pour les commerçants ivoiriens. Gère Orange Money, MTN MoMo et Wave depuis une seule interface." Apres = "Application de gestion d'abonnements Canal+ pour les distributeurs en Côte d'Ivoire. Encaissement, suivi des abonnements, statistiques de vente — avec paiement Mobile Money intégré." Titre, 4 badges, stack, URL Play Store conservés.
- `src/components/sections/Portfolio.tsx` : import `Screenshots` ajouté (ligne 9), `shotAnim` déstructuré du hook (ligne 53), bloc `<Screenshots ... />` inséré juste avant `<FeaturedProject />` (lignes 95-104). 3 entrées : Accueil / Accueil secondaire / Connexion (label provisoire sur 3e image en attendant un vrai screenshot login).
- `src/components/sections/portfolio/Screenshots.tsx` : élimination du code mort (37 lignes, était importé dans 0 fichier).

Verifications
- `tsc --noEmit` : 0 erreur.
- `curl -sL http://localhost:3001/` : "Canal+" présent (1 hit), "abonnements Canal" présent, "distributeurs" présent, "Mobile Money" présent (dans "Mobile Money intégré"), ancien sous-titre "Application Mobile Money native" absent (0 hit).
- `curl -sL http://localhost:3001/` : 3 labels screenshots présents (Accueil, Accueil secondaire, Connexion).
- `grep` src/ : `Screenshots` désormais référencé dans Portfolio.tsx (import + JSX) - plus de code mort.

Fichiers hors scope
- 2 fichiers touchés (cible). Aucun fichier `.dart`, route API backend, ou `schema.prisma` modifié.

Rollback
- `FeaturedProject.tsx` : restaurer l'ancien sous-titre "Application Mobile Money native...". `Portfolio.tsx` : retirer l'import `Screenshots`, retirer `shotAnim` du destructuring, retirer le bloc `<Screenshots ... />` (lignes 95-104).

Signalement
- Le 3e label "Connexion" est provisoire - le 3e screenshot pointe sur `rsinc-home-1.jpg` (doublon du 1er) en attendant un screenshot "login" dédié. Recommandation : fournir un 3e fichier `public/portfolio/rsinc-login.jpg` et remplacer la 3e entrée du tableau. Pas de 4e screenshot légitime connu à ce stade.

---

Rapport Senior Frontend - FeaturedProject RSINC+ description officielle + mockup Samsung (2026-06-06)

Changements
- src/components/sections/portfolio/FeaturedProject.tsx (171 lignes, max 200 OK) : refonte de la colonne gauche pour aligner sur la description officielle 'guichet unique multi-services' (PAS juste Canal+).
  - Sous-titre : ancien texte 'Application de gestion d.abonnements Canal+ pour les distributeurs...' remplacé par 'Votre guichet unique pour les services numériques en Côte d.Ivoire : Canal+, gestion de caisse, services IT et paiements Mobile Money.'
  - NOUVEAU bloc 4 services (2x2 grid) : Abonnement Canal+ (Tv) / Gestion de caisse (Wallet) / Services IT (Wrench) / Paiements mobile (Smartphone). Mini-cards avec icône lucide-react dans carré primary-softer + titre + description courte.
  - NOUVEAU bloc 'Pourquoi RSINC+' : 3 bullets (faibles connexions / historique complet / alertes de caisse) avec icône Check primary.
  - Badges / Stack / CTA Play Store : inchangés (395+ téléchargements / Code PIN / VPS / Backup + Flutter / Node.js / Prisma / PostgreSQL / Redis / Docker).
  - NOUVEAU disclaimer légal en bas de colonne, séparé par border-t : 'RSINC+ n.est pas une application officielle de CANAL+. Les marques et logos appartiennent à leurs propriétaires respectifs. Service indépendant d.assistance et de facilitation de paiement.' (10px, italic, border-top subtile).
  - 3e screenshot branché sur le vrai fichier rsinc-login-1.jpg (au lieu du doublon rsinc-home-1.jpg précédent) - signalement CTO levé en passant.
- src/components/sections/portfolio/Screenshots.tsx (57 lignes, max 200 OK) : mockup smartphone Samsung-like (Galaxy S24).
  - Frame : gradient from-slate-900 to-black, rounded-[2rem], border border-slate-800/60, p-1.5 (effet métal).
  - Cadre écran intérieur : rounded-[1.7rem] bg-black overflow-hidden (suit l.arrondi de lécran).
  - Punch-hole caméra centré en haut : cercle 10x10 bg-black + ring slate-700 + iris interne bg-slate-900.
  - Boutons latéraux (cachés <sm) : power à droite (top-28%, h-8) + 2 boutons volume à gauche (top-22% h-5, top-30% h-8). Bars 2px bg-slate-700, débordent de 2px hors du frame.
  - Animation hover : group-hover/shot:-translate-y-2 conservée.
  - Tailles w-[140px] sm:w-[150px] lg:w-[155px] conservées (mockup fin, ne déborde pas la colonne 1fr du grid 1.1fr/1fr).
  - Labels 'Accueil' / 'Accueil secondaire' / 'Connexion' conservés.
  - aria-hidden=false ajouté sur le frame pour que lecteurs décran le voient (contenu = screenshot alt).

Décision rendu bloc 4 services
- Choix : 2x2 grid responsive (1 col mobile, 2 col sm+). Justification : donne immédiatement la lecture 4 services au visiteur (vs liste verticale qui étire et dilue). 2x2 = lecture en 1 seconde. Densité OK dans la card.

Standards
- Charte respectée : tokens tailwind.config.ts réels (primary, primary-softer, light/dark-*). Pas de bg-blue-500, pas de couleurs hardcodées (hormis slate-900/slate-800/slate-700 pour le frame Samsung - déjà dans Tailwind, pas d.hex arbitrary).
- Lucide-react icons existantes : Tv, Wallet, Wrench, Smartphone, Check (toutes déjà dans le bundle, pas d.ajout de dépendance).
- Animations framer-motion : aucune nouvelle animation ajoutée (conservé le spread featuredAnim + shotAnim(idx)).
- next/image + next/navigation : conservés.
- useReducedMotion : non touché (géré par le hook parent Portfolio).

Vérifications
- tsc --noEmit : 0 erreur (Start-Process npx tsc -> ExitCode 0).
- FeaturedProject.tsx = 171 lignes (<200 OK), Screenshots.tsx = 57 lignes (<200 OK).
- HTTP 200 sur localhost:3001.
- Grep HTML servi : guichet unique, Canal+, gestion de caisse, services IT, Paiements mobile, application officielle, Technicien, Orange, MTN, Wave -> tous présents.
- Ancien sous-titre 'Application de gestion d.abonnements Canal+ pour les distributeurs' : 0 hit dans le HTML servi (suppression effective).
- Mockup Samsung : rounded-[2rem] et from-slate-900 présents 3 fois (un par mockup).
- 3e screenshot pointe maintenant sur /portfolio/rsinc-login-1.jpg (label 'Connexion' devient légitime, plus de doublon).

Hors scope / signalements CTO
1. src/app/page.tsx - metadata home : description OG potentiellement obsolète (à vérifier).
2. src/app/og/home.jpg - image OG générée (à régénérer avec nouveau pitch si description OG change).
3. docs/DESIGN_TOKENS.md - vérifier que rien ne contredit le pivot guichet unique.
4. src/components/sections/About.tsx - description actuelle à vérifier pour cohérence.
5. src/components/sections/Services.tsx - à vérifier (mention Canal+ seule ?).
6. src/app/services/page.tsx - metadata potentiellement obsolète.
7. src/app/portfolio/page.tsx - metadata potentiellement obsolète.
8. Hero.tsx / Footer / autres cards Portfolio : OK, mentionnent Mobile Money / automatisations de manière cohérente avec le nouveau pitch.
9. Aucun fichier Flutter (.dart) ou backend (route API / Prisma) touché.
10. Disclaimer légal : présent dans FeaturedProject. À dupliquer dans Play Store listing (hors périmètre code).

Rollback
- Restaurer les 2 fichiers à leur version précédente (FeaturedProject 99 lignes, Screenshots 41 lignes). Disclaimer, blocs 4 services / Pourquoi RSINC+ / mockup Samsung retirés en bloc. 3e screenshot redevient un doublon de rsinc-home-1.jpg (re-signalement CTO).

---

Rapport @senior-frontend - Refonte vitrine, étape 1 : fondations et accueil (05/12/2026)

Fait
- Charte portée dans tailwind.config.ts (jetons, paliers, coins, ombres) et globals.css (variables clair/sombre, classes de la charte, seule animation : entrée du héros).
- Mise en page commune dans le layout : barre, thème, menu mobile, barre « Demander un devis » (sauf /contact), pied à 4 colonnes.
- Composants partagés (ui/, shared/), src/lib/{site,screens,quote-request,cn}.ts, 7 écrans reconstitués, public/screens/LISEZMOI.md.
- Accueil complète (src/components/sections/accueil/), pages légales habillées (LegalDocument), sitemap à jour, docs/refonte-conventions.md.
- Anciennes sections d'accueil supprimées (Hero, CallToAction, PhoneMockup*, Navbar, Footer, Logo). Autres pages : seuls Navbar/Footer retirés pour compiler.
- npm run lint et npm run build : 0 erreur. Aucun fichier Flutter/backend touché, aucune commande git d'écriture.

Hors scope signalé
- Pages Services, Portfolio, À propos, Contact et composants hérités (About, Services, Portfolio, ContactModal) encore à l'ancien style ; ils contiennent « MTN » et « Code PIN » (à retirer par les agents de page).

- 2026-12-05 @senior-frontend, refonte vitrine étape 2 : page /contact/ (formulaire devis branché sur src/lib/quote-request.ts, WhatsApp/e-mail, aucune confirmation « envoyée »). Fichiers : src/app/contact/page.tsx, src/components/sections/contact/*. ContactClient.tsx supprimé ; ContactModal.tsx orphelin. tsc + eslint 0 erreur. Détail : rapport-vitrine.md. Aucun fichier Flutter/backend touché.

- 2026-12-05 @senior-frontend, refonte vitrine étape 3 (intégration) : besoins des pages traités (WhatsAppTextLink, Section ariaLabel, PhoneRail className, --logo-f/--logo-inv + ToolLogo, tailles de titres du bureau dans globals.css), doublon de fermeture sur /about/ retiré, code mort supprimé (anciennes sections, ServiceCard, ContactModal, captures du portfolio, framer-motion, lucide-react, tailwind-merge, anciens jetons Tailwind), 404 et manifest remis à la charte, canoniques des pages légales. npm run lint et npm run build : 0 erreur, 0 avertissement. Captures site/maquette : docs hors dépôt (rsinc-plans/reprise-2026-12-04/vitrine-captures). Aucun fichier Flutter/backend touché, aucune commande git d'écriture.

- 2026-12-05 @senior-frontend, refonte vitrine, passe 2 (écarts de fidélité du @designer) : 9 écarts sur 11 corrigés par mesure DOM maquette/site (accueil, portfolio, services, À propos 1280 et 390 : hauteurs de page identiques à la maquette ; contact : seul le sélecteur d'états de la maquette manque, voulu). Causes : rail des trois téléphones (`wide:py-0`), marge de 14 px sous l'état des projets, `text-base`/`text-sm` de Tailwind qui écrasaient l'interligne 1,6 de la maquette (dd du registre et des fonctions), `gap-6` qui écrasait la gouttière de 32 px (Services), pied de page (logo 44 px et nom en gris, « Demander un devis » absent sur Contact), bouton « Envoyer ma demande ». Écart des photos de l'équipe : non fondé côté site, la maquette est en défaut (attributs width/height de l'img), 4:5 gardé. lint, tsc, build : 0 erreur. Aucun fichier Flutter/backend touché, aucune commande git d'écriture, aucune dépendance ajoutée. Captures du site refaites.

- 2026-12-05 @senior-frontend, refonte vitrine, passe 3 (2e relevé de fidélité du @designer) : 4 écarts vérifiés par mesure DOM + recadrages à 100 % ; 1 (photos équipe), 3 (Canal+/Filleuls), 4 (pied de page 1 px) non fondés, 2 (lien e-mail du formulaire) = ajout assumé de la décision CTO. Défaut réel trouvé et corrigé : polices Poppins/Montserrat en dur dans src/styles/phone-mock.css et HistoriqueScreen.tsx (désormais via --font-poppins / --font-montserrat de next/font). lint, tsc, build : 0 erreur ; 20 captures refaites ; serveur 4173 arrêté. Détail : rsinc-plans/reprise-2026-12-04/rapport-vitrine.md (passe 3).

- 2026-12-05 @senior-frontend, refonte vitrine, passe de finition : retouches review/audit 1 à 13 (une seule liste src/content/expertise.ts et src/content/projects.ts, COMPANY et isExternal dans src/lib/site.ts, pageMetadata, titres légaux sans doublon, QuoteBar dans main, bouton de secours sans texte saisi dans un href, code mort et docs obsolètes supprimés, `available` déduit de la présence du fichier au build) ; 7 vraies captures de l'app 2.8.6 (720 x 1600) et textes alignés sur le choix du @designer ; « Devis gratuit / Réponse sous 24 h » depuis SITE ; pages légales = copies exactes des 3 documents de l'app (develop 3854232f) rendues par react-markdown + remark-gfm, nouvelle page /cgu ; bandeau de consentement, GTM chargé seulement après « Accepter » (aucune balise script Google dans out/). lint et build : 0 erreur. Aucun fichier Flutter/backend, aucune commande git d'écriture. Point à tracer : « MTN » figure dans les documents légaux de l'app (copiés tels quels).

- 2026-12-05 @senior-frontend, refonte vitrine, correction des constats des contrôles de la passe de finition : encadré « Sur ce site » de /politique-confidentialite/ réécrit en 3 paragraphes (§10 et passages « sans traceur publicitaire » = application seule, transfert Google hors CEDEAO, choix gardé 6 mois, retrait du consentement, droits §9 et §13) ; GTM + `clearGoogleCookies()` au refus tardif ; formulaire de devis sans attribut `name` + `method="post"` (rien de saisi dans une URL envoyée à GTM) ; code mort supprimé (reconstitutions d'écrans, `.dp`, `clip`, `pending`), `toSlot` lève une erreur si la capture manque, légendes et identifiants d'écrans uniques dans src/lib/screens.ts ; faits RSINC+ uniques (src/content/rsinc-plus.ts) ; une seule liste PROJECTS + ProjectCard ; COMPANY.name = « Rehoboth Sther Inc. » partout ; layout sans titre/description/openGraph/twitter ; x3/x7 et ligne Informatique alignés sur ce que l'app montre ; og/contact.jpg régénéré (24 h, sans numéro) ; ROUTE_BY_FILE en Map ; tableaux légaux : aide « Faites défiler » sur mobile. Textes légaux .md inchangés (sha256 identiques à l'app). lint et build : 0 erreur. Aucun fichier Flutter/backend, aucune commande git d'écriture.

- 2026-12-05 @senior-frontend, refonte vitrine, seconde série de captures : 3 nouvelles captures réelles (1000893464 à 1000893466, 720 x 1560, JPEG q82 progressif 4:2:0 sans métadonnées, recette identique aux 7 existantes, vérifiée octet pour octet sur 265535) ; src/lib/screens.ts (ids recharge-vide, recharge-remplie, recapitulatif ; champ image ; placements ; pied de légende sans « compte de RSINC »), PhoneFrame (taille lue sur l'emplacement), src/content/rsinc-plus.ts (parcours 2 = paiement, nouveau parcours 4), RsincPlusBand (parcours de paiement), RsincPlusSheet (commentaire), docs/captures-ecrans.md. Rien retiré de public/screens/. lint 0 avertissement, tsc 0 erreur, build 14 pages 0 erreur, pas de défilement horizontal, aucune image cassée. Captures de contrôle : rsinc-plans/reprise-2026-12-04/vitrine-captures/captures-suite/. Aucun fichier Flutter/backend touché, aucune commande git d'écriture. Backend requis : non.

- 2026-12-05 @senior-frontend, refonte vitrine, correction des constats du contrôle des 3 captures : (1) une première version de `public/screens/1000893464.jpg` masquait par deux barres grises des informations d'abonné visibles sur la capture ; cette retouche a été retirée ensuite (voir l'entrée « Finalisation » ci-dessous). Le texte alternatif ne citait ni nom ni numéro. (2) bandeau de cookies : limite de la capture de contrôle, pas un défaut ; capture refaite avec le choix mémorisé, le bas du téléphone du héros est coupé volontairement par le conteneur (`Hero.tsx`, h-[620px]). (4) captures ajoutées avec le rail défilé jusqu'aux téléphones 2 et 3 à 390 px : cadrage correct, aucun défilement horizontal de la page. (3), (5), (6) = décisions CTO/Ni-san, rien modifié : vérifié dans rsinc_labs (develop) que « 0 F · pris en charge par RSINC » n'existe que sur la feuille partenaire (`partners/.../money_error_messages.dart:67`), la feuille client affichant « Frais : 0 F » (`payment_methods/.../secure_cta.dart:35`). (7) `placements` descriptif : cohérent avec FLOWS/STEPS/Hero/ServicesHeader, rien à faire. lint 0 avertissement, tsc 0 erreur, build 14 pages (out/ à jour), serveurs de contrôle arrêtés (4321 non touché). Aucun fichier Flutter/backend touché, aucune commande git d'écriture. Backend requis : non.

- 2026-12-05 @senior-frontend, refonte vitrine, Finalisation avant commits : (1) `public/screens/1000893464.jpg` régénérée depuis la capture d'origine (hors dépôt) avec la recette habituelle (720 x 1560, JPEG q82 progressif 4:2:0, sans métadonnées) et publiée telle quelle, sans barre ni retouche, sur décision du propriétaire ; image rouverte et vérifiée, recette confirmée octet pour octet sur 1000893465 ; `out/` identique à `public/`. (2) aucun fichier texte du dépôt ne contient le nom de l'abonné, le numéro de décodeur ni un chemin vers les captures d'origine (passages réécrits dans `docs/captures-ecrans.md`, `src/lib/screens.ts` et dans l'entrée précédente de ce journal). (3) frais de recharge, pied de légende et deux comptes visibles : inchangés, sur décision du CTO. (5) champ `placements` de `src/lib/screens.ts` supprimé (jamais lu à l'exécution) avec le type `ScreenPlacement` ; une phrase en commentaire dit où les écrans sont placés (parcours de `src/content/rsinc-plus.ts` et composants). (6) typographie française : espace insécable U+00A0 littérale avant `:` `;` `!` `?` et dans les guillemets « », appliquée par script aux textes affichés (composants, `src/content`, `src/lib/screens.ts`) ; hors périmètre : les 3 documents légaux, les `description` de métadonnées, le message WhatsApp/e-mail de `quote-request.ts`, les messages d'erreur de développement ; règle notée dans `docs/refonte-conventions.md`. Vérifié à 360, 375, 390 et 414 px sur accueil, services, portfolio, à propos et contact : plus aucun de ces signes en début de ligne (détecteur validé sur un texte test), pas de défilement horizontal. lint 0 avertissement, tsc 0 erreur, build 14 pages 0 erreur, serveur de contrôle (port 4174) arrêté, 4321 non touché. Aucun fichier Flutter/backend touché, aucune commande git d'écriture. Backend requis : non.

- 2026-12-05 @senior-frontend, refonte vitrine, pages légales du site : le site ne reprend plus les documents de l'app comme ses textes légaux. /mentions-legales/ et /politique-confidentialite/ = Markdown propre au site (src/content/legal-site/, textes @compliance, typographie du site, liens vers /rsinc-plus/... au lieu de /application/... du texte fourni) ; les 3 documents de l'app (src/content/legal/, inchangés, sha256 af8afcfe / 6d242c14 / 3fc75d06 vérifiés) publiés sous /rsinc-plus/confidentialite/, /rsinc-plus/cgu/, /rsinc-plus/mentions-legales/ avec repère « Application RSINC+ », version, date et introduction (src/content/legal-texts.ts). /cgu/ supprimée (page, lien du pied, sitemap) ; encadrés « Sur ce site » supprimés ; pied de page = Mentions légales + Confidentialité du site ; fiche RSINC+ du portfolio liste les 3 documents de l'app ; bandeau de consentement aligné sur bannerText ; sitemap à 10 pages. lint 0 avertissement, tsc 0, build 0 erreur, 371 liens internes de out/ sans lien mort. Aucun fichier Flutter/backend, aucune commande git d'écriture, aucune dépendance. Point signalé : la politique du site écrit « aipd.ci » (l'autorité s'appelle APDP) : à faire confirmer par @compliance.
- 2026-12-05 @senior-frontend, refonte vitrine, correctifs des contrôles @compliance/@lead sur les pages légales : (1) tout refus de consentement efface les cookies Google (_ga/_gcl), même si le choix précédent a expiré ou si le stockage a été vidé, et sans choix valable au chargement ; rechargement de page seulement si GTM tournait (choix précédent « accepté ») ; (2) « Téléphone : (numéro de contact de l’éditeur, non recopié ici) » ajouté aux contacts de legal-site/mentions-legales.md (correctif écrit par @compliance, tel que dans legal-notice.md ; Ni-san valide) ; (3) APP_INTRO : les deux noms de pages sont des liens (/mentions-legales/, /politique-confidentialite/), intro rendue en Markdown ; (4) commentaires de site.ts et LegalMarkdown.tsx corrigés ; (5) docs/refonte-conventions.md : valeurs en double à relire + condition d'activation de la publicité Google (invalider les choix « accepté » via STORAGE_KEY). Non corrigés, en attente : « datacenter situé en France (Paris) » (mentions §3) et transparence hébergeur hors Côte d'Ivoire (politique §6) = confirmation de Ni-san que le site est sur le serveur Hostinger de Paris ; nom de l'autorité (aipd.ci / APDP / ARTCI) = @compliance. sha256 des 3 documents de l'app recalculés : identiques à rsinc_canalplus/assets/legal/. lint 0, tsc 0, build 0 erreur. Aucun fichier Flutter/backend, aucune commande git d'écriture.

- 2026-12-05 @senior-frontend, refonte vitrine, images de partage : scripts/build_og_images.py réécrit autour d'une seule fonction `render` (fond vert plat #1E8F2A, texte blanc, filet 140 x 10, bandeau #10601C, « ABIDJAN  /  CÔTE D'IVOIRE » à droite) ; home, about, services, portfolio régénérées en 1200 x 630 (43 à 51 Ko), anciens fonds sombres/dégradés/indigo, médaillon du fondateur, nom de personne, liste à tirets, cartes de projets et logo superposé supprimés ; seule l'accueil porte le logo réel (96 px). Écart assumé à la description : titre de l'accueil à y=160 (et non 190), filet y=435, sous-titre y=475, sinon le sous-titre touchait le bandeau (finit à y=520). contact.jpg inchangé, sha256 0f87b930… avant et après. Métadonnées des 5 pages : /og/<page>.jpg, 1200 x 630 déclarés (src/lib/metadata.ts). lint 0, tsc 0, build 0 erreur, out/ à jour. Aucun fichier Flutter/backend, aucune commande git d'écriture, port 4321 non touché. Point à arbitrer (CTO) : contact.jpg contient « Réponse sous 24 h » (promesse chiffrée, hors mission). Backend requis : non.
- 2026-12-28 @senior-frontend, vitrine : captures 2.8.8, CanalBox et agents dans les textes, parcours revendeurs, vidéo de présentation (accueil + portfolio), nouvelles photos. tsc/lint OK. Aucun git, aucun Flutter/backend.

## 2026-12-28 - [Frontend] Référencement Google et visibilité IA du site vitrine
JSON-LD dans le HTML statique (src/lib/structured-data.ts), titres/descriptions par page, FAQ sur Services, llms.txt, robots, sitemap, vérification Search Console/Bing par env, photos 560 px, titre du pied de page en h2. Aucun git. Rapport : rsinc-plans/vitrine-2026-12-28/rapport-seo.md.

## 2026-12-28 - [GitHub] Commit et push de la mise à jour du site vitrine
Deux commits sur feat/refonte-vitrine-pro (contenu et mise en page mobile, puis référencement), PR #1 complétée. Aucune fusion, aucun push sur main, aucune mise en ligne.
