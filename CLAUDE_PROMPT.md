# Prompt for Claude Code

You are building the public website for **Ymir Labs**, an AI research lab, in this repository. Treat it as the lab's flagship: a site on the level of anthropic.com or openai.com, but more distinctive and more honest than either.

## 1. Read first
Read `BRIEF.md` in full before anything else. It is the only source of facts. Its **DO NOT** section (§12) is binding: re-check every page against it before each commit. If something you want to say isn't supported by the brief, leave it out or add a `TODO(founder)` code comment. Never invent a number, name, customer, quote or logo.

## 1a. Bigger picture
Also read `context/nutin/`, starting with `NUTIN_BIG_PICTURE.md`. It explains the parent company, Nutin Technologies: its vision, doctrine, product lines (Nutin Cloud, Nutin Constructs), long-term direction, and where Ymir Labs and Candid fit. Use it to give the site's narrative depth and conviction, especially the Company/Nutin and vision pages and the "how we work" voice: evidence over spectacle, build for decades, gates before scale. It is background only. Publish only what `BRIEF.md` allows, never copy that folder verbatim, keep long-range ambitions (compute, memory, energy) to a clearly labelled line or two, and keep all framing global. Where the folder and `BRIEF.md` differ, `BRIEF.md` and its DO NOT rules win.

## 2. Think, then plan
Before writing code, think hard about what makes a research lab's site feel world-class: a clear point of view, editorial typography, restraint, real data presented beautifully, and the sense that the people behind it measure things. Then ask what would make Ymir Labs memorable rather than a copy of them. The logo's layered amber, orange and rust strata are a gift; the honesty of a one-person lab publishing its "within noise" results is another.

Write `PLAN.md` covering: positioning and the core story; final site map (the brief's map is a suggestion, so improve it); page-by-page outline with headline copy; visual system (type scale, colour tokens, grid, motion principles, the strata motif); component list; and how you'll handle OG images, metadata and accessibility. Commit `PLAN.md`, then build.

## 3. Build
- **Stack:** Next.js (App Router, TypeScript), deployable on Vercel with zero config. A fully static export is fine, even preferred if nothing needs a server. Keep dependencies lean. Tailwind or CSS modules, your call.
- **Multi-page,** not a one-pager: real routes for each section, shared header and footer, a working mobile nav, a 404 page.
- **Copy:** write real, finished copy from the brief in its tone (calm, precise, no hype, no emoji). No lorem ipsum, placeholder stats, stock photos or generic AI gradients.
- **Data you can see:** render the REN results table and training facts as well-designed, accessible components (a table with good typography, small charts in the brand colours). Keep the stats in a typed data file so they're easy to update. Keep the Log/News entries in local MDX or JSON.
- **Brand:** first run `bash brand/fetch_assets.sh` to pull the PNG assets. Use `brand/mark.svg` and `brand/favicon.svg`. Generate favicons, the apple-touch icon, a web manifest and per-page OG images (e.g. `next/og`) in the brand palette. Set full metadata: titles, descriptions, canonical URLs on `https://ymirlabs.tech`, Open Graph and Twitter cards, sitemap.xml, robots.txt.
- **Quality bar:** responsive from 360px to wide screens; WCAG 2.2 AA (contrast, focus states, semantic landmarks, skip link, alt text, `prefers-reduced-motion`); fast (self-hosted fonts via `next/font`, optimised images, minimal client JS, aim for Lighthouse 95+ across the board). Motion should be subtle and purposeful.
- **Contact:** `mailto:` and X links only; no form backend, analytics or third-party trackers.

## 4. Verify
Run `npm run build` (and lint/typecheck) until clean. Click through every route. Then grep the whole repo, case-insensitively, for `gravitas`, `duplex`, `peter`, `nigeria`, `africa`, `lorem`, `$` followed by digits, and `humaneval`, and remove any hits in site code or copy (the brief itself is exempt). Confirm nothing says or implies Candid is built on REN or Qwen.

## 5. Ship
Commit in logical steps with clear messages and **push everything to `main`**. Add a short `README.md` section on running locally and deploying to Vercel. Don't add secrets or environment variables; the site shouldn't need any. Finish with a summary: the site map, any `TODO(founder)` items, and anything in the brief you judged unclear.
