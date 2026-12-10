import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Next.js ne fusionne pas `openGraph` en profondeur entre layout et pages :
 * chaque page doit fournir l'objet complet. Ce helper garantit image, locale, etc.
 */
export function openGraph(o: { url: string; title: string; description: string; type?: "website" | "article"; publishedTime?: string }): Metadata["openGraph"] {
  const base = {
    locale: "fr_CH",
    siteName: site.name,
    url: o.url,
    title: o.title,
    description: o.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Digitaria · Agence web à Fribourg" }],
  };
  return o.type === "article"
    ? { ...base, type: "article", publishedTime: o.publishedTime, authors: [site.name] }
    : { ...base, type: "website" };
}
