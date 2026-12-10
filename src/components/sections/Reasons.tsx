import { reasons } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

export function Reasons() {
  return (
    <section id="pourquoi" className="px-3 sm:px-5">
      <div className="grain relative section-y overflow-hidden rounded-panel bg-blue text-white">
        <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-sky/40 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 size-[300px] rounded-full border-[40px] border-white/5" />
        <div className="container-x">
          <SectionHeading
            dark
            eyebrow="Pourquoi Digitaria"
            title="Une agence à taille humaine, des résultats concrets"
            lead="Nous nous distinguons par une approche centrée sur vous et un engagement : livrer un site de qualité, dans les délais."
          />

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal
                key={r.title}
                delay={i * 0.08}
                className={cn(
                  "group flex min-h-[300px] flex-col justify-between rounded-card p-7 transition-colors duration-500",
                  i === 1 ? "bg-lime text-ink" : "border border-white/15 bg-white/[0.07] backdrop-blur-sm hover:bg-white/[0.12]",
                )}
              >
                <span
                  className={cn(
                    "font-display text-[44px] leading-none tracking-[-0.04em]",
                    i === 1 ? "text-blue" : "text-lime",
                  )}
                >
                  {r.highlight}
                </span>
                <div>
                  <h3 className="text-2xl tracking-tight">{r.title}</h3>
                  <p className={cn("mt-3 text-[15px] leading-relaxed", i === 1 ? "text-ink/70" : "text-white/70")}>
                    {r.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
