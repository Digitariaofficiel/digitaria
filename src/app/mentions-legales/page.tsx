import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { openGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site de Digitaria, agence web à Fribourg.",
  alternates: { canonical: "/mentions-legales/" },
  openGraph: openGraph({ url: "/mentions-legales/", title: "Mentions légales · Digitaria", description: "Mentions légales du site de Digitaria, agence web à Fribourg." }),
};

export default function Page() {
  return <LegalPage file="mentions-legales.md" />;
}
