# ymir-labs-site

Source for the Ymir Labs website, [ymirlabs.tech](https://ymirlabs.tech).

- `BRIEF.md`: content and brand brief. It is the source of truth for every fact on the site.
- `PLAN.md`: positioning, site map, visual system and accessibility plan.
- `CLAUDE_PROMPT.md`: the build prompt for Claude Code.
- `context/nutin/`: background on the parent company. Not published; see BRIEF §11a.
- `brand/`: logo sources. Run `bash brand/fetch_assets.sh` to download the PNGs from the previous site (see `brand/ASSETS.md`).

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Checks and a production build:

```bash
npm run typecheck
npm run lint
npm run build      # static export to out/
npm start          # serve out/ at http://localhost:3000
```

The site is a fully static export (`output: "export"` in `next.config.ts`). There is no server code, no environment variables, no analytics and no third-party scripts. Fonts are self-hosted by `next/font` at build time.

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

Every claim that isn't a plain fact carries an evidence label (`components/Status.tsx`): Measured, In development, In research, Planned, Concept, Exploratory. Keep that habit when adding copy, and re-check new copy against BRIEF §12.

## Brand assets

`scripts/brand-assets.mjs` turns the files in `brand/` into the web derivatives in `public/` and `app/` (ink and cream lockups, the Nutin logo, favicons, PWA icons). Re-run it with `node scripts/brand-assets.mjs` if a source logo changes, and commit the output.

## Structure

```
app/          routes (one folder per page), metadata routes, OG image route
components/   shared UI: header, footer, strata motif, evidence labels, results table…
content/      typed site content and data
lib/          metadata helpers and the OG renderer
assets/fonts  TTFs used only to render OG images (SIL Open Font License)
```

© 2026 Nutin Technologies. All rights reserved.
