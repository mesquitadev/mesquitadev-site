# mesquitadev-site

Personal portfolio of Paulo Victor Mesquita — Senior Software Engineer & Tech Lead.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript** and statically exported for any CDN.

## Stack

- Next.js 15 (App Router, `output: 'export'`)
- React 19
- TypeScript 5
- Plain CSS (no UI framework)

## Structure

```
src/
  app/
    layout.tsx              root html, fonts, metadata
    page.tsx                home (sections assembled here)
    globals.css             all styles
    projects/[slug]/page.tsx  project detail pages (SSG)
  components/               section components (Nav, Hero, About, ...)
  lib/
    data.ts                 stack, timeline, projects, writing
    i18n.ts                 PT/EN dictionaries
    LanguageContext.tsx     language provider + hook
public/                     static assets (drop the CV PDF here)
_legacy/                    original HTML/CSS/JS for reference
```

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & deploy

```bash
npm run build    # produces ./out/ (static export)
```

Deploy targets the `out/` directory. Configured for **Netlify** via `netlify.toml`.

## i18n

Two languages (PT, EN) toggled in the navbar. Persisted to `localStorage`.
Strings live in `src/lib/i18n.ts`; data in `src/lib/data.ts`.

## License

MIT — Paulo Victor Mesquita
