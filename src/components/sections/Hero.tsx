"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { hero, projects, testimonials } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitText } from "@/components/ui/SplitText";
import { ArrowUpRight, Check } from "@/components/ui/Icons";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const featured = projects[0];

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Texte */}
        <div className="lg:col-span-7">
          {/* H1 = mot-clé local + accroche (le kicker fait partie du titre pour Google) */}
          <h1>
            <span className="anim-fade-up block" style={{ animationDelay: "0.1s" }}>
              <Eyebrow className="font-sans tracking-normal">{hero.eyebrow}</Eyebrow>
            </span>
            <span className="sr-only"> – </span>
            <SplitText
              as="span"
              immediate
              delay={0.05}
              stagger={0.045}
              className="mt-6 block text-[48px] leading-[1.02] sm:text-[68px] lg:text-[84px] xl:text-[92px] text-balance"
            >
              {[
                { text: hero.titleBefore },
                { text: hero.titleHighlight, highlight: true, className: "-mx-[0.04em]" },
                { text: hero.titleAfter },
              ]}
            </SplitText>
          </h1>

          <p className="anim-fade-up mt-7 max-w-[34rem] text-lg leading-relaxed text-mute" style={{ animationDelay: "0.75s" }}>
            {hero.lead}
          </p>

          <div className="anim-fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.9s" }}>
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <ul className="anim-fade-in mt-8 flex flex-col gap-2.5 text-sm text-mute sm:flex-row sm:gap-6" style={{ animationDelay: "1.1s" }}>
            {hero.reassurance.map((r) => (
              <li key={r} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-blue text-white">
                  <Check className="size-3" />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Visuel */}
        <div className="relative lg:col-span-5">
          <a
            href={featured.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Voir le site ${featured.name}, réalisé par Digitaria`}
            style={{ animationDelay: "0.35s" }}
            className="anim-rise group relative block aspect-[4/5] overflow-hidden rounded-panel bg-ink shadow-[0_40px_80px_-40px_rgb(13_15_43/0.5)] sm:aspect-[5/5] lg:aspect-[4/5]"
          >
            <motion.img
              src={featured.image}
              alt={`Site web du ${featured.category.toLowerCase()} ${featured.name} à Fribourg, réalisé par Digitaria`}
              width={1600}
              height={845}
              style={{ y: imgY }}
              className="absolute inset-0 h-[115%] w-full object-cover object-center transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-7">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                  <span className="size-2 animate-pulse-dot rounded-full bg-lime" />
                  Dernier projet · En ligne
                </span>
                <p className="mt-3 font-display text-3xl tracking-tight">{featured.name}</p>
                <p className="text-sm text-white/60">{featured.category}</p>
              </div>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </a>

          {/* Cartes flottantes */}
          <motion.div style={{ y: cardY }} className="pointer-events-none absolute -top-6 -left-4 sm:-left-10">
            <div
              style={{ animationDelay: "0.9s" }}
              className="anim-slide-left rounded-card border border-line bg-white/90 p-4 pr-6 shadow-[0_20px_50px_-25px_rgb(13_15_43/0.35)] backdrop-blur"
            >
              <div className="anim-float max-w-[220px]">
                <Stars />
                <p className="mt-2 font-display text-[17px] leading-snug tracking-tight">« Je recommande à 100&nbsp;% ! »</p>
                <p className="mt-1 text-xs text-mute">{testimonials[0]?.name} · {testimonials[0]?.role}</p>
              </div>
            </div>
          </motion.div>

          <div style={{ animationDelay: "1.05s" }} className="anim-slide-right absolute -right-2 bottom-28 sm:-right-8">
            <div
              className="anim-float-slow rounded-card bg-blue p-4 pr-6 text-white shadow-[0_20px_50px_-20px_rgb(58_71_222/0.6)]"
            >
              <p className="font-display text-3xl tracking-tight">1–2 sem.</p>
              <p className="mt-0.5 text-xs text-white/70">pour être en ligne</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stars() {
  return (
    <span className="flex gap-0.5 text-sun" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden>
          <path d="m10 1.5 2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7L10 1.5Z" />
        </svg>
      ))}
    </span>
  );
}
