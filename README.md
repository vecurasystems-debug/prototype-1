# Atelier Moreau — Site Vitrine B2B

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.x-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss)
![Three.js](https://img.shields.io/badge/Three.js-R3F-black?style=for-the-badge&logo=threedotjs)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.x-EA4C89?style=for-the-badge)

**Un prototype de site vitrine premium pour artisan ébéniste B2B, construit avec les meilleures pratiques du web moderne.**

</div>

---

## 🪵 Vision

Ce projet est un prototype haute-fidélité pour **Atelier Moreau**, artisan ébéniste basé en Normandie, spécialisé dans les créations bois sur mesure pour les entreprises. L'objectif était de marier l'esthétique ultra-propre et technique de sites comme [Resend.com](https://resend.com) avec l'authenticité et la chaleur de l'artisanat du bois.

Le résultat : un site **sombre, élégant et immersif**, doté d'une expérience 3D interactive, d'animations fluides au scroll, et d'un système de portfolio avec modales détaillées.

---

## ✨ Fonctionnalités clés

| Fonctionnalité | Détail |
|---|---|
| 🌐 **Hero 3D interactif** | Scène Three.js avec une dalle en bois vernie, parallax souris, orbes ambrés flottants |
| 🎨 **Grille interactive** | Effet de lumière sur les carreaux au passage de la souris (masque radial CSS) |
| 📁 **Portfolio Bento Grid** | Grille asymétrique 12 colonnes avec modales "deep-dive" |
| 📋 **Modales immersives** | Image héro, fiche technique, description longue + infographie du processus animée |
| 🔄 **Workflow infographique** | 4 étapes animées avec lignes de connexion se traçant au scroll |
| 📬 **Formulaire de contact** | `react-hook-form` + `zod`, inputs underline style, état loading + succès animé |
| 📱 **Responsive** | Mobile-first, breakpoints `sm` / `lg` soigneusement calibrés |
| ⚡ **Performances** | SSG statique, lazy loading 3D, Dynamic Import SSR-safe, DPR adaptatif |

---

## 🏗️ Stack Technique

```
src/
├── app/
│   ├── globals.css          Variables CSS + dark theme + effets custom
│   ├── layout.tsx           SEO metadata, Geist font, root layout
│   └── page.tsx             Orchestrateur single-page
│
├── components/
│   ├── 3d/
│   │   └── WoodScene.tsx        Scène Three.js (R3F) — dalle bois, éclairage studio, parallax
│   ├── common/
│   │   ├── AnimatedSection.tsx  Wrapper Framer Motion scroll-triggered
│   │   ├── GlowButton.tsx       CTA avec amber glow blur
│   │   ├── InteractiveGrid.tsx  Effet lumière souris via masque radial CSS
│   │   ├── SectionLabel.tsx     Badge section avec point pulsant
│   │   └── WorkflowInfographic.tsx  4 étapes animées avec lignes tracées
│   ├── layout/
│   │   ├── Navbar.tsx       Navigation glassmorphism sticky
│   │   └── Footer.tsx       Footer minimaliste
│   └── sections/
│       ├── HeroSection.tsx      Layout 2 colonnes, scène 3D, stats
│       ├── PortfolioSection.tsx Bento Grid + système de modales
│       ├── ServicesSection.tsx  3 cartes B2B avec checklist
│       └── ContactSection.tsx   Formulaire RHF + zod
│
├── data/
│   └── portfolio.ts         Source de vérité des données portfolio (TypeScript)
│
└── lib/
    └── utils.ts             Helper cn() de shadcn
```

### Dépendances principales

| Package | Version | Usage |
|---|---|---|
| `next` | 16.x | Framework, App Router, SSG |
| `@react-three/fiber` | 9.x | Rendu React wrapper pour Three.js |
| `@react-three/drei` | 10.x | Helpers 3D (Float, RoundedBox, Environment) |
| `three` | 0.175+ | Moteur 3D WebGL |
| `framer-motion` | 11.x | Animations scroll, layout morphing, modales |
| `react-hook-form` | 7.x | Gestion du formulaire de contact |
| `zod` | 3.x | Validation de schéma du formulaire |
| `lucide-react` | 0.475+ | Icônes SVG optimisées |
| `tailwindcss` | 4.x | Styling utility-first |
| `shadcn/ui` (Nova) | — | Composants UI (Geist + Radix) |

---

## ⚡ Performances & Optimisations

### Rendu 3D
- **Dynamic Import SSR-safe** : `next/dynamic` avec `ssr: false` évite toute tentative de rendu Three.js côté serveur.
- **DPR adaptatif** : `dpr={[1, 2]}` sur le Canvas — la scène s'adapte automatiquement à la densité d'écran (Retina vs standard).
- **`powerPreference: "high-performance"`** : indique au GPU qu'il peut utiliser le chip dédié si disponible.
- **Suspense + fallback** : un spinner amber s'affiche le temps que le contexte WebGL s'initialise.
- **Masque radial seamless** : la fondu des bords 3D → fond site est réalisé en CSS pur (radial-gradient mask), sans pixel shader coûteux.

### Animations
- **`useInView` Framer Motion** : les animations de scroll sont déclenchées uniquement quand l'élément entre dans le viewport (`once: true`), sans listener scroll permanent.
- **`will-change` implicite** : Framer Motion définit automatiquement les propriétés `will-change` sur les éléments animés.

### Images
- **`next/image`** : lazy loading natif, formats automatiques, `sizes` prop optimisée par section.

### Génération statique
- La page principale est **entièrement statique** (`○ Static`) — aucun serveur requis pour le serving.

---

## 🚀 Guide d'installation

### Prérequis

- Node.js ≥ 18.x
- npm ≥ 9.x

### Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/your-username/atelier-moreau.git
cd atelier-moreau

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Le site est accessible sur **[http://localhost:3000](http://localhost:3000)**.

### Build de production

```bash
npm run build
npm run start
```

---

## 🎨 Système de Design

### Palette de couleurs

| Token | Valeur | Usage |
|---|---|---|
| `background` | `#050505` | Fond principal |
| `surface` | `#0e0e0e` | Cartes et surfaces élevées |
| `amber-glow` | `#d97706` | Accent principal, CTAs, icônes |
| `amber-light` | `#f59e0b` | Hover, highlights |
| `foreground` | `#fafafa` | Texte principal |
| `muted` | `#71717a` | Texte secondaire (zinc-500) |
| `border-subtle` | `rgba(255,255,255,0.06)` | Bordures de cartes |

### Typographie

- **Geist Sans** — police principale, tous les niveaux de titre et de corps
- **Geist Mono** — disponible pour les codes et données techniques

### Effets CSS custom

- `.bg-grid` — grille SVG fine répétée à 64px
- `.glass-nav` — glassmorphism avec `backdrop-filter: blur(20px)`
- `.glow-amber` — `box-shadow` amber diffus pour les CTAs primaires
- `.portfolio-card` — transition scale + border-color avec cubic-bezier premium
- `.input-underline` — inputs avec uniquement une border-bottom, focus amber

---

## 📄 Licence

Ce projet est un **prototype de démonstration** — libre d'utilisation pour l'apprentissage et l'inspiration.

---

<div align="center">
  <p>Fait avec soin, bois & passion — Normandie 🌲</p>
  <p><sub>Construit avec Next.js · Tailwind CSS · Three.js · Framer Motion</sub></p>
</div>
