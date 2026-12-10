import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Digitaria · Agence web à Fribourg",
    short_name: "Digitaria",
    start_url: "/",
    display: "standalone",
    background_color: "#f2f4fb",
    theme_color: "#3a47de",
    icons: [
      { src: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
