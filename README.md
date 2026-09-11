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
- **Animations**: Framer Motion
- **Icônes**: Lucide React
- **Langage**: TypeScript

## 📁 Structure

- `src/app`: Pages et Layout (App Router)
- `src/components`: Composants réutilisables
  - `layout`: Navbar, Footer
  - `sections`: Hero, Services, Portfolio
  - `ui`: Boutons, Cartes, Inputs
- `src/lib`: Utilitaires et configuration

## 🎨 Design System

Le thème est configuré dans `tailwind.config.ts` avec les couleurs officielles de RSINC (Vert #2CB834).
Le mode sombre est supporté via la classe `dark`.
