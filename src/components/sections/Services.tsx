"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { services, type Service } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceVisual } from "./ServiceVisual";

/** Thème de chaque carte, en alternance avec la palette Instagram. */
const themes = [
  { card: "bg-white text-ink border border-line", muted: "text-mute", tag: "border-line bg-paper", panel: "bg-blue", btn: "blue" as const },
  { card: "bg-blue text-white", muted: "text-white/70", tag: "border-white/20 bg-white/10", panel: "bg-ink", btn: "light" as const },
  { card: "bg-ink text-white", muted: "text-white/65", tag: "border-white/15 bg-white/5", panel: "bg-blue", btn: "lime" as const },
  { card: "bg-sky text-ink", muted: "text-ink/70", tag: "border-ink/10 bg-white/50", panel: "bg-blue", btn: "dark" as const },
];

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="services" className="section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Services" title="Tout ce qu'il faut pour réussir en ligne" />
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-[17px] leading-relaxed text-mute">
              Quatre expertises complémentaires pour lancer, moderniser, faire connaître et entretenir votre site.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="mt-14 flex flex-col gap-6 lg:mt-20 lg:gap-0">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} total={services.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service: s,
  index: i,
  total,
  progress,
}: {
  service: Service;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const t = themes[i % themes.length];
  // Les cartes déjà passées reculent légèrement quand la suivante vient se poser dessus
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.04]);

  return (
    <div
      className="lg:sticky lg:h-[calc(100vh-120px)] lg:max-h-[640px] lg:pb-10"
      style={{ top: `calc(110px + ${i * 26}px)` }}
    >
      <motion.article
        style={{ scale }}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "grid h-full origin-top gap-8 overflow-hidden rounded-panel p-6 shadow-[0_-20px_60px_-40px_rgb(13_15_43/0.45)] sm:p-10 lg:grid-cols-2 lg:gap-12",
          t.card,
        )}
      >
        <div className="flex flex-col">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm tabular-nums opacity-60">
              0{i + 1} / 0{total}
            </span>
            <span className="h-px flex-1 bg-current opacity-15" />
            <span className={cn("text-sm", t.muted)}>{s.kicker}</span>
          </div>
          <h3 className="mt-8 text-[38px] leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[56px]">{s.title}</h3>
          <p className={cn("mt-5 max-w-lg text-[17px] leading-relaxed", t.muted)}>{s.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.tags.map((tag) => (
              <li key={tag} className={cn("rounded-full border px-3.5 py-1.5 text-[13px]", t.tag)}>
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="#contact" variant={t.btn}>
                Parler de mon projet
              </Button>
              <Link
                href={`/services/${s.slug}/`}
                className="group/link inline-flex items-center gap-1.5 text-[15px] font-medium underline decoration-current/30 underline-offset-4 hover:decoration-current"
              >
                En savoir plus<span className="sr-only"> sur notre service « {s.title} »</span>
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:rotate-45" />
              </Link>
            </div>
          </div>
        </div>

        <div className={cn("grain relative min-h-[300px] overflow-hidden rounded-card p-5 sm:p-8", t.panel)}>
          <div aria-hidden className="absolute -right-20 -bottom-20 size-64 rounded-full bg-sky/40 blur-3xl" />
          <InView>
            <ServiceVisual kind={s.visual} />
          </InView>
        </div>
      </motion.article>
    </div>
  );
}

/** Ne monte l'illustration (et donc ses animations) qu'à l'entrée dans le viewport. */
function InView({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="relative h-full"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -20% 0px" }}
      variants={{ hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
