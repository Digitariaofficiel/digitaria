import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { services, site } from "@/content/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Agence web à Fribourg – Création de sites internet | Digitaria",
    template: "%s · Digitaria",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Web design",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Code de validation Google Search Console (optionnel) : variable d'environnement au build
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  twitter: {
    card: "summary_large_image",
    site: "@Digitaria_",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
    ],
    apple: "/apple-touch-icon.png",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#3a47de",
  width: "device-width",
  initialScale: 1,
};

/** Données structurées globales : l'entreprise locale + le site. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      alternateName: "Digitaria – Agence web Fribourg",
      url: `${site.url}/`,
      logo: { "@type": "ImageObject", url: `${site.url}/logo.png` },
      image: `${site.url}/og.png`,
      description: site.description,
      slogan: "Des sites web qui font grandir votre activité.",
      email: site.email,
      telephone: "+41784216211",
      address: {
        "@type": "PostalAddress",
        postalCode: "1700",
        addressLocality: "Fribourg",
        addressRegion: "FR",
        addressCountry: "CH",
      },
      geo: { "@type": "GeoCoordinates", latitude: 46.8064, longitude: 7.1619 },
      areaServed: [
        { "@type": "City", name: "Fribourg" },
        { "@type": "AdministrativeArea", name: "Canton de Fribourg" },
        { "@type": "Place", name: "Suisse romande" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
      paymentAccepted: "TWINT, carte bancaire, PayPal",
      knowsAbout: ["Création de sites web", "Sites vitrines", "Refonte de site", "Référencement SEO", "SEO local", "Maintenance de site web", "Webdesign"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services web",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}/` },
        })),
      },
      sameAs: site.socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      alternateName: "Digitaria Agence Web",
      inLanguage: "fr-CH",
      publisher: { "@id": `${site.url}/#business` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CH" className={`${bricolage.variable} ${dmSans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
