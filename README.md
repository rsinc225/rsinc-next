# RSINC Web - Next.js Migration

Ce projet est la nouvelle version du site RSINC, migré de Flutter Web vers **Next.js + Tailwind CSS**.

## 🚀 Démarrage Rapide

1. **Installation des dépendances**
   ```bash
   npm install
   ```

2. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

3. **Ouvrir le navigateur**
   Rendez-vous sur [http://localhost:3000](http://localhost:3000)

## 🛠 Stack Technique

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Thème**: next-themes (clair/sombre, suit le système)
- **Langage**: TypeScript

## 📁 Structure

- `src/app`: Pages et Layout (App Router)
- `src/components`: Composants réutilisables
  - `layout`: en-tête, navigation, pied de page
  - `sections/<page>`: sections de chaque page (accueil, services, portfolio, a-propos, contact)
  - `ui`: Button, Section, Registry, ReceiptList… ; `shared`: téléphones, contact, registre ; `legal`: pages légales ; `consent`: bandeau de consentement
- `src/content`: contenu partagé (savoir-faire, projets) et documents légaux de l'application (copies exactes)
- `src/lib`: Utilitaires et configuration

## 🎨 Design System

Le thème est configuré dans `tailwind.config.ts` avec les jetons de la charte (voir `docs/refonte-conventions.md` et `src/app/globals.css`).
Le mode sombre est supporté via la classe `dark`.
