import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar base="/" localContact={false} />
      <main className="container-x flex min-h-[70vh] flex-col items-start justify-center pt-32 pb-20">
        <p className="font-display text-[120px] leading-none tracking-[-0.05em] text-blue">404</p>
        <h1 className="mt-4 text-4xl tracking-tight sm:text-5xl">Cette page n&apos;existe pas (ou plus).</h1>
        <p className="mt-4 max-w-lg text-lg text-mute">Pas de panique : voici quelques liens utiles pour retrouver votre chemin.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Retour à l&apos;accueil</Button>
          <Button href="/blog/" variant="outline">
            Nos conseils
          </Button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.id}>
              <Link href={`/services/${s.slug}/`} className="rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-blue">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer base="/" />
    </>
  );
}
