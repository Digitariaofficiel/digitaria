import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { getPost, posts } from "@/content/blog";
import { services, site } from "@/content/site";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitText } from "@/components/ui/SplitText";
import { ArrowUpRight } from "@/components/ui/Icons";
import { formatDate } from "@/lib/date";
import { openGraph } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}/`;
  return {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: url },
    openGraph: openGraph({ type: "article", url, title: post.title, description: post.description, publishedTime: post.date }),
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const md = readFileSync(path.join(process.cwd(), "src/content/blog", `${post.slug}.md`), "utf8");
  const service = services.find((s) => s.id === post.relatedService);
  const others = posts.filter((p) => p.slug !== post.slug);
  const url = `${site.url}/blog/${post.slug}/`;

  return (
    <>
      <Navbar base="/" localContact={false} />
      <main className="pt-32 lg:pt-40">
        <article>
          <header className="container-x">
            <Breadcrumbs items={[{ name: "Conseils", href: "/blog/" }, { name: post.title, href: `/blog/${post.slug}/` }]} />
            <div className="mx-auto mt-12 max-w-3xl">
              <span className="anim-fade-up block">
                <Eyebrow>{post.category}</Eyebrow>
              </span>
              <SplitText as="h1" immediate delay={0.1} stagger={0.04} className="mt-6 text-[38px] leading-[1.05] sm:text-5xl lg:text-[58px] text-balance">
                {post.title}
              </SplitText>
              <p className="anim-fade-up mt-6 text-lg leading-relaxed text-mute" style={{ animationDelay: "0.4s" }}>
                {post.description}
              </p>
              <p className="anim-fade-in mt-6 flex flex-wrap gap-x-4 gap-y-1 border-y border-line py-4 text-sm text-mute" style={{ animationDelay: "0.5s" }}>
                <span>
                  Par <span className="font-medium text-ink">{site.name}</span>
                </span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden>·</span>
                <span>{post.readingTime} de lecture</span>
              </p>
            </div>
          </header>

          <div className="container-x">
            <div className="prose-dg mx-auto mt-12 max-w-3xl">
              <Markdown>{md}</Markdown>
            </div>
          </div>
        </article>

        {/* Appel à l'action + maillage interne */}
        <section className="container-x mx-auto mt-20 max-w-3xl pb-[88px] lg:pb-32">
          {service && (
            <div className="grain rounded-panel bg-blue p-8 text-white sm:p-10">
              <p className="text-sm text-white/70">Besoin d&apos;un coup de main ?</p>
              <p className="mt-2 font-display text-3xl tracking-tight">{service.title} à Fribourg</p>
              <p className="mt-3 text-white/75">{service.description}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href={`/services/${service.slug}/`} variant="light">
                  Découvrir le service
                </Button>
                <Button href="/#contact" variant="lime">
                  Nous contacter
                </Button>
              </div>
            </div>
          )}

          <h2 className="mt-16 text-3xl tracking-tight">À lire aussi</h2>
          <div className="mt-6 flex flex-col gap-3">
            {others.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex items-center justify-between gap-6 rounded-card border border-line bg-white p-6 transition-colors hover:border-blue">
                <span>
                  <span className="text-sm text-mute">
                    {p.category} · {p.readingTime}
                  </span>
                  <span className="mt-1 block font-display text-xl tracking-tight">{p.title}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-blue transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer base="/" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: "fr-CH",
          mainEntityOfPage: url,
          url,
          image: `${site.url}/og.png`,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@id": `${site.url}/#business` },
        }}
      />
    </>
  );
}
