"use client";

import { motion } from "motion/react";
import type { Service } from "@/content/site";
import { Check } from "@/components/ui/Icons";

const ease = [0.22, 1, 0.36, 1] as const;
const item = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay: 0.1 + i * 0.07, ease },
});

/** Illustrations UI dessinées en CSS : légères, nettes et animées. */
export function ServiceVisual({ kind }: { kind: Service["visual"] }) {
  switch (kind) {
    case "build":
      return <Build />;
    case "redesign":
      return <Redesign />;
    case "seo":
      return <Seo />;
    case "care":
      return <Care />;
  }
}

function Browser({ children, url = "votre-site.ch" }: { children: React.ReactNode; url?: string }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-white shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </div>
        <div className="flex-1 rounded-md bg-white px-3 py-1 text-[11px] text-mute">{url}</div>
      </div>
      <div className="relative flex-1 p-5">{children}</div>
    </div>
  );
}

function Build() {
  return (
    <Browser>
      <motion.div {...item(0)} className="flex items-center justify-between">
        <div className="h-3 w-16 rounded-full bg-ink" />
        <div className="flex gap-2">
          <div className="h-2 w-8 rounded-full bg-line" />
          <div className="h-2 w-8 rounded-full bg-line" />
          <div className="h-5 w-14 rounded-md bg-ink" />
        </div>
      </motion.div>
      <motion.div {...item(1)} className="mt-7 space-y-2">
        <div className="h-5 w-4/5 rounded-md bg-ink" />
        <div className="h-5 w-3/5 rounded-md bg-ink" />
        <div className="mt-3 h-2 w-2/3 rounded-full bg-line" />
        <div className="h-2 w-1/2 rounded-full bg-line" />
      </motion.div>
      <motion.div {...item(2)} className="mt-5 h-7 w-28 rounded-md bg-lime" />
      <div className="mt-6 grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((i) => (
          <motion.div key={i} {...item(3 + i)} className="aspect-[4/3] rounded-lg bg-paper p-2">
            <div className="size-4 rounded bg-lime" />
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-line" />
          </motion.div>
        ))}
      </div>
    </Browser>
  );
}

function Redesign() {
  return (
    <div className="relative grid h-full grid-cols-2 overflow-hidden rounded-[18px] border border-white/10 shadow-2xl">
      <div className="bg-[#d9d4c7] p-4 grayscale">
        <span className="rounded bg-white/70 px-2 py-0.5 text-[10px] font-medium text-mute">Avant</span>
        <div className="mt-4 h-6 bg-[#7a6f5c]" />
        <div className="mt-2 grid grid-cols-3 gap-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-3 bg-[#a39a87]" />
          ))}
        </div>
        <div className="mt-3 space-y-1">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-1.5 bg-[#b5ad9b]" style={{ width: `${60 + ((i * 17) % 40)}%` }} />
          ))}
        </div>
        <div className="mt-3 h-12 bg-[#a39a87]" />
      </div>
      <div className="bg-white p-4">
        <span className="rounded bg-lime px-2 py-0.5 text-[10px] font-medium">Après</span>
        <motion.div {...item(0)} className="mt-5 space-y-1.5">
          <div className="h-4 w-11/12 rounded bg-ink" />
          <div className="h-4 w-2/3 rounded bg-ink" />
        </motion.div>
        <motion.div {...item(1)} className="mt-3 h-1.5 w-3/4 rounded-full bg-line" />
        <motion.div {...item(2)} className="mt-4 h-6 w-20 rounded-md bg-lime" />
        <motion.div {...item(3)} className="mt-5 aspect-video rounded-lg bg-paper" />
      </div>
      <motion.div
        initial={{ scaleY: 0 }}
        viewport={{ once: true }}
          whileInView={{ scaleY: 1 }}
        transition={{ duration: 0.8, ease }}
        className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 origin-top bg-lime"
      />
      <motion.div
        initial={{ scale: 0 }}
        viewport={{ once: true }}
          whileInView={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5, ease }}
        className="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-xs font-bold text-ink shadow-lg"
      >
        ⟷
      </motion.div>
    </div>
  );
}

function Seo() {
  const results = [
    { title: "Votre site · Votre activité à Fribourg", you: true },
    { title: "Concurrent A", you: false },
    { title: "Concurrent B", you: false },
  ];
  return (
    <Browser url="google.ch">
      <motion.div {...item(0)} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-mute">
        <span className="size-3 rounded-full border-2 border-mute/50" />
        votre activité fribourg
      </motion.div>
      <div className="mt-5 space-y-3">
        {results.map((r, i) => (
          <motion.div
            key={r.title}
            {...item(1 + i)}
            className={r.you ? "rounded-xl bg-lime/30 p-3 ring-1 ring-lime" : "p-3 opacity-50"}
          >
            <div className="flex items-center gap-2">
              <span className={`grid size-5 place-items-center rounded-full text-[10px] font-bold ${r.you ? "bg-ink text-lime" : "bg-line text-mute"}`}>
                {i + 1}
              </span>
              <span className="text-[13px] font-medium text-ink">{r.title}</span>
            </div>
            <div className="mt-2 ml-7 h-1.5 w-4/5 rounded-full bg-ink/10" />
            <div className="mt-1 ml-7 h-1.5 w-3/5 rounded-full bg-ink/10" />
          </motion.div>
        ))}
      </div>
      <svg viewBox="0 0 200 60" className="absolute right-5 bottom-4 w-28" aria-hidden>
        <motion.path
          d="M2 55 C40 50 60 42 90 32 S150 12 198 4"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          viewport={{ once: true }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease }}
        />
      </svg>
    </Browser>
  );
}

function Care() {
  const rows = ["Mises à jour", "Sécurité", "Performance", "Sauvegarde"];
  return (
    <div className="flex h-full flex-col rounded-[18px] border border-white/10 bg-ink-2 p-5 text-white shadow-2xl">
      <motion.div {...item(0)} className="flex items-center justify-between">
        <span className="text-sm text-white/60">État du site</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-lime/15 px-3 py-1 text-xs text-lime">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-lime" />
          Tout fonctionne
        </span>
      </motion.div>
      <div className="mt-5 space-y-2.5">
        {rows.map((r, i) => (
          <motion.div key={r} {...item(1 + i)} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
            <span className="text-sm">{r}</span>
            <span className="grid size-6 place-items-center rounded-full bg-lime text-ink">
              <Check className="size-3.5" />
            </span>
          </motion.div>
        ))}
      </div>
      <div className="mt-auto flex h-16 items-end gap-1.5 pt-5">
        {[40, 55, 48, 70, 62, 80, 74, 92, 86, 100].map((h, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            viewport={{ once: true }}
          whileInView={{ scaleY: 1 }}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.04, ease }}
            style={{ height: `${h}%` }}
            className="flex-1 origin-bottom rounded-sm bg-lime/80"
          />
        ))}
      </div>
    </div>
  );
}
