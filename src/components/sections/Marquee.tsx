import { marquee } from "@/content/site";
import { Sparkle } from "@/components/ui/Icons";

/** Bandeau défilant infini (CSS pur, mis en pause au survol). */
export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <section aria-label="Nos expertises" className="-rotate-1 bg-blue py-5 shadow-[0_20px_50px_-30px_rgb(58_71_222/0.7)]">
      <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]">
          {[...items, ...items].map((item, i) => (
            <li key={i} aria-hidden={i >= marquee.length} className="flex items-center">
              <span className="px-7 font-display text-2xl tracking-tight whitespace-nowrap text-white sm:text-3xl">{item}</span>
              <Sparkle className="size-4 text-lime" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
