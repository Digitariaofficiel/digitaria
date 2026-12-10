"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { faq, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Mail, Phone, Plus } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading eyebrow="FAQ" title="Vos questions, nos réponses" />
            <Reveal delay={0.2} className="mt-10 rounded-card border border-line bg-white p-7">
              <p className="font-display text-2xl tracking-tight">Une autre question&nbsp;?</p>
              <p className="mt-2 text-[15px] text-mute">Écrivez-nous ou appelez-nous, du lundi au samedi de 9h à 18h.</p>
              <div className="mt-5 flex flex-col gap-2 text-[15px]">
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:underline">
                  <Mail className="size-4 text-mute" /> {site.email}
                </a>
                <a href={site.phoneHref} className="inline-flex items-center gap-2.5 hover:underline">
                  <Phone className="size-4 text-mute" /> {site.phone}
                </a>
              </div>
              <Button href="#contact" className="mt-6">
                Nous contacter
              </Button>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={item.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.05, ease }}
                className={cn(
                  "mb-3 rounded-card border transition-colors duration-500",
                  isOpen ? "border-blue bg-white shadow-[0_20px_50px_-35px_rgb(58_71_222/0.6)]" : "border-line bg-white/60 hover:bg-white",
                )}
              >
                <h3 className="font-sans text-base tracking-normal">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-btn-${i}`}
                    className="flex w-full items-center justify-between gap-6 p-6 text-left text-[17px] font-medium sm:p-7"
                  >
                    {item.q}
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 ease-out-expo",
                        isOpen ? "rotate-45 bg-blue text-white" : "bg-paper text-ink",
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                {/* Réponse toujours présente dans le HTML (indexable), simplement repliée */}
                <motion.div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="overflow-hidden"
                  inert={!isOpen}
                >
                  <p className="px-6 pb-7 text-[16px] leading-relaxed text-mute sm:px-7">{item.a}</p>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
