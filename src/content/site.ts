/**
 * Tout le contenu éditorial du site est centralisé ici.
 * Modifiez les textes et liens sans toucher aux composants.
 */

export const site = {
  name: "Digitaria",
  url: "https://www.digitaria.ch",
  tagline: "Agence web à Fribourg",
  description:
    "Agence web à Fribourg : création de sites internet sur mesure, refonte, référencement SEO et maintenance pour indépendants et PME en Suisse romande.",
  email: "contactdigitaria@gmail.com",
  phone: "+41 78 421 62 11",
  phoneHref: "tel:+41784216211",
  city: "Fribourg",
  hours: [
    { days: "Lundi – Samedi", time: "9h00 – 18h00" },
    { days: "Dimanche", time: "Fermé" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/digitaria_officiel/", icon: "instagram" },
    { label: "TikTok", href: "https://www.tiktok.com/@digitaria_officiel", icon: "tiktok" },
    { label: "X", href: "https://x.com/Digitaria_", icon: "x" },
  ],
} as const;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Méthode", href: "#methode" },
  { label: "Conseils", href: "/blog/" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  eyebrow: "Agence web à Fribourg",
  titleBefore: "Des sites web qui font",
  titleHighlight: "grandir",
  titleAfter: "votre activité.",
  lead: "Création, refonte et référencement de sites pour indépendants et PME en Suisse romande. Un design soigné, un accompagnement humain et un site vitrine en ligne en 1 à 2 semaines.",
  primaryCta: { label: "Discutons de votre projet", href: "#contact" },
  secondaryCta: { label: "Voir nos réalisations", href: "#realisations" },
  reassurance: ["Accompagnement de A à Z", "100 % adapté au mobile"],
};

export const marquee = [
  "Sites vitrines",
  "Refonte",
  "Référencement SEO",
  "100 % responsive",
  "Maintenance",
  "Hébergement",
  "Performance",
  "Design sur mesure",
];

export const about = {
  eyebrow: "À propos",
  statement:
    "Digitaria est une agence web fribourgeoise. Nous aidons les indépendants, commerces et PME à exister en ligne avec des sites rapides, élégants et pensés pour transformer les visiteurs en clients.",
  stats: [
    { value: 2, suffix: " sem.", label: "Délai moyen pour mettre un site vitrine en ligne" },
    { value: 4, suffix: " étapes", label: "Un processus clair, vous validez chacune d'elles" },
    { value: 100, suffix: " %", label: "Des sites adaptés au mobile, à la tablette et à l'ordinateur" },
    { value: 6, suffix: " j/7", label: "Disponibles du lundi au samedi pour vous répondre" },
  ],
};

export type Service = {
  id: string;
  /** URL de la page dédiée : /services/<slug>/ */
  slug: string;
  title: string;
  kicker: string;
  description: string;
  tags: string[];
  visual: "build" | "redesign" | "seo" | "care";
};

export const services: Service[] = [
  {
    id: "creation",
    slug: "creation-site-web-fribourg",
    title: "Création de site web",
    kicker: "Partir de zéro",
    description:
      "Un site vitrine moderne, rapide et pensé pour convertir. Design sur mesure, structure optimisée pour Google et parfaitement lisible sur mobile, tablette et ordinateur.",
    tags: ["Site vitrine", "Design sur mesure", "Responsive", "Mise en ligne"],
    visual: "build",
  },
  {
    id: "redesign",
    slug: "refonte-site-web-fribourg",
    title: "Refonte de site",
    kicker: "Donner un nouveau souffle",
    description:
      "Votre site a pris de l'âge ? Nous lui redonnons un design actuel, une navigation claire et de meilleures performances, directement sur votre hébergement existant.",
    tags: ["Nouveau design", "Expérience utilisateur", "Vitesse", "Mobile"],
    visual: "redesign",
  },
  {
    id: "seo",
    slug: "referencement-seo-fribourg",
    title: "Référencement SEO",
    kicker: "Être trouvé sur Google",
    description:
      "Soyez trouvé par vos futurs clients. Optimisation technique, balises, contenus et référencement local pour remonter dans les résultats Google de votre région.",
    tags: ["SEO technique", "SEO local", "Contenus", "Balises"],
    visual: "seo",
  },
  {
    id: "maintenance",
    slug: "maintenance-site-web-fribourg",
    title: "Maintenance",
    kicker: "Avoir l'esprit tranquille",
    description:
      "Mises à jour, sécurité et petites modifications : votre site reste fiable, rapide et à jour, sans que vous ayez à y penser.",
    tags: ["Mises à jour", "Sécurité", "Performance", "Support"],
    visual: "care",
  },
];

export type Project = {
  name: string;
  category: string;
  description: string;
  image: string;
  url: string;
  services: string[];
  /** Site de démonstration (marque fictive) : affiche une petite mention « Concept ». */
  concept?: boolean;
};

export const projects: Project[] = [
  {
    name: "CUTSBYIMG",
    category: "Salon de coiffure",
    description:
      "Un site vitrine au caractère affirmé, avec réservation mise en avant pour transformer chaque visite en rendez-vous.",
    image: "/projet-cutsbyimg.webp",
    url: "https://cutsbyimg.ch",
    services: ["Création de site", "Responsive", "Mise en ligne"],
  },
  {
    name: "Nutrisanté",
    category: "Cabinet de nutrition & santé",
    description:
      "Un site vitrine doux et rassurant qui présente l'approche du cabinet et facilite la prise de contact.",
    image: "/projet-nutrisante.webp",
    url: "https://lmnutrisante.ch",
    services: ["Création de site", "Responsive", "SEO local"],
  },
  {
    name: "Parking Ruchonnet",
    category: "Parking privé & motos d'occasion",
    description:
      "Prestations, horaires, motos vintage disponibles et accès : tout ce qu'il faut savoir, en un coup d'œil.",
    image: "/projet-ruchonnet.webp",
    url: "https://parking-ruchonnet-gare.ch",
    services: ["Création de site", "Responsive", "Mise en ligne"],
  },
  {
    name: "Color-Centre",
    category: "Peintures & fournitures artistiques",
    description:
      "Deux magasins, Granges-Paccot et Bulle, réunis sur un site coloré qui met en avant le conseil et les teintes sur mesure.",
    image: "/projet-colorcentre.webp",
    url: "https://colorcentre.ch",
    services: ["Création de site", "Responsive", "SEO local"],
  },
  {
    name: "Clairvoie",
    category: "Auto-école",
    description:
      "Cours auto, moto et sensibilisation au centre-ville, avec tarifs clairs et réservation d'un cours en un clic.",
    image: "/projet-clairvoie.webp",
    url: "https://concept-autoecole.vercel.app",
    services: ["Création de site", "Responsive", "Mise en ligne"],
    concept: true,
  },
];

export const process = [
  {
    title: "Analyse",
    description: "On échange sur votre activité, vos objectifs et vos envies.",
  },
  {
    title: "Design",
    description: "On conçoit la maquette. Vous la validez avant tout développement.",
  },
  {
    title: "Développement",
    description: "Votre site prend vie : rapide, responsive et optimisé pour Google.",
  },
  {
    title: "Mise en ligne",
    description: "On publie votre site et on reste disponible pour la suite.",
  },
];

export const reasons = [
  {
    title: "Du vrai sur-mesure",
    description:
      "Chaque projet est unique. Pas de template recyclé : un site pensé pour votre activité et vos clients.",
    highlight: "100 %",
  },
  {
    title: "Pensé pour Google",
    description:
      "Chaque site est optimisé pour le référencement dès sa conception, pour que vos clients vous trouvent facilement.",
    highlight: "SEO",
  },
  {
    title: "Un suivi réactif",
    description:
      "Une question, une modification ? Nous sommes joignables du lundi au samedi et vous tenons informé à chaque étape.",
    highlight: "6 j / 7",
  },
  {
    title: "Clé en main",
    description:
      "Pas encore d'hébergeur ? Nous mettons votre site en ligne et nous occupons de l'hébergement pour vous.",
    highlight: "A → Z",
  },
];

/**
 * Avis clients réels (repris d'Instagram).
 * La section s'affiche automatiquement dès qu'il y en a au moins un.
 */
export const testimonials: { quote: string; name: string; role: string }[] = [
  {
    quote:
      "Un immense merci pour la réalisation de mon site internet ! Travail très professionnel, à l'écoute de mes besoins et toujours disponible pour répondre à mes questions. Le site est moderne, clair et correspond parfaitement à ce que j'imaginais. Je recommande à 100 % !",
    name: "Nutrisanté",
    role: "Cabinet de nutrition",
  },
  {
    quote:
      "L'agence Digitaria est disponible et très professionnelle. Je suis satisfait de mon site et de l'efficacité de leur travail, pour un rendu final en peu de temps.",
    name: "CUTSBYIMG",
    role: "Salon de coiffure",
  },
  {
    quote: "Sympathique, professionnel, respecte les délais. Très satisfait de ses prestations.",
    name: "Parking Ruchonnet",
    role: "Ch. Picasso · Parking & motos d'occasion",
  },
];

export const faq = [
  {
    q: "Combien de temps faut-il pour créer un site web ?",
    a: "Cela dépend de la complexité du projet. Un site vitrine simple est réalisé en 1 à 2 semaines, un projet plus complexe peut prendre 1 à 2 mois. Nous vous tenons au courant de l'avancement par e-mail.",
  },
  {
    q: "Comment se déroule le processus de création ?",
    a: "En 4 étapes : analyse de vos besoins, conception du design, développement, puis mise en ligne. Vous êtes impliqué à chaque étape pour que le résultat corresponde parfaitement à vos attentes.",
  },
  {
    q: "Vous occupez-vous de l'hébergement ?",
    a: "Oui, nous pouvons héberger votre site si vous n'avez pas encore d'hébergeur. Pour une refonte, du SEO ou de la maintenance, nous intervenons directement sur votre hébergement actuel.",
  },
  {
    q: "Travaillez-vous uniquement avec des entreprises de Fribourg ?",
    a: "Nous sommes basés à Fribourg et accompagnons des indépendants et PME dans tout le canton et en Suisse romande. Les échanges peuvent se faire à distance, par téléphone ou par e-mail.",
  },
  {
    q: "Mon site sera-t-il adapté aux téléphones ?",
    a: "Toujours. Chaque site est conçu pour offrir une expérience optimale sur ordinateur, tablette et téléphone.",
  },
  {
    q: "Pourrai-je modifier mon site après la mise en ligne ?",
    a: "Oui. Nous restons disponibles après la livraison, et notre service de maintenance s'occupe des mises à jour et des petites modifications pour vous.",
  },
  {
    q: "Quels sont les modes de paiement acceptés ?",
    a: "TWINT, carte bancaire et PayPal.",
  },
];

export const contact = {
  eyebrow: "Contact",
  title: "Prêt à lancer votre projet ?",
  lead: "Décrivez-nous votre projet en quelques lignes. Nous revenons vers vous rapidement pour en discuter, sans engagement.",
  serviceOptions: [
    "Création de site web",
    "Refonte de site",
    "Référencement SEO",
    "Maintenance",
    "Autre / je ne sais pas encore",
  ],
};
