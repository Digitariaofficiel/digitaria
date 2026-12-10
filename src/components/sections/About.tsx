import { about } from "@/content/site";
import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollText } from "@/components/ui/ScrollText";
import { Button } from "@/components/ui/Button";

export function About() {
  return (
    <section id="a-propos" className="section-y">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Reveal>
              <Eyebrow>{about.eyebrow}</Eyebrow>
            </Reveal>
          </div>
          <div className="lg:col-span-9">
            <ScrollText
              text={about.statement}
              className="font-display text-[28px] leading-[1.2] font-medium tracking-[-0.025em] text-ink sm:text-[36px] lg:text-[44px]"
            />
            <Reveal delay={0.1} className="mt-10">
              <Button href="#methode" variant="outline">
                Découvrir notre méthode
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="flex flex-col justify-between gap-10 bg-paper p-7 lg:p-8">
              <span className="font-display text-sm text-mute">0{i + 1}</span>
              <div>
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  className="block font-display text-5xl tracking-[-0.04em] text-ink lg:text-[56px]"
                />
                <p className="mt-3 max-w-[22ch] text-[15px] leading-snug text-mute">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
