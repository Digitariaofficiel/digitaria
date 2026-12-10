import Link from "next/link";
import { nav, services, site } from "@/content/site";
import { posts } from "@/content/blog";
import { Logo } from "@/components/ui/Logo";
import { socialIcons } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

/** `base` = "/" sur les pages secondaires pour que les ancres pointent vers l'accueil. */
export function Footer({ base = "" }: { base?: string }) {
  const year = new Date().getFullYear();

  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="grain overflow-hidden rounded-panel bg-ink text-white">
        <div className="container-x pt-16 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <Logo light />
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/60">
                Agence web à Fribourg. Création, refonte, référencement et maintenance de sites pour indépendants et PME en Suisse romande.
              </p>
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
            </div>

            <FooterCol title="Navigation" className="lg:col-span-2">
              {nav.map((n) => (
                <FooterLink key={n.href} href={n.href.startsWith("#") ? `${base}${n.href}` : n.href}>
                  {n.label}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Services" className="lg:col-span-2">
              {services.map((s) => (
                <FooterLink key={s.id} href={`/services/${s.slug}/`}>
                  {s.title}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Conseils" className="lg:col-span-2">
              {posts.map((p) => (
                <FooterLink key={p.slug} href={`/blog/${p.slug}/`}>
                  {p.title.split(" : ")[0]}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Contact" className="lg:col-span-3">
              <li className="text-white/60">Fribourg, Suisse</li>
              <FooterLink href={`mailto:${site.email}`}>{site.email}</FooterLink>
              <FooterLink href={site.phoneHref}>{site.phone}</FooterLink>
              <li className="text-white/60">Lun – Sam · 9h – 18h</li>
              <li className="mt-2 flex items-center gap-3 text-white/60">
                Paiement sécurisé
                <span className="rounded-md bg-white px-2 py-1">
                  <img src="/twint.png" alt="TWINT" className="h-4 w-auto" loading="lazy" />
                </span>
              </li>
            </FooterCol>
          </div>
        </div>

        {/* Signature géante */}
        <Reveal y={60} className="container-x mt-16 select-none" aria-hidden>
          <p className="translate-y-[18%] text-center font-display text-[23vw] leading-[0.8] font-semibold tracking-[-0.06em] text-blue/30 xl:text-[290px]">
            Digitaria
          </p>
        </Reveal>

        <div className="relative border-t border-white/10">
          <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} Digitaria. Tous droits réservés.</p>
            <div className="flex gap-6">
              <Link href="/mentions-legales/" className="hover:text-white">
                Mentions légales
              </Link>
              <Link href="/politique-de-confidentialite/" className="hover:text-white">
                Confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <p className="text-xs tracking-wider text-white/40 uppercase">{title}</p>
      <ul className="mt-5 flex flex-col gap-3 text-[15px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="text-white/80 transition-colors hover:text-lime">
        {children}
      </a>
    </li>
  );
}
