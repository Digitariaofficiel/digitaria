import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { openGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité du site de Digitaria, agence web à Fribourg.",
  alternates: { canonical: "/politique-de-confidentialite/" },
  openGraph: openGraph({ url: "/politique-de-confidentialite/", title: "Politique de confidentialité · Digitaria", description: "Politique de confidentialité du site de Digitaria, agence web à Fribourg." }),
};

export default function Page() {
  return <LegalPage file="politique-de-confidentialite.md" />;
}
