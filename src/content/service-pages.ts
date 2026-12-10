/**
 * Contenu détaillé des pages services (/services/<slug>/).
 * Chaque page cible une requête locale précise (ex. « création site web Fribourg »).
 */

export type ServicePage = {
  /** Correspond à `services[].id` dans site.ts */
  id: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  featuresTitle: string;
  features: { title: string; description: string }[];
  audienceTitle: string;
  audience: string[];
  faq: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    id: "creation",
    metaTitle: "Création de site web à Fribourg, sur mesure",
    metaDescription:
      "Création de sites vitrines sur mesure à Fribourg : design moderne, 100 % responsive, optimisé pour Google et en ligne en 1 à 2 semaines.",
    h1: "Création de site web à Fribourg",
    intro: [
      "Votre site internet est souvent le premier contact entre votre entreprise et vos futurs clients. Chez Digitaria, agence web basée à Fribourg, nous concevons des sites vitrines sur mesure pour les indépendants, commerces et PME du canton et de Suisse romande.",
      "Un design qui vous ressemble, une navigation claire, des pages rapides et une structure pensée dès le départ pour être bien référencée sur Google : nous nous occupons de tout, de la maquette à la mise en ligne, hébergement compris si vous n'en avez pas encore. Un site vitrine simple est généralement en ligne en 1 à 2 semaines.",
    ],
    featuresTitle: "Ce que comprend la création de votre site",
    features: [
      { title: "Design sur mesure", description: "Une maquette unique, conçue pour votre activité et votre image. Pas de template recyclé." },
      { title: "100 % responsive", description: "Un affichage parfait sur téléphone, tablette et ordinateur, là où se trouvent vos clients." },
      { title: "Optimisé pour Google", description: "Structure des titres, balises, vitesse et données structurées : les bases du référencement dès la conception." },
      { title: "Pensé pour convertir", description: "Appels à l'action clairs et formulaire de contact pour transformer vos visiteurs en demandes." },
      { title: "Mise en ligne & hébergement", description: "Nous publions votre site et pouvons gérer son hébergement si vous n'avez pas d'hébergeur." },
      { title: "Suivi après livraison", description: "Nous restons disponibles après la mise en ligne pour vos questions et évolutions." },
    ],
    audienceTitle: "Pour qui ?",
    audience: [
      "Indépendants et artisans qui veulent une vitrine professionnelle",
      "Commerces, salons et restaurants de la région de Fribourg",
      "Professions de santé, de bien-être et de conseil",
      "PME et associations qui souhaitent gagner en visibilité",
    ],
    faq: [
      {
        q: "Combien de temps faut-il pour créer mon site ?",
        a: "Un site vitrine simple est réalisé en 1 à 2 semaines. Un projet plus complet peut prendre 1 à 2 mois. Vous êtes tenu informé de l'avancement à chaque étape.",
      },
      {
        q: "Dois-je fournir les textes et les photos ?",
        a: "Vous connaissez votre métier mieux que personne : vos textes et photos sont les bienvenus. Nous vous conseillons sur la structure et la présentation des contenus pour qu'ils soient clairs, efficaces et bien référencés.",
      },
      {
        q: "Mon site sera-t-il visible sur Google ?",
        a: "Oui : chaque site est construit avec les bonnes pratiques du référencement (structure, balises, vitesse, mobile). Pour aller plus loin et viser les premières positions, notre service de référencement SEO prend le relais.",
      },
      {
        q: "Pourrai-je faire évoluer mon site plus tard ?",
        a: "Bien sûr. Votre site peut grandir avec votre activité : nouvelles pages, nouvelles fonctionnalités ou mises à jour via notre service de maintenance.",
      },
    ],
  },
  {
    id: "redesign",
    metaTitle: "Refonte de site web à Fribourg, design & vitesse",
    metaDescription:
      "Refonte de site internet à Fribourg : nouveau design, navigation claire, plus de vitesse et un affichage mobile soigné, sans perdre votre référencement.",
    h1: "Refonte de site web à Fribourg",
    intro: [
      "Un site daté, lent ou difficile à lire sur téléphone fait fuir vos visiteurs avant même qu'ils découvrent vos services. La refonte permet de repartir sur de bonnes bases sans tout recommencer de zéro.",
      "Nous modernisons le design, clarifions la navigation et améliorons les performances de votre site, directement sur votre hébergement actuel. Objectif : une image professionnelle qui reflète la qualité de votre travail, et davantage de demandes de contact.",
    ],
    featuresTitle: "Ce que nous améliorons",
    features: [
      { title: "Un design actuel", description: "Une identité visuelle modernisée, cohérente avec votre image et vos réseaux sociaux." },
      { title: "Une navigation claire", description: "Des menus et des pages réorganisés pour que vos visiteurs trouvent l'essentiel en quelques secondes." },
      { title: "Un affichage mobile soigné", description: "La majorité des visites se font sur téléphone : votre site doit y être irréprochable." },
      { title: "Plus de vitesse", description: "Images optimisées et code allégé pour un site qui s'affiche rapidement." },
      { title: "Référencement préservé", description: "Nous veillons à conserver vos contenus importants et vos positions sur Google." },
      { title: "Sur votre hébergement", description: "Nous intervenons directement chez votre hébergeur actuel, sans migration imposée." },
    ],
    audienceTitle: "Votre site a besoin d'une refonte si…",
    audience: [
      "Il est difficile à lire ou à utiliser sur téléphone",
      "Il met plusieurs secondes à s'afficher",
      "Son design ne reflète plus votre image actuelle",
      "Il ne vous apporte que peu ou pas de demandes de contact",
    ],
    faq: [
      {
        q: "Vais-je perdre mon référencement avec une refonte ?",
        a: "Pas si la refonte est bien menée. Nous conservons les contenus et la structure qui fonctionnent, et veillons à ce que les anciennes adresses importantes continuent de mener vers les bonnes pages.",
      },
      {
        q: "Faut-il changer d'hébergeur ?",
        a: "Non. Pour une refonte, nous intervenons directement sur votre hébergement actuel.",
      },
      {
        q: "Combien de temps dure une refonte ?",
        a: "Cela dépend de la taille de votre site. Après l'analyse, nous vous indiquons les étapes et le délai prévu, puis vous tenons informé tout au long du projet.",
      },
      {
        q: "Mon site n'a pas été créé par Digitaria, est-ce un problème ?",
        a: "Pas du tout : la refonte consiste justement à améliorer un site existant, quel que soit son créateur.",
      },
    ],
  },
  {
    id: "seo",
    metaTitle: "Agence SEO à Fribourg – Référencement local",
    metaDescription:
      "Référencement naturel et SEO local à Fribourg : audit technique, balises, contenus et visibilité locale pour attirer plus de clients depuis Google.",
    h1: "Référencement SEO à Fribourg",
    intro: [
      "Avoir un beau site ne suffit pas : encore faut-il que vos clients le trouvent. Quand quelqu'un cherche « coiffeur Fribourg » ou « nutritionniste Fribourg », la grande majorité des clics se concentre sur les premiers résultats.",
      "Notre service de référencement naturel (SEO) améliore la visibilité de votre site sur Google, en particulier sur les recherches locales de votre région : optimisation technique, balises, contenus et référencement local, avec des recommandations claires et sans jargon.",
    ],
    featuresTitle: "Nos actions de référencement",
    features: [
      { title: "Audit technique", description: "Analyse de la vitesse, de l'indexation, de l'affichage mobile et des erreurs qui freinent votre site." },
      { title: "Balises & structure", description: "Titres, méta-descriptions et hiérarchie des contenus optimisés pour vos mots-clés." },
      { title: "Mots-clés & contenus", description: "Identification des recherches de vos clients et optimisation de vos pages pour y répondre." },
      { title: "Référencement local", description: "Visibilité sur les recherches « près de moi » et dans votre ville : Fribourg et environs." },
      { title: "Vitesse & Core Web Vitals", description: "Un site rapide est mieux classé par Google et convertit davantage." },
      { title: "Données structurées", description: "Des informations claires pour Google : activité, coordonnées, horaires, FAQ." },
    ],
    audienceTitle: "Le SEO est fait pour vous si…",
    audience: [
      "Votre site n'apparaît pas quand on cherche votre métier + votre ville",
      "Vos concurrents sont mieux placés que vous sur Google",
      "Votre site reçoit peu de visites ou de demandes",
      "Vous voulez des clients réguliers sans dépendre de la publicité",
    ],
    faq: [
      {
        q: "Combien de temps faut-il pour voir des résultats ?",
        a: "Le référencement est un travail de fond : les premiers effets apparaissent généralement après quelques semaines, et se renforcent sur plusieurs mois selon la concurrence de votre secteur.",
      },
      {
        q: "Pouvez-vous garantir la première place sur Google ?",
        a: "Non, et méfiez-vous de ceux qui le promettent : personne ne contrôle l'algorithme de Google. Nous mettons en place les bonnes pratiques qui maximisent vos chances de bien vous positionner, durablement.",
      },
      {
        q: "Qu'est-ce que le référencement local ?",
        a: "C'est l'ensemble des actions qui vous rendent visible sur les recherches liées à un lieu, comme « agence web Fribourg » ou « restaurant près de moi ». C'est souvent le levier le plus rentable pour une entreprise de proximité.",
      },
      {
        q: "Mon site doit-il être refait pour être bien référencé ?",
        a: "Pas forcément. Nous commençons par un audit : s'il suffit d'optimiser l'existant, nous le faisons. Si le site est trop limité techniquement, nous vous le dirons honnêtement.",
      },
    ],
  },
  {
    id: "maintenance",
    metaTitle: "Maintenance de site internet à Fribourg",
    metaDescription:
      "Maintenance de site internet à Fribourg : mises à jour, sécurité, performances et petites modifications pour un site toujours fiable et rapide.",
    h1: "Maintenance de site web à Fribourg",
    intro: [
      "Un site internet, c'est comme un local commercial : il doit rester propre, sûr et accueillant. Sans entretien, il devient lent, vulnérable et finit par donner une mauvaise image de votre entreprise.",
      "Avec notre service de maintenance, votre site reste à jour, sécurisé et performant, sans que vous ayez à y penser. Et quand vous avez besoin d'une modification, il suffit de nous écrire.",
    ],
    featuresTitle: "Ce que comprend la maintenance",
    features: [
      { title: "Mises à jour", description: "Votre site et ses composants restent à jour pour fonctionner correctement." },
      { title: "Sécurité", description: "Surveillance et correctifs pour protéger votre site et les données de vos visiteurs." },
      { title: "Performances", description: "Un site qui reste rapide au fil du temps, pour vos visiteurs comme pour Google." },
      { title: "Petites modifications", description: "Horaires, textes, photos ou nouvelle actualité : nous mettons à jour vos contenus." },
      { title: "Support réactif", description: "Un interlocuteur joignable du lundi au samedi pour répondre à vos questions." },
      { title: "Sur votre hébergement", description: "Nous intervenons directement sur votre hébergement actuel." },
    ],
    audienceTitle: "Idéal si…",
    audience: [
      "Vous n'avez pas le temps de vous occuper de votre site",
      "Vous voulez éviter les pannes et les failles de sécurité",
      "Vous modifiez régulièrement vos horaires, offres ou contenus",
      "Vous souhaitez un interlocuteur de confiance pour votre site",
    ],
    faq: [
      {
        q: "Pourquoi entretenir son site internet ?",
        a: "Un site non entretenu devient progressivement plus lent, moins sûr et peut cesser de fonctionner correctement. La maintenance évite ces problèmes et protège votre image.",
      },
      {
        q: "Puis-je demander des modifications de contenu ?",
        a: "Oui, les petites modifications (textes, horaires, photos) font partie du service. Il suffit de nous écrire.",
      },
      {
        q: "Mon site n'a pas été créé par Digitaria, pouvez-vous l'entretenir ?",
        a: "Oui, nous intervenons aussi sur des sites existants, directement sur votre hébergement actuel.",
      },
      {
        q: "Comment vous contacter en cas de problème ?",
        a: "Par e-mail ou par téléphone, du lundi au samedi de 9h à 18h.",
      },
    ],
  },
];

export function getServicePage(id: string) {
  return servicePages.find((p) => p.id === id);
}
