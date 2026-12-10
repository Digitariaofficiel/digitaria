import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { ArrowUpRight } from "@/components/ui/Icons";
import { formatDate } from "@/lib/date";
import { openGraph } from "@/lib/seo";

const description =
  "Guides pratiques sur la création de site, le référencement local et la performance web pour les indépendants et PME de Fribourg et de Suisse romande.";

export const metadata: Metadata = {
  title: "Conseils web pour indépendants et PME",
  description,
  alternates: { canonical: "/blog/" },
  openGraph: openGraph({ url: "/blog/", title: "Conseils web pour indépendants et PME · Digitaria", description }),
};

export default function BlogIndex() {
  return (
    <>
      <Navbar base="/" localContact={false} />
      <main>
        <section className="pt-32 pb-12 lg:pt-40">
          <div className="container-x">
            <Breadcrumbs items={[{ name: "Conseils", href: "/blog/" }]} />
            <span className="anim-fade-up mt-10 block">
              <Eyebrow>Conseils</Eyebrow>
            </span>
            <SplitText as="h1" immediate delay={0.1} className="mt-6 max-w-4xl text-[44px] leading-[1.02] sm:text-6xl lg:text-[72px] text-balance">
              Conseils web pour indépendants et PME
            </SplitText>
            <p className="anim-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-mute" style={{ animationDelay: "0.45s" }}>
              Des guides concrets, sans jargon, pour faire de votre site internet un vrai outil de développement : visibilité sur Google, vitesse, contenus qui convertissent.
            </p>
          </div>
        </section>

        <section className="pb-[88px] lg:pb-32">
          <div className="container-x grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link
                  href={`/blog/${p.slug}/`}
                  className={`group flex h-full min-h-[340px] flex-col justify-between gap-8 rounded-panel p-8 transition-all duration-500 ease-out-expo hover:-translate-y-1 ${
                    i === 0 ? "bg-blue text-white" : "border border-line bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className={`rounded-full px-3 py-1 ${i === 0 ? "bg-white/15" : "bg-paper"}`}>{p.category}</span>
                    <span className={i === 0 ? "text-white/70" : "text-mute"}>{p.readingTime}</span>
                  </div>
                  <div>
                    <h2 className="text-[28px] leading-[1.1] tracking-[-0.03em]">{p.title}</h2>
                    <p className={`mt-3 text-[15px] leading-relaxed ${i === 0 ? "text-white/75" : "text-mute"}`}>{p.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <time dateTime={p.date} className={`text-sm ${i === 0 ? "text-white/70" : "text-mute"}`}>
                      {formatDate(p.date)}
                    </time>
                    <span className={`grid size-11 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45 ${i === 0 ? "bg-lime text-ink" : "bg-blue text-white"}`}>
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="container-x mt-16">
            <div className="grain flex flex-col items-start justify-between gap-6 rounded-panel bg-ink p-8 text-white sm:p-12 lg:flex-row lg:items-center">
              <div>
                <p className="font-display text-3xl tracking-tight sm:text-4xl">Un projet de site en tête ?</p>
                <p className="mt-2 text-white/65">Parlons-en : nous vous répondons rapidement, sans engagement.</p>
              </div>
              <Button href="/#contact" variant="lime">
                Contactez-nous
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Conseils web · Digitaria",
          url: `${site.url}/blog/`,
          publisher: { "@id": `${site.url}/#business` },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}/`, datePublished: p.date })),
        }}
      />
    </>
  );
}
