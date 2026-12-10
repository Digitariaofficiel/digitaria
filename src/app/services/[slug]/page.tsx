import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, site, testimonials } from "@/content/site";
import { getServicePage } from "@/content/service-pages";
import { posts } from "@/content/blog";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { FaqList } from "@/components/sections/FaqList";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight, Check } from "@/components/ui/Icons";
import { openGraph } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

function load(slug: string) {
  const service = services.find((s) => s.slug === slug);
  const page = service && getServicePage(service.id);
  return service && page ? { service, page } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = load((await params).slug);
  if (!data) return {};
  const url = `/services/${data.service.slug}/`;
  return {
    title: data.page.metaTitle,
    description: data.page.metaDescription,
    alternates: { canonical: url },
    openGraph: openGraph({ url, title: `${data.page.metaTitle} · Digitaria`, description: data.page.metaDescription }),
  };
}

export default async function ServicePage({ params }: Props) {
  const data = load((await params).slug);
  if (!data) notFound();
  const { service, page } = data;
  const url = `${site.url}/services/${service.slug}/`;
  const others = services.filter((s) => s.id !== service.id);
  const related = posts.filter((p) => p.relatedService === service.id);
  const quote = testimonials[0];

  return (
    <>
      <Navbar base="/" />
      <main>
        {/* En-tête */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="container-x">
            <Breadcrumbs items={[{ name: "Services", href: "/#services" }, { name: service.title, href: `/services/${service.slug}/` }]} />
            <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="anim-fade-up block" style={{ animationDelay: "0.05s" }}>
                  <Eyebrow>{service.kicker}</Eyebrow>
                </span>
                <SplitText as="h1" immediate delay={0.1} className="mt-6 text-[44px] leading-[1.02] sm:text-6xl lg:text-[72px] text-balance">
                  {page.h1}
                </SplitText>
                <div className="anim-fade-up mt-7 max-w-[38rem] space-y-4 text-lg leading-relaxed text-mute" style={{ animationDelay: "0.5s" }}>
                  {page.intro.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </div>
                <div className="anim-fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.65s" }}>
                  <Button href="#contact">Parler de mon projet</Button>
                  <Button href="/#realisations" variant="outline">
                    Voir nos réalisations
                  </Button>
                </div>
              </div>
              <div className="anim-rise lg:col-span-5" style={{ animationDelay: "0.3s" }}>
                <div className="grain relative aspect-[4/3.6] overflow-hidden rounded-panel bg-blue p-6 sm:p-9">
                  <div aria-hidden className="absolute -right-20 -bottom-20 size-64 rounded-full bg-sky/50 blur-3xl" />
                  <div className="relative h-full">
                    <ServiceVisual kind={service.visual} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ce qui est inclus */}
        <section className="section-y bg-white">
          <div className="container-x">
            <SectionHeading eyebrow="Inclus" title={page.featuresTitle} />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 0.08} className="rounded-card border border-line bg-paper p-7">
                  <span className="grid size-11 place-items-center rounded-full bg-blue text-white">
                    <Check className="size-5" />
                  </span>
                  <h3 className="mt-6 text-2xl tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{f.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pour qui + preuve sociale */}
        <section className="section-y">
          <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Pour qui" title={page.audienceTitle} />
              <ul className="mt-10 flex flex-col divide-y divide-line border-y border-line">
                {page.audience.map((a, i) => (
                  <li key={a} className="py-5">
                    <Reveal delay={i * 0.06} className="flex items-center gap-4 text-[17px]">
                      <span className="font-display text-sm text-blue">0{i + 1}</span>
                      {a}
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
            {quote && (
              <Reveal delay={0.15} className="self-end lg:col-span-5">
                <figure className="rounded-panel bg-blue p-8 text-white sm:p-10">
                  <span className="flex gap-1 text-sun" aria-label="5 étoiles sur 5">
                    {"★★★★★"}
                  </span>
                  <blockquote className="mt-5 font-display text-[22px] leading-snug tracking-[-0.02em]">« {quote.quote} »</blockquote>
                  <figcaption className="mt-6 text-sm text-white/70">
                    <span className="font-medium text-white">{quote.name}</span> · {quote.role}
                  </figcaption>
                </figure>
              </Reveal>
            )}
          </div>
        </section>

        <Process />

        {/* FAQ du service */}
        <section className="section-y">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="FAQ" title={`Questions fréquentes : ${service.title.toLowerCase()}`} />
            </div>
            <div className="lg:col-span-7">
              <FaqList items={page.faq} />
            </div>
          </div>
        </section>

        {/* Maillage interne : autres services + articles */}
        <section className="pb-[88px] lg:pb-32">
          <div className="container-x">
            <SectionHeading eyebrow="À découvrir aussi" title="Nos autres services" />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {others.map((o, i) => (
                <Reveal key={o.id} delay={i * 0.08}>
                  <Link
                    href={`/services/${o.slug}/`}
                    className="group flex h-full flex-col justify-between gap-10 rounded-card border border-line bg-white p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-blue"
                  >
                    <div>
                      <span className="text-sm text-mute">{o.kicker}</span>
                      <h3 className="mt-2 text-[26px] tracking-tight">{o.title}</h3>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[15px] font-medium text-blue">
                      En savoir plus
                      <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
            {related.length > 0 && (
              <div className="mt-12 flex flex-col gap-3">
                {related.map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex items-center justify-between gap-6 rounded-card bg-ink p-6 text-white sm:p-7">
                    <span>
                      <span className="text-sm text-lime">Conseil · {p.readingTime} de lecture</span>
                      <span className="mt-1 block font-display text-xl tracking-tight sm:text-2xl">{p.title}</span>
                    </span>
                    <ArrowUpRight className="size-6 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <Contact defaultService={service.title} title="Parlons de votre projet" />
      </main>
      <Footer base="/" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: page.h1,
          serviceType: service.title,
          description: page.metaDescription,
          url,
          provider: { "@id": `${site.url}/#business` },
          areaServed: [
            { "@type": "City", name: "Fribourg" },
            { "@type": "AdministrativeArea", name: "Canton de Fribourg" },
            { "@type": "Place", name: "Suisse romande" },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
