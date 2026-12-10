"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { process } from "@/content/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

/** Seuils de progression (0 → 1) où chaque étape s'allume, et segments des flèches. */
const STEP_AT = [0, 0.28, 0.54, 0.8];
const SEGMENTS: [number, number][] = [
  [0.06, 0.28],
  [0.32, 0.54],
  [0.58, 0.8],
  [0.84, 1],
];

/** Position de chaque étape dans le carré (sens horaire). */
const PLACE = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-3 lg:row-start-3",
  "lg:col-start-1 lg:row-start-3",
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, "change", (p) => {
    const next = STEP_AT.filter((t) => p >= t).length - 1;
    setActive(Math.max(0, next));
  });

  return (
    <section id="methode" className="pt-[88px] lg:pt-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Méthode"
          title="Un processus simple, centré sur vos objectifs"
          lead="Pas de jargon ni de mauvaise surprise. Vous savez à chaque instant où en est votre projet."
        />
      </div>

      {/* Desktop : schéma carré piloté par le scroll */}
      <div ref={ref} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container-x">
            <div
              role="list"
              className="mx-auto grid max-w-[1100px] grid-cols-[minmax(0,360px)_1fr_minmax(0,360px)] grid-rows-[auto_minmax(180px,220px)_auto]"
            >
              {process.map((step, i) => (
                <StepCard key={step.title} index={i} title={step.title} description={step.description} active={active} className={PLACE[i]} />
              ))}

              {/* Flèches du carré */}
              <Connector progress={progress} range={SEGMENTS[0]} dir="right" className="col-start-2 row-start-1 self-center" />
              <Connector progress={progress} range={SEGMENTS[1]} dir="down" className="col-start-3 row-start-2 justify-self-center" />
              <Connector progress={progress} range={SEGMENTS[2]} dir="left" className="col-start-2 row-start-3 self-center" />
              <Connector progress={progress} range={SEGMENTS[3]} dir="up" label="Suivi" className="col-start-1 row-start-2 justify-self-center" />

              <Hub progress={progress} active={active} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablette : timeline verticale */}
      <MobileTimeline />
    </section>
  );
}

function StepCard({
  index,
  title,
  description,
  active,
  className,
}: {
  index: number;
  title: string;
  description: string;
  active: number;
  className?: string;
}) {
  const done = index <= active;
  const current = index === active;
  return (
    <div role="listitem" className={cn("relative", className)}>
      <motion.div
        animate={{ scale: current ? 1.04 : 1, y: current ? -4 : 0 }}
        transition={{ duration: 0.6, ease }}
        className={cn(
          "relative overflow-hidden rounded-card border p-6 transition-colors duration-700",
          done ? "border-blue bg-blue text-white" : "border-line bg-white text-ink",
          current && "shadow-[0_30px_60px_-25px_rgb(58_71_222/0.65)]",
        )}
      >
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "grid size-10 place-items-center rounded-full font-display text-sm transition-colors duration-700",
              done ? "bg-lime text-ink" : "bg-paper text-mute",
            )}
          >
            0{index + 1}
          </span>
          <span className={cn("text-[13px] transition-colors duration-700", done ? "text-white/70" : "text-mute")}>
            Étape {index + 1}
          </span>
        </div>
        <h3 className="mt-5 text-[28px] tracking-tight">{title}</h3>
        <p className={cn("mt-2 text-[15px] leading-relaxed transition-colors duration-700", done ? "text-white/75" : "text-mute")}>
          {description}
        </p>
        {/* Balayage lumineux à l'activation */}
        <AnimatePresence>
          {current && (
            <motion.span
              aria-hidden
              initial={{ x: "-120%" }}
              animate={{ x: "320%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function Connector({
  progress,
  range,
  dir,
  label,
  className,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  dir: "right" | "down" | "left" | "up";
  label?: string;
  className?: string;
}) {
  const fill = useTransform(progress, range, [0, 1], { clamp: true });
  const headOpacity = useTransform(progress, [range[1] - 0.04, range[1]], [0, 1]);
  const horizontal = dir === "right" || dir === "left";
  const origin = { right: "left", left: "right", down: "top", up: "bottom" }[dir];
  const rotate = { right: 0, down: 90, left: 180, up: 270 }[dir];

  return (
    <div
      aria-hidden
      className={cn(
        "relative flex items-center justify-center",
        horizontal ? "mx-7 h-10 w-[calc(100%-56px)]" : "my-7 h-[calc(100%-56px)] w-10",
        className,
      )}
    >
      <div className={cn("absolute rounded-full", horizontal ? "inset-x-0 top-1/2 h-[3px] -translate-y-1/2" : "inset-y-0 left-1/2 w-[3px] -translate-x-1/2")}>
        <div
          className={cn(
            "size-full rounded-full",
            dir === "up" ? "bg-[repeating-linear-gradient(to_bottom,var(--color-line)_0_6px,transparent_6px_12px)]" : "bg-line",
          )}
        />
        <motion.div
          style={{ [horizontal ? "scaleX" : "scaleY"]: fill, transformOrigin: origin }}
          className="absolute inset-0 rounded-full bg-blue"
        />
      </div>
      {/* Pointe de flèche */}
      <motion.span
        style={{ opacity: headOpacity }}
        className={cn(
          "absolute grid size-8 place-items-center rounded-full bg-blue text-white",
          {
            right: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
            left: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
            down: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
            up: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
          }[dir],
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          style={{ transform: `rotate(${rotate}deg)` }}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </motion.span>
      {label && (
        <span className="relative rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium whitespace-nowrap text-mute">
          {label}
        </span>
      )}
    </div>
  );
}

function Hub({ progress, active }: { progress: MotionValue<number>; active: number }) {
  const dash = useTransform(progress, [0, 1], [1, 0]);
  const label = "ANALYSE • DESIGN • DÉVELOPPEMENT • MISE EN LIGNE • ";

  return (
    <div aria-hidden className="col-start-2 row-start-2 grid place-items-center">
      <div className="relative size-[190px]">
        {/* Anneau de progression */}
        <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90">
          <circle cx="100" cy="100" r="96" fill="none" stroke="var(--color-line)" strokeWidth="3" />
          <motion.circle
            cx="100"
            cy="100"
            r="96"
            fill="none"
            stroke="var(--color-blue)"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            style={{ strokeDashoffset: dash }}
          />
        </svg>
        {/* Texte circulaire en rotation */}
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          <defs>
            <path id="hub-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
          </defs>
          <text className="fill-mute font-sans text-[10.5px] font-medium tracking-[0.2em]">
            <textPath href="#hub-circle">{label}</textPath>
          </text>
        </motion.svg>
        {/* Cœur */}
        <div className="absolute inset-[44px] grid place-items-center rounded-full bg-blue text-white shadow-[0_20px_40px_-15px_rgb(58_71_222/0.7)]">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={active}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="font-display text-4xl tracking-tight"
            >
              0{active + 1}
            </motion.span>
          </AnimatePresence>
          <span className="absolute -top-2 -right-2 grid size-9 place-items-center rounded-xl bg-lime text-ink">
            <LogoMark className="size-6" />
          </span>
        </div>
      </div>
    </div>
  );
}

function MobileTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="container-x pt-14 pb-[88px] lg:hidden">
      <div className="relative">
        <div aria-hidden className="absolute top-2 bottom-2 left-[19px] w-[3px] rounded-full bg-line">
          <motion.div style={{ scaleY: line }} className="size-full origin-top rounded-full bg-blue" />
        </div>
        <ol ref={ref} className="relative flex flex-col gap-5 pl-14">
          {process.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal delay={i * 0.05}>
                <span className="absolute top-5 -left-14 grid size-10 place-items-center rounded-full bg-blue font-display text-sm text-white ring-4 ring-paper">
                  0{i + 1}
                </span>
                <div className="rounded-card border border-line bg-white p-6">
                  <span className="text-[13px] text-mute">Étape {i + 1}</span>
                  <h3 className="mt-1 text-2xl tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
