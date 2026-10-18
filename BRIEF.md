# Ymir Labs website: creative and content brief

Prepared 18 Oct 2026. Everything factual below has been checked against the founder's own records. **If a fact is not in this brief, do not put it on the site.** Where copy is missing, write around it or leave a clearly marked `TODO(founder)` comment in code, never a made-up number, name, customer or quote.

---

## 1. Who we are (one paragraph)

**Ymir Labs is an AI research lab working on one question: how to get far more useful intelligence out of every unit of compute.** It is the research lab of **Nutin Technologies**, and it is building **Candid**, its flagship product: AI agents that get cheaper and faster on work they have done before, that you can correct partway through a long task without starting over, and that can run as small models on ordinary hardware, even offline. Ymir Labs was founded in 2026 by **Oviezibe Gift Jack**, who works on it full-time. The lab is global in outlook and audience: developers, companies, researchers and learners anywhere.

**Stage (say this honestly, somewhere visible):** early-stage, pre-product, pre-revenue. Candid is in research and design; it will be built once the lab is funded. Nutin Technologies is not yet incorporated and will incorporate on funding. No customers, users, partners or funding to date.

## 2. Structure

```
Nutin Technologies   (parent company; technology for the intelligence economy)
└── Ymir Labs        (its AI research lab; this website)
    └── Candid       (the lab's flagship product, to be built after funding)
REN                  (separate: a solo proof of concept by the founder, see §5)
```

The name: Ymir is the primordial giant of Norse myth from whom the world was made. Use it lightly if at all ("raw material for something larger"); don't build the site around mythology.

## 3. Mission and thesis

- **Mission (working):** make capable AI cheaper to run, easier to correct and easier to trust, so it is useful to everyone, not only those with the biggest compute budgets.
- **Thesis:** frontier AI has advanced mostly by spending more compute. That makes it expensive, slow and concentrated. There is a great deal of room to get more out of the compute that already exists.
- **The metric we care about:** useful work per unit of compute. We intend to report it, alongside the share of our predictions that hold up when checked for real.
- Approved one-liners:
  - "Cheaper, faster AI that learns as it works."
  - "AI research that makes capable models cheaper to run and easier to trust." (current hero line; feel free to beat it)
  - "Compute-efficient AI agents, with small models that run anywhere, even offline."

## 4. Candid (product) and research areas: outcomes only

Describe **what Candid does and why it matters**. Never **how** (see Do-not list).

1. **Gets cheaper with experience.** Most AI pays full price for every task, even one it has solved a thousand times. Candid is designed to get faster and cheaper on kinds of work it has already done.
2. **Correctable mid-task.** Change your mind halfway through a large job (say, a big software build) and Candid updates what needs to change, checks what else that affects, and carries on, instead of restarting or quietly breaking earlier work.
3. **Runs where people are.** Small versions designed to run on ordinary laptops, offline, so data can stay on the device and costs stay predictable; larger versions in the cloud or on a company's own servers. Windows, macOS and Linux.
4. **Tested, not just described (longer-term research).** A virtual lab for electronics, robotics and engineering experiments, with key predictions checked against real measurements on a physical bench, and every result published with what's needed to reproduce it. The bench does not exist yet; present this as planned.
5. **Open where it matters.** We plan to release small models openly.

Research questions (safe to publish verbatim):
- How can a system reuse what it learned on earlier tasks so similar work costs less next time?
- How can an agent take a change of instructions in the middle of a long task and update only what is affected?
- How far can simulation results be trusted, and how do we measure that against real hardware?

Who it's for: developers and software teams; engineers, hardware startups and universities; schools and learners; organisations that need to keep data on their own infrastructure.

Roadmap (plans, not results; "timing depends on funding" must appear next to it):
- **Nov 2026:** physical lab bench; first simulated prediction compared with a real measurement.
- **Dec 2026 – Jan 2027:** first agent demo: takes a mid-task change on a large software project and finishes faster than starting over. First small model running offline on a laptop.
- **Feb – Mar 2027:** private beta; a robot-arm task learned in simulation and repeated on a real arm; measurements of repeated tasks getting cheaper.
- **Apr 2027:** public demo, an openly released small model, reproducible experiment packs.

Business model (if a page needs it, keep it brief): usage-based API for teams, licences for self-hosted versions, lab services for engineering teams and universities, education packages; small models free and open.

## 5. REN: a proof of concept, not the product

**REN is a solo proof of concept by the founder.** It shows what one person can do with zero budget: train, evaluate and publish a model rigorously on free GPUs. **It is not Candid, not a prototype of Candid, and Candid is not built on it.** Candid is a separate architecture, to be built from scratch after funding. Keep REN on its own page or section with that framing stated.

What REN is: a LoRA fine-tune of the open **Qwen3.5-9B** model, trained so it can be **interrupted mid-answer** (told to stop, corrected, or given new information) and keep working sensibly. Trained in six rounds so far, all on Kaggle's **free tier (2× NVIDIA T4)**. Every run and evaluation is logged publicly at **https://ren-training-log.vercel.app**.

Verified numbers you may use (round 5, "s05"; held-out test set, compared with the untouched base model in the same session, 95% bootstrap confidence intervals; a result counts as better only when the interval excludes zero):

| Measure | Base Qwen3.5-9B | REN s05 | Verdict |
|---|---|---|---|
| Terminal tasks completed (end-state checked), n=42 | 36/42 (0.857) | **42/42 (1.000)** | Clearly better |
| Quick judgements, accuracy, n=300 | 0.677 | **0.830** | Clearly better |
| Calibration (Brier score, lower is better), n=300 | 0.419 | **0.252** | Clearly better |
| Right answer in structured-format tasks, n=350 | 0.654 | **0.937** | Clearly better |
| Format compliance, n=350 | 0.894 | **1.000** | Clearly better |
| Tool-using agent turns answered correctly, n=50 | 0.740 | **1.000** | Clearly better |
| General knowledge (MMLU-Pro), n=200 | 0.615 | 0.630 | No clear change (no loss) |
| Handles the interruption, n=42 | 0.786 (33/42) | 0.833 (35/42) | Within noise: not a win yet |

Training facts for round 5: 740 optimiser steps, 20,441 training examples, 9.51M tokens, LoRA rank 16, ~220 tokens/s, about 12 hours of step time across two free Kaggle sessions (the session cap cut it at step 646; it resumed from checkpoint), 0 skipped or NaN steps. Data: openly licensed datasets and programmatic generators; no outputs from OpenAI or Anthropic models; held-out set checked for overlap with training data.

Honesty is the point of this page: show the "within noise" row. Do **not** publish HumanEval/HumanEval+ numbers, latency, or any comparison with other companies' models. The model weights are private; don't link to Hugging Face.

Link to the training log, but **do not copy terminology, labels or repo names from the log or its API**; use only the wording in this brief.

## 6. Nutin Technologies (parent): public-safe summary

- **Nutin Technologies** builds technology for the intelligence economy: the infrastructure, tools and research that let organisations everywhere run AI and computing they control. Working tagline: **"Rewriting the Machine."**
- **Doctrine (adapt freely):** evidence over spectacle; build with available hardware before custom hardware; gates before scale; publish only what exists, and label everything else as proposed.
- **Programmes (all early; label "in development" or "research"):**
  - **Ymir Labs:** the AI research lab (this site).
  - **Nutin Cloud:** a provider-neutral workflow to help organisations assess, plan, move and operate workloads with clear evidence about where data lives and which controls are in place. Seeking design partners; not launched.
  - **Nutin Constructs:** small edge-infrastructure units assembled from available hardware and operated through Nutin Cloud. Concept stage.
  - Longer-horizon research into efficient compute and memory hardware. Exploratory only; say no more than that.
- Keep the Nutin content to one page (or a section of About). The site is Ymir Labs' site.

## 7. Founder

**Oviezibe Gift Jack**, founder (solo, full-time), 19. Self-directed builder who ships fast. Since August 2026 he has built, alone:
- **Heaven's Gate**, an original open-world action game that runs in the browser: procedural 3D city, driving, combat, a campaign, all sound synthesised in code. One engine build is ~6,000 lines of dependency-free JavaScript holding 60 fps at 7 draw calls per frame on his own benchmark harness. Live at https://xedotech.github.io.
- **REN** (above), trained and evaluated on free GPUs with its own evaluation harness.
- Several shipped web products (a launch-readiness scanner for GitHub repos, an AI-subscription audit tool) and an early Rust prototype for running local models within memory limits on ordinary PCs.

He wrote Candid's full research specification and a costed build plan. Hiring plan, subject to funding: engineers in machine learning, systems, and simulation/robotics. Team today: one person. Say so plainly; it's a strength of the story, not a weakness.

GitHub: https://github.com/xedotech · X: https://x.com/kel_ruael

Do not state his nationality or city, education, date of birth, or any "from Nigeria / Africa" framing. Location, if needed at all: "Remote / global".

## 8. Contact

- Email: **oviezibe.official@gmail.com**
- X: **@kel_ruael**
- Audiences to invite: researchers, grant and accelerator programmes, investors, prospective engineers, educators, design partners.
- No contact form backend is required; `mailto:` links are fine. If you add a form, it must work without a paid service or be omitted.
- Careers: an "Early team" page is fine: describe the three planned roles and invite people to email. **No equity, salary or "founding seat" promises.**

## 9. Tone

Calm, precise, confident, human. Plain English, short sentences, no hype words ("revolutionary", "unleash", "supercharge", "cutting-edge", "AGI"), no emoji. Honest about stage, which is what makes it credible. Think research lab, not crypto launch. Write like someone who measures things.

## 10. Brand

- **Palette** (from the logo; already used on the previous site):
  - background `#fef9ec` (cream), tint `#f6eedc`, paper `#fffdf6`, rule `#e8dcc4`
  - deep brown (primary/type) `#55270e`, body text `#33190a`, muted `#6b5544`
  - accents: rust `#a44616`, orange `#c75b17`, amber `#d48a28`, light cream `#f9f0e0`
- **Type:** previous site used Gloock (display serif) and Inter (body). Keep or improve; editorial serif plus clean sans fits.
- **Motif:** the logo's layered amber → orange → rust bands (strata flowing into a "Y") make a great recurring element (section dividers, the OG image, data visualisation colours). Real diagrams and real data visualisation beat stock imagery. Avoid glowing brains, robots, neon circuits, dark cyberpunk, purple-blue gradients, and stock photos of people.
- Light-first. A dark mode is optional; if you add it, keep it warm (deep brown, not black/blue).

### Assets (`/brand`)

| File | In repo? | Notes |
|---|---|---|
| `mark.svg` | yes | Square app mark (brown tile, cream Y, amber/orange/rust bands). Source of truth: render any PNG size from it |
| `favicon.svg` | yes | Mark with padding for favicon use |
| `og.png` (1200×630), `wordmark.png`, `wordmark-cream.png`, `apple-touch-icon.png` (180×180) | fetch | Run `bash brand/fetch_assets.sh`; downloads byte-identical copies from the previous site and checks hashes |
| `logo_original.png` (2172×724 full lockup), `logo_lockup_transparent.png`, `mark_1024.png` | not yet | Founder will add later. Until then, build the lockup from `mark.svg` + the wordmark, or set "Ymir Labs" in the display serif |

A fresh OG image per page (generated at build time, e.g. `next/og`) is welcome, using the palette and the band motif.

## 11. Suggested site map (rethink freely)

A starting point only. Merge, split, rename or reorder if you have a better idea.

- **Home:** thesis, what we're building, honest stage, the metric we care about, paths to each audience.
- **Research:** the three questions, how we will measure (useful work per unit of compute; predictions checked against reality), commitment to publishing results, including failures.
- **Candid:** what it will do (outcomes), who it's for, roadmap (labelled as plans), "talk to us" for design partners.
- **REN:** the proof of concept, framed per §5, with the results table rendered beautifully and honestly, linking to the live log.
- **Company / Nutin:** structure, doctrine, programmes, founder.
- **Early team / Careers:** planned roles, how to reach out.
- **Log / News:** dated entries: REN rounds 1–6 (Oct 2026), this site's launch. Keep it data-driven (e.g. a local MDX or JSON file) so new entries are easy to add.
- **Contact.**
- **Legal:** privacy (no tracking beyond privacy-friendly analytics, if any) and terms. "© 2026 Nutin Technologies."

## 11a. Bigger picture: `context/nutin/`

Read `context/nutin/` (start with `NUTIN_BIG_PICTURE.md`) to understand the parent company's vision, doctrine, product lines and long-term direction: the "why" behind Ymir Labs. Use it to give the narrative depth, especially on the Company/Nutin, vision and "how we work" pages (evidence over spectacle, build for decades, gates before scale, available hardware before custom hardware). It is background only: **publish facts only as this brief allows**, never copy that folder verbatim, keep long-range ambitions to a clearly labelled line or two, and present everything globally. Where that folder and this brief differ, this brief and its DO NOT rules win.

---

## 12. DO NOT (hard rules; check every page against these before committing)

1. **Never describe how Candid works internally:** no architecture, components, training methods or objectives, base models, how mid-task correction or "getting cheaper" is achieved, how experiments are chosen, compute per stage. Outcomes only. If a section needs depth, write: "We're happy to walk researchers, programmes and investors through our technical approach in confidence. Get in touch."
2. **Never use the words "Gravitas" or "Duplex"** anywhere: copy, code, comments, file names, alt text, metadata.
3. **Never say or imply Candid is built on REN, on Qwen, or on fine-tuned small or open models.** Candid is a separate architecture, built from scratch after funding. REN is only a solo proof of concept.
4. **No co-founder and no other team members.** Ymir Labs is a solo-founder lab. Name nobody except Oviezibe Gift Jack.
5. **Global, not regional.** No "Nigerian lab", "African AI", flags or country framing. No location claims.
6. **No invented facts:** no metrics, users, customers, waitlist counts, partner or "as seen in" logos, testimonials, awards, funding, investor names, certifications or team photos. No dollar figures of any kind (budgets, raises, prices, market sizes).
7. Don't publish REN HumanEval numbers, latency or comparisons with other companies' models.
8. Don't mention the Nutin programmes' internal codenames beyond those in §6, or any token, crypto, equity, devices/phone concepts or revenue targets.
9. No lorem ipsum, no placeholder stats, no stock gradients.
