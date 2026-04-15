export type PortfolioItem = {
  id: number;
  title: string;
  client: string;
  category: string;
  material: string;
  duration: string;
  year: string;
  image: string;
  description: string;
  longDescription: string;
  colSpan: string;
  rowSpan: string;
  tall: boolean;
  process: ProcessStep[];
  specs: { label: string; value: string }[];
};

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
  duration: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Bureau Directorial Haussmann",
    client: "Cabinet d'avocats Lefèvre & Associés",
    category: "Mobilier sur mesure",
    material: "Noyer Américain",
    duration: "6 semaines",
    year: "2024",
    image: "/portfolio-desk.png",
    description:
      "Pièce maîtresse pour un cabinet d'avocats parisien. Plateau massif en noyer avec incrustation de laiton.",
    longDescription:
      "Commissionné par l'un des cabinets d'avocats les plus réputés du 8e arrondissement, ce bureau directorial incarne l'autorité et le raffinement. Le plateau de 220 cm, issu d'un tronc de noyer américain sélectionné pour ses veines exceptionnelles, accueille une fine incrustation de laiton mat qui trace les contours d'une ligne de séparation. Les pieds en acier brossé, réalisés par notre partenaire forgeron normand, assurent une stabilité à toute épreuve. Chaque tiroir est équipé d'un mécanisme de fermeture soft-close et d'un placage intérieur en soie de peuplier.",
    colSpan: "lg:col-span-8",
    rowSpan: "lg:row-span-2",
    tall: true,
    specs: [
      { label: "Dimensions", value: "220 × 95 × 76 cm" },
      { label: "Essence", value: "Noyer Américain massif" },
      { label: "Finition", value: "Huile dure Rubio Monocoat" },
      { label: "Quincaillerie", value: "Laiton brossé mat" },
      { label: "Délai", value: "6 semaines" },
      { label: "Livraison", value: "Pose incluse, Paris 8e" },
    ],
    process: [
      {
        step: 1,
        title: "Conception",
        description:
          "Visite sur site, relevé de cotes, esquisse 3D et validation du plan de coupe avec le client.",
        duration: "3 jours",
      },
      {
        step: 2,
        title: "Sélection du Bois",
        description:
          "Choix de la planche dans notre stock de noyer américain, sélectionnée pour ses veines exceptionnelles et sa stabilité.",
        duration: "1 semaine",
      },
      {
        step: 3,
        title: "Façonnage",
        description:
          "Débit, délignage, dégauchissage, rabot puis assemblage par languette-rainure et tenons cachés. Ponçage au grain 240.",
        duration: "3 semaines",
      },
      {
        step: 4,
        title: "Finition",
        description:
          "Application de 3 couches d'huile dure Rubio Monocoat, ponçage inter-couche, montage quincaillerie laiton et contrôle final.",
        duration: "1 semaine",
      },
    ],
  },
  {
    id: 2,
    title: "Collection Prestige — Coffrets Cadeaux",
    client: "Groupe Saint-James Hôtels",
    category: "Cadeaux d'affaires",
    material: "Chêne & Cuir",
    duration: "3 semaines",
    year: "2024",
    image: "/portfolio-gift.png",
    description:
      "Série de 80 coffrets gravés au laser, remis lors du lancement de l'hôtel Saint-James à Paris.",
    longDescription:
      "Pour le lancement de leur nouvelle propriété parisienne, le Groupe Saint-James a commandé 80 coffrets de bienvenue destinés à leurs partenaires et investisseurs. Chaque pièce, façonnée en chêne de Bourgogne et doublée de cuir tanné végetatif naturel, est gravée au laser avec les initiales du groupe et la date du lancement. L'intérieur accueille les produits cosmétiques de la marque maison, maintenus par des cales en feutre de laine. La production en série a nécessité un gabarit de perçage sur mesure pour garantir l'uniformité parfaite des 80 exemplaires.",
    colSpan: "lg:col-span-4",
    rowSpan: "",
    tall: false,
    specs: [
      { label: "Quantité", value: "80 exemplaires" },
      { label: "Dimensions", value: "32 × 22 × 8 cm" },
      { label: "Essence", value: "Chêne de Bourgogne" },
      { label: "Intérieur", value: "Cuir & feutre de laine" },
      { label: "Gravure", value: "Laser CO₂ — 0.3 mm" },
      { label: "Délai", value: "3 semaines" },
    ],
    process: [
      {
        step: 1,
        title: "Conception",
        description:
          "Brief créatif, vectorisation du logo, prototypage d'un exemplaire validé par la direction.",
        duration: "4 jours",
      },
      {
        step: 2,
        title: "Sélection du Bois",
        description:
          "Sélection de planches de chêne à grain fin pour garantir une gravure laser nette et homogène sur les 80 pièces.",
        duration: "3 jours",
      },
      {
        step: 3,
        title: "Façonnage",
        description:
          "Débit en série, fraisage des logements intérieurs, assemblage à l'onglet et finition des charnières piano.",
        duration: "2 semaines",
      },
      {
        step: 4,
        title: "Finition",
        description:
          "Gravure laser individualisée, collage du cuir intérieur, contrôle qualité pièce par pièce et emballage.",
        duration: "4 jours",
      },
    ],
  },
  {
    id: 3,
    title: "Système de Signalétique Directionnelle",
    client: "Fintech Lendix — Siège de Lyon",
    category: "Signalétique Premium",
    material: "Frêne Fumé",
    duration: "4 semaines",
    year: "2023",
    image: "/portfolio-sign.png",
    description:
      "30 plaques directionnelles et 8 panneaux muraux pour le nouveau siège social d'une fintech lyonnaise.",
    longDescription:
      "Lendix, fintech leader du financement participatif en Europe, a fait appel à l'Atelier Moreau pour habiller son nouveau siège lyonnais de 1 200 m². Le défi : créer un système de signalétique cohérent, moderne et chaleureux réunissant 30 plaques directionnelles et 8 grands panneaux muraux de département. Le frêne fumé, obtenu par traitement thermique à 180°C, offre cette teinte ardoise profonde qui contraste élégamment avec les typographies en aluminium anodisé blanc gravées en creux. Un système d'accrochage magnétique permet la mise à jour des textes sans outil.",
    colSpan: "lg:col-span-4",
    rowSpan: "",
    tall: false,
    specs: [
      { label: "Plaques", value: "30 directionnelles" },
      { label: "Panneaux", value: "8 muraux grand format" },
      { label: "Essence", value: "Frêne fumé (Thermobois)" },
      { label: "Fixation", value: "Système magnétique modulable" },
      { label: "Typo", value: "Aluminium anodisé incrusté" },
      { label: "Délai", value: "4 semaines" },
    ],
    process: [
      {
        step: 1,
        title: "Conception",
        description:
          "Audit de l'espace, élaboration du système de signalétique, palette de teintes et validation du design system.",
        duration: "1 semaine",
      },
      {
        step: 2,
        title: "Sélection du Bois",
        description:
          "Approvisionnement de frêne en planches larges, sélection au grain pour uniformité de teinte après fumage.",
        duration: "4 jours",
      },
      {
        step: 3,
        title: "Façonnage",
        description:
          "Débit aux dimensions, fumage thermique en étuve à 180°C, fraisage des logements pour incrustations et perçage des fixations.",
        duration: "3 semaines",
      },
      {
        step: 4,
        title: "Finition",
        description:
          "Montage des incrustations aluminium, application vernis mat anti-UV, emballage sur mesure et pose sur site.",
        duration: "5 jours",
      },
    ],
  },
  {
    id: 4,
    title: "Espace Réception & Accueil",
    client: "Agence Superterrain — Bordeaux",
    category: "Aménagement de bureaux",
    material: "Noyer & Chêne",
    duration: "8 semaines",
    year: "2023",
    image: "/portfolio-lounge.png",
    description:
      "Refonte complète de l'espace d'accueil sur 45 m² pour une agence de communication primée.",
    longDescription:
      "L'agence Superterrain, primée aux Cannes Lions, souhaitait que son espace d'accueil reflète son niveau d'exigence créative. L'Atelier Moreau a conçu et fabriqué l'intégralité du mobilier de réception sur 45 m² : un comptoir d'accueil en noyer massif de 3 m avec façade nervurée, une bibliothèque murale de 6 m en chêne blanc organisée en casiers asymétriques, et 4 tables basses en plateau verre-bois. L'ensemble révèle une progression chromatique du clair au foncé qui guide naturellement le visiteur vers l'espace de travail. Chaque pièce a été conçue pour être démontable et transportable lors d'éventuels déménagements.",
    colSpan: "lg:col-span-12",
    rowSpan: "",
    tall: false,
    specs: [
      { label: "Surface", value: "45 m² traités" },
      { label: "Pièces", value: "12 éléments mobilier" },
      { label: "Essences", value: "Noyer massif & Chêne blanc" },
      { label: "Finition", value: "Huile naturelle + Vernis satiné" },
      { label: "Modulable", value: "Oui — démontable" },
      { label: "Délai", value: "8 semaines" },
    ],
    process: [
      {
        step: 1,
        title: "Conception",
        description:
          "Workshop de 2 jours avec la direction, moodboard, plan 3D BIM et validation du budget de production.",
        duration: "2 semaines",
      },
      {
        step: 2,
        title: "Sélection du Bois",
        description:
          "Sourcing en scierie partenaire en Dordogne, sélection manuelle de 28 plateaux pour cohérence de teinte.",
        duration: "1 semaine",
      },
      {
        step: 3,
        title: "Façonnage",
        description:
          "Fabrication en atelier : débit, usinage CNC pour les nervures, assemblage tourillon-colle PU, ajustements terrain.",
        duration: "5 semaines",
      },
      {
        step: 4,
        title: "Finition",
        description:
          "Traitement en 2 phases (huile + vernis), transport sur plateau et installation en équipe de 3 sur 2 jours.",
        duration: "2 semaines",
      },
    ],
  },
];
