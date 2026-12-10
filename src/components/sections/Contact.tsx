"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { contact, site } from "@/content/site";
import { emailjsConfig } from "@/lib/emailjs";
import { cn } from "@/lib/cn";
import { ArrowBox, RollText } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Check, Clock, Mail, MapPin, Phone, socialIcons } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-btn border border-line bg-paper/60 px-4 py-3.5 text-[15px] text-ink placeholder:text-mute/60 transition-colors outline-none hover:border-ink/30 focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10";

/** `defaultService` pré-sélectionne un service (pages services). `title` permet un H2 adapté. */
export function Contact({ defaultService = "", title = contact.title }: { defaultService?: string; title?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Anti-spam : champ invisible rempli uniquement par les robots
    if (data.get("website")) return;

    setStatus("sending");
    setError("");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: String(data.get("name") ?? "").trim(),
          from_email: String(data.get("email") ?? "").trim(),
          phone_number: String(data.get("phone") ?? "").trim(),
          selected_service: String(data.get("service") ?? ""),
          message: String(data.get("message") ?? "").trim() || "Pas de message",
          to_email: site.email,
          host: window.location.hostname,
        },
        { publicKey: emailjsConfig.publicKey },
      );
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error("EmailJS:", err);
      setError(`L'envoi a échoué. Réessayez ou écrivez-nous directement à ${site.email}.`);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section-y">
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Panneau infos */}
          <div className="grain relative flex flex-col overflow-hidden rounded-panel bg-blue p-8 text-white sm:p-10 lg:col-span-5">
            <div aria-hidden className="absolute -bottom-32 -left-20 size-80 rounded-full bg-sky/50 blur-3xl" />
            <Reveal>
              <Eyebrow dark>{contact.eyebrow}</Eyebrow>
            </Reveal>
            <SplitText className="mt-6 text-[42px] leading-[1.02] text-white sm:text-[54px]">{title}</SplitText>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/75">{contact.lead}</p>
            </Reveal>

            <Reveal delay={0.25} className="mt-10 lg:mt-auto lg:pt-12">
              <ul className="flex flex-col divide-y divide-white/15 border-y border-white/15">
                <InfoRow icon={<Mail />} label="E-mail">
                  <a href={`mailto:${site.email}`} className="hover:text-lime">{site.email}</a>
                </InfoRow>
                <InfoRow icon={<Phone />} label="Téléphone">
                  <a href={site.phoneHref} className="hover:text-lime">{site.phone}</a>
                </InfoRow>
                <InfoRow icon={<Clock />} label="Disponibilités">
                  {site.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days} : {h.time}
                    </span>
                  ))}
                </InfoRow>
                <InfoRow icon={<MapPin />} label="Basés à">
                  {site.city}, Suisse
                </InfoRow>
              </ul>
              <div className="mt-6 flex gap-2">
                {site.socials.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Digitaria sur ${s.label}`}
                      className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Formulaire */}
          <Reveal delay={0.1} className="rounded-panel border border-line bg-white p-6 sm:p-10 lg:col-span-7">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                    className="grid size-20 place-items-center rounded-full bg-blue text-white"
                  >
                    <Check className="size-9" />
                  </motion.span>
                  <p className="mt-6 font-display text-3xl tracking-tight">Message bien reçu&nbsp;!</p>
                  <p className="mt-2 max-w-sm text-mute">Merci pour votre confiance. Nous revenons vers vous très rapidement.</p>
                  <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm font-medium underline underline-offset-4">
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" exit={{ opacity: 0 }} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
                  <Field label="Nom" required>
                    <input name="name" required autoComplete="name" placeholder="Votre nom" className={field} />
                  </Field>
                  <Field label="E-mail" required>
                    <input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.ch" className={field} />
                  </Field>
                  <Field label="Téléphone">
                    <input name="phone" type="tel" autoComplete="tel" placeholder="+41 ..." className={field} />
                  </Field>
                  <Field label="Service" required>
                    <select name="service" required defaultValue={defaultService} className={cn(field, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2355594f%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10")}>
                      <option value="" disabled>
                        Sélectionnez un service
                      </option>
                      {contact.serviceOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Votre projet" className="sm:col-span-2">
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Votre activité, vos objectifs, vos délais…"
                      className={cn(field, "resize-none")}
                    />
                  </Field>

                  {/* Honeypot */}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

                  <label className="flex cursor-pointer items-start gap-3 text-sm text-mute sm:col-span-2">
                    <input type="checkbox" required className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-blue" />
                    <span>
                      J&apos;ai lu et j&apos;accepte la{" "}
                      <Link href="/politique-de-confidentialite/" className="text-ink underline underline-offset-2">
                        politique de confidentialité
                      </Link>{" "}
                      et les{" "}
                      <Link href="/mentions-legales/" className="text-ink underline underline-offset-2">
                        mentions légales
                      </Link>
                      .
                    </span>
                  </label>

                  {status === "error" && (
                    <p role="alert" className="rounded-btn bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group inline-flex h-[56px] items-center justify-between gap-4 rounded-btn bg-blue py-1.5 pr-1.5 pl-6 text-[15px] font-medium text-white transition-colors hover:bg-blue-deep disabled:cursor-wait disabled:opacity-70"
                    >
                      <RollText>{status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}</RollText>
                      <ArrowBox className="bg-lime text-ink" />
                    </button>
                    <p className="text-[13px] text-mute">Sans engagement · Réponse par e-mail ou téléphone.</p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, required, className, children }: { label: string; required?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <label className={cn("flex flex-col gap-2", className)}>
      <span className="text-sm font-medium text-ink">
        {label}
        {required && <span className="text-mute"> *</span>}
      </span>
      {children}
    </label>
  );
}

function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-4 py-4">
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-lime [&>svg]:size-4">{icon}</span>
      <span className="flex flex-col">
        <span className="text-xs tracking-wide text-white/55 uppercase">{label}</span>
        <span className="mt-0.5 text-[15px] text-white/90">{children}</span>
      </span>
    </li>
  );
}
