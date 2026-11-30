# Muhammad Gifar — Portfolio

A sketchbook-inspired portfolio for **Muhammad Gifar**, frontend developer and UI/UX designer from Banjar, West Java. Built with the Next.js App Router, Tailwind CSS v4, and Framer Motion — light, warm, and deliberately hand-drawn.

![Portfolio preview](app/opengraph-image.png)

## Highlights

- **Bilingual (EN / ID)** — every section, project, and case study is translated, persisted in `localStorage`.
- **Case studies** — six project pages at `/work/[slug]`, statically generated from `lib/projects.ts`.
- **Command palette** — `⌘K` / `Ctrl+K` to jump to sections, projects, socials, or copy the email.
- **Live GitHub activity** — contribution calendar pulled from the GitHub API with crayon-toned levels.
- **Accessible by default** — skip link, focus-visible rings, reduced-motion support, keyboard-navigable palette, semantic landmarks.
- **SEO ready** — metadata templates, canonical URLs, Open Graph / Twitter images, JSON-LD, sitemap, robots.

## Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS v4, Framer Motion |
| Icons | Lucide, React Icons |
| Content | TypeScript data files |
| Tooling | pnpm, ESLint, TypeScript |

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

> If pnpm asks about ignored build scripts for `unrs-resolver`, approve just that package with `pnpm approve-builds unrs-resolver`. It is only used by ESLint's import resolver; the app builds fine without it.

## Scripts

```bash
pnpm dev      # start the dev server
pnpm build    # production build
pnpm start    # serve the production build
pnpm lint     # run ESLint
```

## Editing content

- `lib/site.ts` — name, role, email, location, GitHub username, social links, section IDs.
- `lib/projects.ts` — project data: titles, descriptions, problem/approach/highlights in Indonesian and English (`en`).
- `lib/i18n.ts` — all interface copy for English (`en`) and Indonesian (`id`).
- `app/globals.css` — design tokens (paper, ink, crayon accents), sketch components, marquee, reduced motion.

## Deployment

Set the public URL before deploying so canonical links, the sitemap, and social images resolve correctly:

```bash
cp .env.example .env.local
# NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Then deploy to Vercel or any Node host. All pages are statically generated; only the GitHub calendar fetches at runtime.

## Structure

```text
app/
  work/[slug]/page.tsx   case study route (SSG)
  layout.tsx             fonts, metadata, JSON-LD, chrome
  page.tsx               home sections
components/
  sections/              hero, marquee, about, skills, work, activity, contact, footer
  command-palette.tsx    ⌘K palette
  language-provider.tsx  EN/ID context backed by useSyncExternalStore
lib/                     site config, projects, dictionaries
public/                  WebP project shots, portrait, doodle backgrounds
```
