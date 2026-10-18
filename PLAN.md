# Ymir Labs website: plan

Source of facts: `BRIEF.md`. Anything not in it stays off the site or becomes a `TODO(founder)` code comment.

---

## 1. Positioning and the core story

Most AI lab sites sell certainty. Ymir Labs can't, and shouldn't. Its advantage is the opposite: **a lab that measures things and labels what it hasn't done yet.** The site's job is to make that feel like rigour rather than smallness.

The story, in four beats:

1. **The question.** How do you get far more useful intelligence out of every unit of compute?
2. **Why it matters.** Frontier AI has advanced mostly by spending more compute. That makes it expensive, slow and concentrated. There is a lot of room in the compute that already exists.
3. **What we're building.** Candid: agents that get cheaper on work they've done before, take corrections mid-task, and run as small models on ordinary hardware, even offline. Described by outcomes only.
4. **Why you should believe us.** We publish the number we care about (useful work per unit of compute) and how often our predictions hold up. REN, a one-person proof of concept on free GPUs, shows the method: held-out tests, confidence intervals, and the row that didn't improve, printed in full.

Two things make the site memorable rather than a copy of anthropic.com or openai.com:

- **Evidence labels.** The Nutin doctrine says "publish only what exists, and label everything else as proposed". The site does this literally: every claim carries a small status label (`Measured`, `In research`, `Planned`, `Concept`). A legend explains them. A visitor always knows which sentences are results and which are intentions.
- **The strata.** The logo's amber, orange and rust bands become the site's one visual idea: layered bands as section dividers, as the base of the hero, as the OG image, and as the colour order in charts. Layers of evidence, built up over time. No other imagery.

Approved hero line, improved: **"More useful intelligence from every unit of compute."** (Drawn directly from the brief's one-sentence description.) The approved "AI research that makes capable models cheaper to run and easier to trust" becomes the meta description.

## 2. Site map

The brief's map, tightened. Two changes: the lab's working principles get their own page (they are the strongest thing the lab has, and `context/nutin/` gives them real depth), and the parent company gets exactly one page, separate from About, so About can stay about the lab and its founder.

| Route | Purpose |
|---|---|
| `/` | Thesis, the metric, Candid in four outcomes, REN teaser, honest stage, paths per audience |
| `/research` | The three questions, how we will measure, publishing commitment, principles |
| `/candid` | Outcomes, who it's for, where it runs, roadmap (plans, "timing depends on funding"), business model, design partners |
| `/ren` | Proof of concept: framing, method, results chart + table, training facts, data, link to the live log |
| `/log` | Dated entries from `content/log.json` |
| `/how-we-work` | Principles: evidence over spectacle, build for decades, available hardware first, gates before scale, publish only what exists, hypotheses first, failures kept, the right to undo |
| `/about` | The lab, the name, the founder, the structure diagram |
| `/company` | Nutin Technologies: why it exists, doctrine, structure, programmes (labelled), one labelled line on long-term direction, "Rewriting the Machine." |
| `/early-team` | Three planned roles, subject to funding; email to reach out |
| `/contact` | Email and X, with a pre-addressed line per audience |
| `/legal/privacy`, `/legal/terms` | Short, plain policies. "© 2026 Nutin Technologies." |
| 404 | Calm, useful, links back |

Primary nav: Research, Candid, REN, How we work, Log, About. A "Contact" button sits apart on the right. Footer adds Company, Early team, Privacy, Terms, the training log, GitHub and X, and a one-line stage statement.

## 3. Page outlines and headline copy

### Home `/`
1. **Hero.** Eyebrow: "Ymir Labs · AI research lab". H1: "More useful intelligence from every unit of compute." Lede: Candid in one sentence. Actions: "Our research" and "See REN's results". Strata band at the foot of the hero.
2. **Thesis.** "Frontier AI has grown by spending more." Three short cells: expensive, slow, concentrated. Closing line: "There is a great deal of room to get more out of the compute that already exists."
3. **The metric.** A large typographic fraction: *useful work* over *compute*. "The number we intend to report", with the second measure: "the share of our predictions that hold up when checked for real." Labelled `Planned`.
4. **Candid.** "What we're building." Four outcome rows with status labels. Link to `/candid`.
5. **Evidence.** "What one person can do on free GPUs." Mini REN chart (three rows, including the within-noise one), and the line "REN is a proof of concept. It is not Candid."
6. **Stage.** "Where we are, plainly." A ledger: pre-product, pre-revenue, no customers, users, partners or funding; team of one; Nutin Technologies incorporates on funding.
7. **Paths.** "Who we'd like to hear from." Researchers, programmes and investors, engineers, educators, design partners. Each links to the right page or a pre-addressed email.

### Research `/research`
- H1: "Three questions, measured in the open."
- The three questions, verbatim from the brief, numbered.
- "How we'll keep score": useful work per unit of compute; share of predictions that hold up against real measurement.
- "What we publish": results with what's needed to reproduce them, failures included. REN as an example of the standard.
- Principles (adapted doctrine): evidence over spectacle; available hardware before custom hardware; gates before scale; publish only what exists.
- The in-confidence line for technical depth.

### Candid `/candid`
- H1: "Candid: AI agents that get cheaper as they work."
- Five outcomes (cheaper with experience; correctable mid-task; runs where people are; tested, not just described; open where it matters), each with a status label.
- "Who it's for": four audiences.
- "Where it runs": laptop, offline · cloud · your own servers; Windows, macOS, Linux.
- Roadmap: four milestones on a timeline, every one labelled `Planned`, "Timing depends on funding" beside the heading.
- "How it will pay for itself": the brief's business model in one short list, no figures.
- "Design partners" CTA and the in-confidence line. No architecture, methods or base models anywhere.

### REN `/ren`
- H1: "REN: what one person can do on free GPUs."
- Framing panel: REN is a solo proof of concept. It is not Candid, not a prototype of it, and Candid is not built on it.
- What it is: a LoRA fine-tune of Qwen3.5-9B trained to be interrupted mid-answer and keep working sensibly. Six rounds, all on Kaggle's free tier (2× NVIDIA T4).
- "How we tested it": held-out set, base model in the same session, 95% bootstrap intervals, "better" only when the interval excludes zero.
- Results: a paired dot chart (base vs REN, per measure) and the full table with verdicts. The within-noise row is visually distinct and gets its own short paragraph: "The row we'd most like to be better."
- Training facts: stat grid and a step bar showing the session cap at step 646 and the resume to 740.
- Data: openly licensed and generated; no outputs from OpenAI or Anthropic models; overlap checked.
- Link to the live log. Weights private (no Hugging Face link).

### Log `/log`
- H1: "Log." Entries from `content/log.json`: site launch, REN round six, REN round five results, REN rounds one to four. Month precision where the brief gives no day, with `TODO(founder)` for exact dates.

### How we work `/how-we-work`
- H1: "Measure, then claim."
- Lede: a deep-tech lab dies when it claims what it cannot prove, so we built the habits first.
- Principles as numbered, annotated entries: evidence over spectacle; build for decades; available hardware before custom hardware; gates before scale (each step has a stop condition); publish only what exists, label the rest; write the hypothesis before the experiment and compare against a cheap baseline; keep the failures; data you can trace; people can correct and undo; earn trust through reliability, not lock-in.
- "How to read this site": the evidence-label legend, with an example of each.
- REN as the worked example: the within-noise row is published because of these rules.

### About `/about`
- H1: "A research lab of one, for now."
- The lab: founded 2026, full-time, global outlook, the name in one light line.
- The founder: Oviezibe Gift Jack, his work since August 2026 (Heaven's Gate, REN, shipped tools, the Rust prototype), Candid's research specification and costed build plan. GitHub and X.
- Structure: a small tree diagram (Nutin → Ymir Labs → Candid; REN separate).

### Company `/company`
- H1: "Nutin Technologies: technology for the intelligence economy."
- Why it exists: more organisations should be able to run the AI and computing they rely on, under their own control. Building for hard constraints (tight budgets, unreliable connectivity, ordinary hardware) is an engineering filter: what works there works everywhere.
- Doctrine: evidence over spectacle; available hardware before custom hardware; gates before scale; publish only what exists. "Build for decades."
- Programmes, each with a status label: Ymir Labs, Nutin Cloud (seeking design partners), Nutin Constructs (concept), efficient compute and memory hardware (exploratory, one line).
- Long-term direction, labelled, one sentence: deeper down the stack, from infrastructure toward compute, memory and energy, as evidence and resources allow.
- Closing line: "Rewriting the Machine."

### Early team `/early-team`
- H1: "The early team." Team today: one person. Three planned roles (machine learning, systems, simulation and robotics), subject to funding. "Write to us" with what to include. No promises on pay, equity or seats.

### Contact `/contact`
- H1: "Get in touch." Email and X. A list of audiences, each with a pre-addressed `mailto:` subject. "Remote / global."

### Legal
- Privacy: no cookies, no analytics, no trackers; emails are used only to reply.
- Terms: content provided as is; trademarks; © 2026 Nutin Technologies. `TODO(founder)`: legal review before incorporation.

## 4. Visual system

### Type
- **Display:** Gloock (the wordmark's family of serif), weight 400, tight leading, slight negative tracking at large sizes.
- **Body:** Inter (variable), 17–18px base, 1.6 line height, 66ch measure.
- **Data and labels:** IBM Plex Mono, small caps-like uppercase labels, tabular figures in tables.
- All self-hosted with `next/font`.
- Scale (fluid, `clamp`): display 2.75→5rem; h1 2.4→3.75rem; h2 1.75→2.5rem; h3 1.25→1.5rem; body 1.0625rem; small 0.9rem; label 0.75rem mono.

### Colour tokens
| Token | Light | Dark (warm) | Use |
|---|---|---|---|
| `--bg` | `#fef9ec` | `#1d0f07` | Page |
| `--tint` | `#f6eedc` | `#2a160b` | Alternate sections |
| `--paper` | `#fffdf6` | `#25130a` | Cards, tables |
| `--rule` | `#e8dcc4` | `#4a2a16` | Hairlines |
| `--ink` | `#55270e` | `#f9f0e0` | Headings |
| `--text` | `#33190a` | `#f1e6d2` | Body |
| `--muted` | `#6b5544` | `#c9b49b` | Secondary |
| `--accent` | `#a44616` (rust) | `#d48a28` (amber) | Links, focus |
| `--rust` `--orange` `--amber` | brand | brand | Strata, charts |

Contrast (checked): text on bg 15.6:1; muted 6.6:1; rust link 5.8:1. Orange (4.05:1) only for large text and graphics; amber only decorative in light mode. Dark mode: text 16.5:1, muted 9.3:1, amber accent 6.6:1.

### Grid
- 12-column grid, max content width 1200px, 16px gutters at 360px, 24px at tablet, 32px at desktop.
- Long text in a 66ch column, offset on wide screens with a left rail for section labels (eyebrows in mono), like an annotated paper.

### Motion
- Only three motions: strata bands rise into place on load; charts' dots draw from base to REN when scrolled into view (CSS scroll-driven animation, progressive enhancement, no JS); link underline transitions.
- All disabled under `prefers-reduced-motion: reduce`.

### The strata motif
- `<Strata>`: three layered SVG bands (amber, orange, rust, top to bottom) with gentle curves echoing the mark. Variants: hero base, section divider (thin), footer.
- Chart colour order follows the strata: base model in muted brown, REN in rust, "within noise" in orange outline.

## 5. Components
`SiteHeader` (with `MobileNav`, a `<details>`-based disclosure needing no JS), `SiteFooter`, `SkipLink`, `Logo` (inline mark + set wordmark), `Strata`, `Eyebrow`, `Status` (evidence label), `StatusLegend`, `Section`, `PageHeader`, `ButtonLink`, `Metric` (fraction display), `OutcomeList`, `ResultsChart` (SVG dot plot), `ResultsTable`, `TrainingFacts`, `StepBar`, `Roadmap`, `StructureTree`, `LogList`, `AudienceList`, `InConfidence`.

Data: `content/ren.ts` (typed results and training facts), `content/log.json` (entries), `content/site.ts` (contact, links, nav).

## 6. OG images, metadata, accessibility

- **OG images:** `opengraph-image.tsx` per route via `next/og`, rendered at build: cream ground, mark, page title in Gloock, a one-line description, strata bands along the bottom. Same image used for Twitter (`summary_large_image`).
- **Icons:** `app/icon.svg` from `brand/favicon.svg`, `favicon.ico` and PNG sizes rendered from the mark, `apple-icon.png` from the brand's 180×180 asset, `manifest.webmanifest` with theme colour `#55270e`.
- **Metadata:** `metadataBase` `https://ymirlabs.tech`; title template "%s · Ymir Labs"; unique description and canonical per page; `sitemap.xml` and `robots.txt` from `app/sitemap.ts` and `app/robots.ts`.
- **Build:** `output: "export"`, a fully static site. Vercel picks it up with zero config.
- **Accessibility (WCAG 2.2 AA):** skip link; `header`/`nav`/`main`/`footer` landmarks; one `h1` per page; visible 3px focus rings with offset; targets at least 24×24px; charts have a text equivalent (the table is the source of truth, and the SVG has `role="img"` with a summary); status labels are text, not colour alone; `prefers-reduced-motion` honoured; `lang="en"`.
