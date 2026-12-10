"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

/** `highlight` : surlignage bleu qui se dessine une fois le mot arrivé. */
type Segment = { text: string; className?: string; highlight?: boolean };

type Props = {
  /** Texte simple, ou segments pour mettre en valeur certains mots. */
  children: string | Segment[];
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  /**
   * Anime immédiatement au chargement, en CSS pur (pas besoin d'attendre le JS) :
   * à utiliser pour le contenu au-dessus de la ligne de flottaison (LCP).
   */
  immediate?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;
const mask = "inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top";

function toWords(children: Props["children"]) {
  const segments: Segment[] = typeof children === "string" ? [{ text: children }] : children;
  return segments.flatMap((seg) =>
    seg.text
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ w, className: seg.className, highlight: seg.highlight })),
  );
}

/**
 * Titre révélé mot par mot, chaque mot glissant depuis un masque.
 * Les mots restent du vrai texte séparé par de vrais espaces (lisible par Google
 * et les lecteurs d'écran).
 */
export function SplitText({ children, as = "h2", className, delay = 0, stagger = 0.06, immediate = false }: Props) {
  const words = toWords(children);

  if (immediate) {
    const Tag = as;
    const highlightDelay = (i: number) => delay + i * stagger + 0.55;
    return (
      <Tag className={className}>
        {words.map(({ w, className: wc, highlight }, i) => (
          <span key={i}>
            <span className={mask}>
              <span
                className={cn("inline-block", highlight ? "anim-word-flat relative isolate px-[0.14em]" : "anim-word", wc)}
                style={{ animationDelay: `${delay + i * stagger}s` }}
              >
                {highlight ? (
                  <>
                    <span
                      aria-hidden
                      className="anim-hl absolute inset-x-0 top-[0.08em] bottom-0 -z-10 rounded-[0.18em] bg-blue"
                      style={{ animationDelay: `${highlightDelay(i)}s` }}
                    />
                    <span className="anim-hl-text relative" style={{ animationDelay: `${highlightDelay(i) + 0.2}s` }}>
                      {w}
                    </span>
                  </>
                ) : (
                  w
                )}
              </span>
            </span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </Tag>
    );
  }

  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map(({ w, className: wc }, i) => (
        <span key={i}>
          <span className={mask}>
            <motion.span
              className={cn("inline-block", wc)}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
