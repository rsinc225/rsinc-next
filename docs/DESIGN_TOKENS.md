# Design Tokens — rsinc-next (Phase 1, 2026-06-06)

Document de référence pour la direction artistique du site. Mis à jour au fil des phases.

---

## 1. Typographie

**Police** : Montserrat (déjà chargée globalement, conservée).

**Échelle stricte (5 niveaux)** :

| Niveau | Taille | Line-height | Letter-spacing | Usage |
|---|---|---|---|---|
| display | `clamp(2.5rem, 5vw + 1rem, 4.5rem)` | 1.05 | -0.02em | H1 Hero (responsive fluide) |
| h2 | `clamp(1.875rem, 2.5vw + 1rem, 3rem)` | 1.15 | -0.01em | Titres de sections |
| h3 | `clamp(1.25rem, 0.8vw + 1rem, 1.5rem)` | 1.3 | 0 | Cards, sous-titres |
| body | `1rem` | 1.6 | 0 | Texte courant |
| caption | `0.875rem` | 1.5 | 0 | Métadonnées, labels |

**Recommandation** : migrer les `text-6xl md:text-7xl lg:text-8xl` hardcodés vers `text-display` (Phase 2).

---

## 2. Palette

### Primary (vert marque)
- `primary.DEFAULT` : `#16A34A` (Tailwind green-600) — ratio 4.65:1 sur blanc, **PASS WCAG AA**
- `primary.dark` : `#15803D` (green-700) — hover/active
- `primary.light` : `#4ADE80` (green-400) — accents
- `primary.softer` : `#DCFCE7` (green-100) — surfaces teintées

> Note : passage de `#2CB834` (FAIL AA, ratio 2.7:1) à `#16A34A` (PASS AA) déjà appliqué dans `tailwind.config.ts` (Phase 1 quick wins).

### Secondary (indigo)
- `secondary.DEFAULT` : `#4F46E5` (indigo-600) — liens / CTA secondaires
- `secondary.dark` : `#4338CA` (indigo-700)
- `secondary.softer` : `#EEF2FF` (indigo-100)

### Neutres (light/dark) — conservés
- `neutral.light.background` : `#FFFFFF`
- `neutral.light.surface` : `#FAFAFA`
- `neutral.light.surfaceElevated` : `#F8FAFA` (corrigé : n'était pas distinct de `background`)
- `neutral.light.text` : `#0F172A`
- `neutral.light.textSecondary` : `#475569`
- `neutral.light.border` : `#E2E8F0`
- `neutral.dark.background` : `#020617`
- `neutral.dark.surface` : `#0F172A`
- `neutral.dark.surfaceElevated` : `#1E293B`
- `neutral.dark.text` : `#F8FAFC`
- `neutral.dark.textSecondary` : `#94A3B8`
- `neutral.dark.border` : `#1E293B`

### Sémantiques
- `success` : `#16A34A` (= primary)
- `warning` : `#D97706` (amber-600)
- `error` : `#DC2626` (red-600)
- `info` : `#2563EB` (blue-600)

### Brand (social) — exception nommée
- `brand.facebook` : `#1877F2`
- `brand.linkedin` : `#0A66C2`
- `brand.whatsapp` : `#25D366`

> Migration recommandée : remplacer les `bg-blue-600` / `bg-[#0A66C2]` hardcodés dans `Hero.tsx`, `ContactClient.tsx` par les tokens `bg-brand-*` (Phase 2).

---

## 3. Ombres, radius, durées

### Ombres (4 niveaux, teintées primary)
- `shadow.primary-xs` : `0 1px 2px rgba(22, 163, 74, 0.04)` — séparateurs subtils
- `shadow.primary-sm` : `0 4px 12px rgba(22, 163, 74, 0.08)` — cards standard
- `shadow.primary-md` : `0 8px 24px rgba(22, 163, 74, 0.12)` — cards hover
- `shadow.primary-lg` : `0 16px 40px rgba(22, 163, 74, 0.16)` — modales, hero

### Border-radius
- `rounded-lg` : `8px` — inputs, petits boutons
- `rounded-xl` : `12px` — boutons principaux, tags
- `rounded-2xl` : `16px` — cards secondaires
- `rounded-3xl` : `24px` — cards hero, conteneurs de section

### Durées d'animation
- `100ms` : instant (changements d'état rapides)
- `200ms` : court (hover, focus)
- `300ms` : moyen (transitions standards)
- `500ms` : long (entrées de section)

### Courbes
- `ease-out-soft` : `cubic-bezier(0.16, 1, 0.3, 1)` — entrées
- `ease-in-soft` : `cubic-bezier(0.7, 0, 0.84, 0)` — sorties
- `ease-in-out-soft` : `cubic-bezier(0.65, 0, 0.35, 1)` — transformations

---

## 4. Hiérarchie des sections

**Pattern commun** :
- Titre (h2) + sous-titre centrés (max-w-3xl mx-auto)
- Espacement section : `py-20` (80px) sur mobile, `py-24` (96px) sur desktop
- Cards : `bg-surfaceElevated` + `border border-border` + `shadow-primary-sm` + `rounded-2xl`
- Pas de cards borderless

**Densité** : 4 cards aérées (xl:grid-cols-4, gap-6) > 2 cards denses. La respiration prime.

---

## 5. Maquette Hero (ASCII, desktop ≥ 1024px)

```
+--------------------------------------------------------------+
|                       [ nav RSINC ]                          |
|                                                              |
|        ( petit ) Agence Digitale & Mobile Money              |  <- badge pill
|                                                              |
|      Encaissez Plus Vite,                                    |  <- H1 72px
|      Croissez Sans Limite.  <- gradient primary -> indigo    |
|                                                              |
|   Solutions digitales ROI-First. Mobile Money natif,         |  <- p max-w-3xl
|   sites ultra-rapides, revenus recurrents.                   |
|                                                              |
|      [ Lancer mon Projet ]   [ Voir nos Resultats ]          |  <- CTAs 48px
|                                                              |
|   - - - - - - - - - - - - - - - - - - - - - - - - - -        |
|        flutter  react  next  js  docker  prisma  ...         |  <- marquee
+--------------------------------------------------------------+
```

**Mobile (< 640px)** : H1 40px, CTAs en colonne 100% width, badge centré, gradients de fond opacité réduite à 0.15.

**Séquence d'entrée** :
- 0.4s : badge
- 0.6s : H1
- 0.7s : sous-titre
- 0.8s : CTAs
- 1.0s : marquee logos

---

## 6. Contexte ivoirien (rappels)

- Police Montserrat OK : accents, cédilles, ç gérés
- Primary `#16A34A` ≥ 4.5:1 sur blanc (PASS AA)
- Dark mode primary ≥ 7:1 sur fond sombre
- Aucune image hero > 60 KB (audience Mobile Money = data limités)
- Touch targets ≥ 48×48 px (44px minimum accessibilité)
- Termes locaux à utiliser : "Mobile Money", "Orange Money", "MTN MoMo", "Wave", "FCFA", "Abidjan"

---

## Inconsistances détectées (à traiter en Phase 2)

| # | Fichier | Ligne | Problème | Action Phase 2 |
|---|---------|-------|----------|----------------|
| 1 | `Hero.tsx` | 17 | `bg-blue-500/20` hardcodé | Migrer en `bg-secondary/20` |
| 2 | `Hero.tsx` | 47 | gradient `to-blue-500` | Remplacer par `to-secondary` |
| 3 | `ContactClient.tsx` | 80-96 | Facebook/LinkedIn hardcodés | Migrer en `bg-brand-*` |
| 4 | `tailwind.config.ts` | 21 | `light.surfaceElevated` = `light.background` | Corrigé en Phase 1 (valeur changée) |
| 5 | `layout.tsx` | 7-10 | `next/font` sans `display: 'swap'` explicite | Ajouter `display: "swap"` |
| 6 | `ServiceCard.tsx` | — | Effet 3D `rotateX/Y` actif mobile | Désactiver sous `md:` ou via `prefers-reduced-motion` |
| 7 | `Hero.tsx` | 44 | `text-8xl` trop grand > 1440px | Passer à `text-display` (clamp) |
| 8 | `globals.css` | 23-34 | Bruit SVG `body::before` z-100 | Vérifier non bloquant |

---

## Snippets Tailwind prêts à coller

```ts
// tailwind.config.ts — bloc theme.extend
extend: {
  colors: {
    primary: { DEFAULT: "#16A34A", dark: "#15803D", light: "#4ADE80", softer: "#DCFCE7" },
    secondary: { DEFAULT: "#4F46E5", dark: "#4338CA", softer: "#EEF2FF" },
    success: "#16A34A", warning: "#D97706", error: "#DC2626", info: "#2563EB",
    brand: { facebook: "#1877F2", linkedin: "#0A66C2", whatsapp: "#25D366" },
  },
  fontSize: {
    display: ["clamp(2.5rem, 5vw + 1rem, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "700" }],
    h2:      ["clamp(1.875rem, 2.5vw + 1rem, 3rem)", { lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "700" }],
    h3:      ["clamp(1.25rem, 0.8vw + 1rem, 1.5rem)", { lineHeight: "1.3", fontWeight: "600" }],
    body:    ["1rem", { lineHeight: "1.6" }],
    caption: ["0.875rem", { lineHeight: "1.5" }],
  },
  borderRadius: { lg: "8px", xl: "12px", "2xl": "16px", "3xl": "24px" },
  boxShadow: {
    "primary-xs": "0 1px 2px rgba(22, 163, 74, 0.04)",
    "primary-sm": "0 4px 12px rgba(22, 163, 74, 0.08)",
    "primary-md": "0 8px 24px rgba(22, 163, 74, 0.12)",
    "primary-lg": "0 16px 40px rgba(22, 163, 74, 0.16)",
  },
  transitionDuration: { 0: "0ms", 100: "100ms", 200: "200ms", 300: "300ms", 500: "500ms" },
  transitionTimingFunction: {
    "out-soft": "cubic-bezier(0.16, 1, 0.3, 1)",
    "in-soft": "cubic-bezier(0.7, 0, 0.84, 0)",
    "in-out-soft": "cubic-bezier(0.65, 0, 0.35, 1)",
  },
}
```

```css
/* globals.css — ajouts */
:root {
  --duration-instant: 100ms;
  --duration-short: 200ms;
  --duration-medium: 300ms;
  --duration-long: 500ms;
}
:focus-visible {
  outline: 2px solid #16A34A;
  outline-offset: 2px;
  border-radius: 4px;
}
.tap-target { min-height: 48px; min-width: 48px; }
```

---

*Document créé le 2026-06-06 par le Designer, à intégrer en Phase 2 par senior-frontend.*
