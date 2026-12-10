# Digitaria — www.digitaria.ch

Landing page de Digitaria, agence web à Fribourg.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # export statique dans /out
npm run lint
npm run typecheck
```

## Modifier le contenu

Tous les textes, FAQ, avis, projets et coordonnées sont dans **`src/content/site.ts`**.
Les pages légales sont en Markdown dans `src/content/legal/`.

- **Ajouter un projet** : ajoutez une entrée dans `projects` + l'image dans `public/` (WebP conseillé).
- **Ajouter des avis clients** : remplissez `testimonials`. La section apparaît automatiquement.

## SEO

- **Pages services** (`/services/<slug>/`) : contenu dans `src/content/service-pages.ts`.
- **Blog « Conseils »** (`/blog/<slug>/`) : métadonnées dans `src/content/blog.ts`, texte dans `src/content/blog/<slug>.md`.
  Gardez `seoTitle` ≤ 50 caractères et `description` ≤ 155 caractères.
- Sitemap, robots, données structurées (ProfessionalService, WebSite, Service, FAQPage,
  BreadcrumbList, BlogPosting) et balises Open Graph sont générés automatiquement.
- Google Search Console : définir `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` au build (ou valider par DNS).

## Structure

```
src/
  app/                 layout (SEO, JSON-LD), page, pages légales, sitemap, robots, manifest
  components/
    sections/          Navbar, Hero, Marquee, About, Services, Work, Process, Reasons, Testimonials, Faq, Contact, Footer
    ui/                Button, Eyebrow, Reveal, SplitText, ScrollText, Counter, Logo, Icons
    providers/         SmoothScroll (Lenis + MotionConfig, respecte prefers-reduced-motion)
  content/             site.ts + legal/*.md
  lib/                 emailjs, scroll, cn
legacy/                ancienne version HTML du site (archive)
```

## Déploiement

Export statique (`output: "export"`) déployé sur GitHub Pages par `.github/workflows/deploy.yml`
à chaque push sur `main`. Dans **Settings → Pages**, la source doit être **GitHub Actions**.
Le domaine est conservé via `public/CNAME`.

Formulaire de contact : EmailJS (clés publiques dans `src/lib/emailjs.ts`, surchargeables via
les variables `NEXT_PUBLIC_EMAILJS_*` ou les *Repository variables* GitHub).
