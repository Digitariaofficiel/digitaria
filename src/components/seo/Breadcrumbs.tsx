import Link from "next/link";
import { site } from "@/content/site";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; href: string };

/** Fil d'Ariane visible + données structurées BreadcrumbList. */
export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  const all = [{ name: "Accueil", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Fil d'Ariane" className={dark ? "text-white/60" : "text-mute"}>
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i < all.length - 1 ? (
                <>
                  <Link href={c.href} className="hover:underline">
                    {c.name}
                  </Link>
                  <span aria-hidden>/</span>
                </>
              ) : (
                <span aria-current="page" className={dark ? "text-white" : "text-ink"}>
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${site.url}${c.href}`,
          })),
        }}
      />
    </>
  );
}
