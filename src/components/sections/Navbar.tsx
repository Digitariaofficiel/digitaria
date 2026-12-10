"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { scrollToHash } from "@/lib/scroll";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ArrowUpRight, socialIcons } from "@/components/ui/Icons";

/**
 * `base` = "/" sur les pages secondaires : les ancres renvoient alors vers l'accueil.
 * `localContact` : la page possède sa propre section #contact.
 */
export function Navbar({ base = "", localContact = true }: { base?: string; localContact?: boolean }) {
  const resolve = (href: string) => (href.startsWith("#") && !(href === "#contact" && localContact) ? `${base}${href}` : href);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev && !open);
  });

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const go = (href: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (!href.startsWith("#")) return; // lien vers une autre page : navigation normale
    e.preventDefault();
    requestAnimationFrame(() => scrollToHash(href, lenis));
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="anim-fade-in fixed inset-x-0 top-0 z-50 pt-3"
      >
        <div className="container-x">
          <nav
            aria-label="Navigation principale"
            className={cn(
              "flex h-[68px] items-center justify-between rounded-[18px] pr-2.5 pl-4 transition-all duration-500",
              scrolled || open
                ? "border border-line/80 bg-paper/80 shadow-[0_10px_40px_-20px_rgb(13_15_43/0.25)] backdrop-blur-xl"
                : "border border-transparent",
            )}
          >
            <a href={base ? "/" : "#top"} aria-label="Digitaria, agence web à Fribourg — accueil" onClick={go(base ? "/" : "#top")}>
              <Logo />
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {nav.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={resolve(item.href)}
                    className="group relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] text-ink/80 transition-colors hover:text-ink"
                  >
                    <span className="font-display text-[11px] text-mute/70 tabular-nums">0{i + 1}</span>
                    <span className="relative">
                      {item.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-blue transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <span className="hidden sm:block">
                <Button href={resolve("#contact")} className="h-12">
                  Contactez-nous
                </Button>
              </span>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                className="relative grid size-12 place-items-center rounded-btn bg-blue text-white lg:hidden"
              >
                <span
                  className={cn(
                    "absolute h-[1.5px] w-5 bg-current transition-transform duration-500 ease-out-expo",
                    open ? "rotate-45" : "-translate-y-[4px]",
                  )}
                />
                <span
                  className={cn(
                    "absolute h-[1.5px] w-5 bg-current transition-transform duration-500 ease-out-expo",
                    open ? "-rotate-45" : "translate-y-[4px]",
                  )}
                />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-blue px-5 pt-28 pb-8 text-white lg:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-white/10">
                  <motion.a
                    href={resolve(item.href)}
                    onClick={go(resolve(item.href))}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-between py-4"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-display text-sm text-lime">0{i + 1}</span>
                      <span className="font-display text-4xl tracking-tight">{item.label}</span>
                    </span>
                    <ArrowUpRight className="size-6 text-white/50" />
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-auto flex flex-col gap-6"
            >
              <Button href={resolve("#contact")} variant="lime" onClick={go(resolve("#contact"))} className="w-full">
                Discutons de votre projet
              </Button>
              <div className="flex items-center justify-between text-sm text-white/75">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <div className="flex gap-3">
                  {site.socials.map((s) => {
                    const Icon = socialIcons[s.icon];
                    return (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                        <Icon className="size-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
