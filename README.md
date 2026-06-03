<div align="center">

# 🪵 Atelier Moreau

**Réinventer la vitrine B2B de l'artisanat du bois avec les standards de l'industrie Tech**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-black?style=for-the-badge&logo=threedotjs)](https://threejs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-blue?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Components-black?style=for-the-badge)](https://ui.shadcn.com/)

</div>

---

## 🎯 La Vision : Impact Commercial & Technique

Traditionnellement, les artisans du bois (ébénistes, menuisiers, charpentiers décoratifs) subissent des vitrines numériques vieillissantes ou dépendantes de plateformes tierces peu adaptées au B2B. **Atelier Moreau** démontre le retour sur investissement généré lorsque l'artisanat d'exception rencontre l'exigence du design « Developer-First » (à la croisée de Vercel, Linear ou Resend).

### 💼 Impact Commercial (Business Value)

- **Positionnement Hyper-Premium :** Un design sombre et chaleureux qui justifie instantanément un pricing artisanal. L'expérience inspire la confiance des décideurs entreprise.
- **Conversion B2B facilitée :** Parcours single-page fluide — portfolio, offres et formulaire de contact sans navigation fragmentée.
- **Rétention Visuelle & Engagement :** Visualisation 3D de la dalle (rotation à la souris), grille lumineuse au survol, modales « Deep-Dive » et infographie de processus animée augmentent le temps passé sur la plateforme.

### ⚙️ Impact Technique (Engineering Value)

- **Fluidité 60 FPS :** Grâce à `Framer Motion`, au lazy-loading WebGL et à l'exploitation des composants serveur/client propres à Next.js 16.
- **Résilience Front-End :** Données portfolio typées en TypeScript (`src/data/portfolio.ts`), formulaire validé par `zod` + `react-hook-form`, sans dépendance backend pour ce prototype.
- **Theming Sémantique Poussé :** Basculement dynamique entre un *Light Mode Atelier* (papier bois chaud) et un *Dark Mode Nuit d'Atelier* sans flash au chargement, orchestré par `next-themes` et des variables CSS injectées dans Tailwind 4.

---

## ✨ Features UX/UI Avancées

* **Hero 3D :** Dalle en bois vernie (Three.js / R3F), rotation libre via `OrbitControls`, orbes ambrés et léger flottement — chargé en `dynamic import` sans SSR.
* **Grille interactive :** Effet de lumière ambre sur les carreaux au passage de la souris via masque radial CSS pur.
* **Portfolio Bento Grid :** Grille asymétrique 12 colonnes avec modales immersives (image héro, fiche technique, description longue).
* **Workflow infographique :** Quatre étapes du processus artisanal, lignes de connexion tracées au scroll.
* **Formulaire de contact B2B :** Champs underline, validation Zod, états loading et succès animés.
* **Navigation & thème :** Navbar glassmorphism sticky, bascule clair/sombre/système, footer minimaliste.

---

## 🧩 Sous le Capot : Code Spotlights

Ce projet respecte la séparation des responsabilités apportée par React App Router : une page orchestratrice, des sections dédiées, des composants communs réutilisables et une source de vérité de données centralisée.

### 1. Theming Réactif & Sémantique avec Tailwind 4

Plutôt que d'hardcoder des nuances (`bg-zinc-900`), le design system complet est orchestré à partir de jetons CSS, permettant une transition douce via `ThemeProvider` et `next-themes`.

```css
/* src/app/globals.css */
:root {
  --background: oklch(0.98 0.01 80); /* Papier bois chaud */
  --foreground: oklch(0.25 0.01 80);
  --primary: oklch(0.65 0.15 60);    /* Accent ambre */
  --surface: #ffffff;
}
.dark {
  --background: oklch(0.02 0 0);     /* Nuit d'atelier */
  --foreground: oklch(0.97 0 0);
  --surface: #0e0e0e;
  --border-subtle: rgba(255, 255, 255, 0.06);
}
```

### 2. Source de Vérité Portfolio Typée

Les réalisations (images, spans Bento, processus, specs) vivent dans un fichier TypeScript unique — facile à brancher sur un CMS ou une API plus tard.

```typescript
// src/data/portfolio.ts
export type PortfolioItem = {
  id: number;
  title: string;
  client: string;
  material: string;
  image: string;
  colSpan: string;
  rowSpan: string;
  process: ProcessStep[];
  specs: { label: string; value: string }[];
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Bureau Directorial Haussmann",
    client: "Cabinet d'avocats Lefèvre & Associés",
    material: "Noyer Américain",
    image: "/portfolio-desk.png",
    colSpan: "lg:col-span-8",
    // ...
  },
];
```

### 3. WebGL SSR-Safe & Rotation 3D

La scène Three.js est isolée côté client ; l'utilisateur peut faire pivoter la dalle sans rechargement de page.

```tsx
// src/components/sections/HeroSection.tsx
const WoodScene = dynamic(
  () => import("@/components/3d/WoodScene").then((m) => m.WoodScene),
  { ssr: false, loading: () => <Spinner /> }
);

// src/components/3d/WoodScene.tsx
<OrbitControls makeDefault enableZoom={false} enablePan={false} />
```

---

## 🚀 Mise en Route

Prêt à l'essayer ? Le projet est architecturé de manière modulaire, idéal pour servir de fondation à une vitrine artisanale premium.

### 1. Cloner ou télécharger le repo

Téléchargez l'archive ou clonez les fichiers.

### 2. Installation des dépendances

```bash
npm install
# ou
yarn install
```

### 3. Environnement de Développement

```bash
npm run dev
```

L'application tourne sur [http://localhost:3000](http://localhost:3000).

### 4. Build de production (optionnel)

```bash
npm run build
npm run start
```

---

<div align="center">
  <p><i>Conçu pour démontrer que l'artisanat du bois mérite une architecture logicielle premium.</i></p>
  <p><sub>Atelier Moreau · Normandie 🌲 — Next.js · Tailwind CSS · Three.js · Framer Motion</sub></p>
</div>
