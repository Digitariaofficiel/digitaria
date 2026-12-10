"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { projects, type Project } from "@/content/site";
import { cn } from "@/lib/cn";
import { ArrowBox, RollText } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Work() {
  const [first, ...rest] = projects;

  return (
    <section id="realisations" className="section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Réalisations"
            title="Des projets dont nous sommes fiers"
            lead="Chaque site est conçu sur mesure, pour l'image et les objectifs de nos clients."
          />
        </div>

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12">
          {first && <ProjectCard project={first} large className="lg:col-span-8" />}

          <Reveal delay={0.15} className="lg:col-span-4">
            <a
              href="#contact"
              className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-panel bg-blue p-8 text-white sm:p-9"
            >
              <div aria-hidden className="absolute -top-16 -right-16 size-56 rounded-full border-[28px] border-white/10 transition-transform duration-1000 ease-out-expo group-hover:scale-125" />
              <span className="font-display text-sm text-white/60">Prochain projet</span>
              <div>
                <p className="font-display text-[40px] leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl">
                  Et si le prochain, c&apos;était le vôtre&nbsp;?
                </p>
                <p className="mt-4 text-[15px] text-white/70">Parlez-nous de votre activité, nous vous proposons une solution adaptée à vos objectifs.</p>
                <span className="mt-8 inline-flex items-center gap-3 font-medium text-white">
                  Lancer mon projet
                  <span className="grid size-11 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </span>
              </div>
            </a>
          </Reveal>

          {rest.map((p) => (
            <ProjectCard key={p.name} project={p} className={rest.length % 3 === 0 ? "lg:col-span-4" : "lg:col-span-6"} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p, large = false, className }: { project: Project; large?: boolean; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(8% 6% 8% 6% round 32px)", "inset(0% 0% 0% 0% round 32px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <motion.a
      ref={ref}
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ clipPath: clip }}
      className={cn("group relative flex flex-col overflow-hidden rounded-panel bg-ink", className)}
    >
      <div className={cn("relative overflow-hidden", large ? "aspect-[16/11] sm:aspect-[16/10]" : "aspect-[16/9]")}>
        <motion.img
          src={p.image}
          alt={`Aperçu du site ${p.name}`}
          style={{ scale }}
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-top transition-[filter] duration-700 group-hover:brightness-110"
        />
        {large && <div className="absolute inset-0 hidden bg-gradient-to-t from-ink/90 via-ink/10 to-transparent sm:block" />}
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col gap-5 p-6 text-white",
          large ? "sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:items-end sm:justify-between sm:p-9" : "justify-between sm:p-8",
        )}
      >
        <div>
          <div className="flex flex-wrap gap-2">
            {p.services.map((s) => (
              <span key={s} className="rounded-full bg-white/10 px-3 py-1 text-xs backdrop-blur">
                {s}
              </span>
            ))}
          </div>
          <h3 className={cn("mt-4 tracking-tight", large ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl")}>{p.name}</h3>
          <p className="mt-1 text-sm text-white/55">{p.category}</p>
          <p className="mt-2 max-w-md text-[15px] text-white/70">{p.description}</p>
        </div>
        <span className={cn("inline-flex shrink-0 items-center gap-3 self-start rounded-btn bg-white py-1.5 pr-1.5 pl-5 text-[15px] font-medium text-ink", large && "sm:self-auto")}>
          <RollText>Voir le site</RollText>
          <ArrowBox className="bg-blue text-white" />
        </span>
      </div>
    </motion.a>
  );
}
