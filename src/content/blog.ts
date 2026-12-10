/**
 * Articles du blog « Conseils ». Le contenu est en Markdown dans src/content/blog/<slug>.md
 * Ajoutez une entrée ici + le fichier .md pour publier un nouvel article.
 */
export type Post = {
  slug: string;
  title: string;
  /** Titre court pour Google (≤ 50 caractères, « · Digitaria » est ajouté) */
  seoTitle: string;
  description: string;
  date: string; // AAAA-MM-JJ
  readingTime: string;
  category: string;
  /** Service lié, pour le maillage interne */
  relatedService?: string;
};

export const posts: Post[] = [
  {
    slug: "referencement-local-fribourg",
    title: "Référencement local : comment apparaître sur Google à Fribourg",
    seoTitle: "Référencement local à Fribourg : le guide",
    description:
      "Fiche Google Business Profile, avis clients, annuaires locaux, contenus : le guide pratique pour être visible sur les recherches locales à Fribourg.",
    date: "2026-12-10",
    readingTime: "7 min",
    category: "Référencement",
    relatedService: "seo",
  },
  {
    slug: "site-lent-client-perdu",
    title: "Un site lent, c'est un client perdu : 7 façons d'accélérer votre site",
    seoTitle: "Site lent = client perdu : 7 façons d'accélérer",
    description:
      "Pourquoi la vitesse de votre site influence vos ventes et votre position sur Google, et 7 actions concrètes pour le rendre plus rapide.",
    date: "2026-12-10",
    readingTime: "6 min",
    category: "Performance",
    relatedService: "redesign",
  },
  {
    slug: "site-vitrine-elements-indispensables",
    title: "Site vitrine : les 8 éléments indispensables pour attirer des clients",
    seoTitle: "Site vitrine : 8 éléments indispensables",
    description:
      "Accroche claire, appels à l'action, avis, mobile, mentions légales… La checklist des éléments qu'un site vitrine doit absolument contenir.",
    date: "2026-12-10",
    readingTime: "6 min",
    category: "Création de site",
    relatedService: "creation",
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
