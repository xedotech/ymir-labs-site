# ymir-labs-site

Source for the Ymir Labs website, [ymirlabs.tech](https://ymirlabs.tech).

## Stack

- **Framework:** Next.js 16 (App Router, `output: "export"` static export)
- **UI:** React 19, TypeScript, CSS Modules
- **Fonts:** `Gloock` and `Inter` self-hosted via `next/font` at build time
- **Brand assets:** `brand/` logo sources; run `node scripts/brand-assets.mjs` to regenerate web derivatives in `public/` and `app/` (see `brand/ASSETS.md` and `brand/fetch_assets.sh`)

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev        # http://localhost:3000
```

Checks and production static build:

```bash
npm run check      # typecheck + lint + static export to out/
npm start          # serve out/ at http://localhost:3000
```

Individual scripts:

```bash
npm run typecheck
npm run lint
npm run build
```

The site is a fully static export (`output: "export"` in `next.config.ts`). There is no server runtime, no environment variables, no analytics, and no third-party scripts.

## Deploy to Vercel

1. Import this repository in Vercel. It detects Next.js; keep the default settings.
2. Add the domain `ymirlabs.tech` under Project → Settings → Domains.

No environment variables or secrets are needed. Every push to `main` deploys.

## Updating content

| What | Where |
|---|---|
| REN results and training facts | `content/ren.ts` (typed; the table, charts and home card read from it) |
| Log entries | `content/log.json`, newest first. The Atom feed at `/log/feed.xml` updates with it |
| Candid outcomes, audiences, research questions | `content/candid.ts` |
| Roadmap | `content/roadmap.ts` |
| Contact details, nav, "facts checked" date | `content/site.ts` |
| Social card copy | `lib/og-pages.ts` (rendered to `/og/<page>.png` at build time) |

Status labels (`components/Status.tsx`: Measured, In research, Planned) appear only in the REN results table, the Candid outcomes list, and the Nutin programmes. Elsewhere, state the status once in a sentence and keep headings plain with no em-dashes.

The Home hero's animated strata lives in `components/LivingStrata.tsx`. It is the only place the strata colours appear outside the logo.

## Structure

```text
app/          routes (one folder per page), metadata routes, OG image route
components/   shared UI: header, footer, strata motif, evidence labels, results table
content/      typed site content and data
lib/          metadata helpers and the OG renderer
assets/fonts/ TTFs used only to render OG images (SIL Open Font License)
```

© 2026 Nutin Technologies. All rights reserved.
