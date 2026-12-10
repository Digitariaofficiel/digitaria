import { testimonials } from "@/content/site";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** S'affiche uniquement lorsqu'au moins un avis client est renseigné dans site.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="avis" className="pb-[88px] lg:pb-32">
      <div className="container-x">
        <SectionHeading eyebrow="Avis clients" title="Ils nous ont fait confiance" />
        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {testimonials.map((t, i) => {
            const featured = i === 0;
            return (
              <Reveal
                key={t.name}
                delay={i * 0.1}
                className={cn(
                  "relative flex flex-col justify-between gap-10 overflow-hidden rounded-panel p-8 sm:p-10",
                  featured
                    ? cn("bg-blue text-white lg:col-span-7", testimonials.length > 2 && "lg:row-span-2")
                    : "border border-line bg-white lg:col-span-5",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -top-6 right-6 font-display text-[180px] leading-none",
                    featured ? "text-white/10" : "text-blue/10",
                  )}
                >
                  “
                </span>
                <div>
                  <Stars />
                  <blockquote
                    className={cn(
                      "mt-6 font-display leading-snug tracking-[-0.02em]",
                      featured ? "text-[24px] sm:text-[28px]" : "text-[22px] sm:text-2xl",
                    )}
                  >
                    « {t.quote} »
                  </blockquote>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-full font-display text-lg",
                      featured ? "bg-lime text-ink" : "bg-blue text-white",
                    )}
                  >
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-medium">{t.name}</p>
                    <p className={cn("text-sm", featured ? "text-white/65" : "text-mute")}>{t.role}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Stars() {
  return (
    <span className="flex gap-1 text-sun" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-5" fill="currentColor" aria-hidden>
          <path d="m10 1.5 2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7L10 1.5Z" />
        </svg>
      ))}
    </span>
  );
}
