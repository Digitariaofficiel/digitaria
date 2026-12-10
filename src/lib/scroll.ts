import type Lenis from "lenis";

/** Défile vers une ancre (#id), avec Lenis si disponible, sinon nativement. */
export function scrollToHash(hash: string, lenis?: Lenis) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  if (lenis) {
    lenis.start();
    lenis.scrollTo(target, { offset: -88 });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  history.replaceState(null, "", hash);
}
