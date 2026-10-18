> **BACKGROUND CONTEXT ONLY — do not publish verbatim. Public facts come from BRIEF.md; its DO NOT rules override this folder.**

# Nutin Technologies: the big picture

A synthesis of the Nutin knowledge archive (consolidated 4 Sep 2026, ~175 source files), the Ymir Labs/Candid plans, and later founder decisions. Its job is to give you the *direction and worldview* behind Ymir Labs so the site's narrative feels rooted in something larger. It is **not** a source of publishable facts. Everything here is early-stage, much of it is long-range vision, and none of it is built yet.

How to use it:
- Let it shape the **story**: why the lab exists, what it believes, how it thinks about evidence, where the company is heading over decades.
- Publish only what **BRIEF.md** allows. If this folder and BRIEF.md disagree, BRIEF.md wins.
- **Framing:** the archive often says "Nigeria-born, Africa-first". The founder's current decision is to **present the company as global**. Translate the underlying idea ("build for hard real-world constraints, for everyone, not only the best-funded") into global language. Do not put country or continent framing on the site.

---

## 1. One-paragraph picture

Nutin Technologies is meant to be a long-horizon technology company working on the infrastructure layer of the intelligence economy: the AI, cloud, compute, energy and talent foundations that advanced technology depends on. Its doctrine is to start with useful, sellable, evidence-generating work and earn the right to go deeper down the stack over time, from software and services, to controlled infrastructure built from available hardware, to research into future compute, memory and materials. **Ymir Labs** is its AI research lab, and **Candid** is the lab's flagship product. The working tagline is **"Rewriting the Machine."**

## 2. Why it exists (the thesis)

- Most of the world consumes compute, cloud, models and devices designed and controlled elsewhere. Nutin's founding belief is that more people and organisations should be able to **build and control** the technology they rely on, not just rent it.
- The next bottlenecks in AI are not only model quality. They are **inference cost, energy efficiency, data movement, memory bandwidth, local compute availability, cooling, trustworthy hosting, and talent**. Nutin's ambitions all attack one of these.
- Building for harsh constraints (unstable power, heat, tight budgets, weak connectivity, high cost sensitivity) is treated as an **engineering filter, not a weakness**: systems that survive there are useful everywhere.
- Ymir Labs is the AI expression of that thesis: **more useful intelligence per unit of compute**, AI that can run on ordinary hardware and offline, and results that are checked against reality.

## 3. Doctrine and culture (good raw material for an "About / How we work" page)

The archive repeats the same values in different words. Distilled:

1. **Evidence over spectacle.** Tests, provenance, reproducible experiments and honest labels outrank futurist language. "A serious deep-tech company dies when it claims what it cannot prove."
2. **Build for decades.** "Build for decades. Research before hype. Revenue before ego. Prototypes before promises. Talent before technology. Infrastructure before scale."
3. **Available hardware before custom hardware.** Learn real workloads on off-the-shelf systems before taking silicon risk.
4. **Gates before scale.** Every expansion is controlled by technical, commercial, legal, safety and capital gates, each with a stop condition.
5. **Public restraint, internal range.** Keep moonshots alive internally; publish only what exists or is clearly labelled as proposed.
6. **Focus (the 3-3-3 rule).** At most three cash engines, three strategic platform bets and three research moonshots active at once.
7. **Every idea gets a bucket:** build now, research now, watch, pause, or scrap.
8. **Produce evidence, not vibes.** Every person keeps source logs, decision logs, test results and a failure archive. Negative results are recorded, not hidden.
9. **Write the hypothesis before the experiment**, compare against a cheap baseline, and identify safety risks first.
10. **Healthy dependency only.** Earn loyalty through reliability, documentation, support and performance, never through lock-in or deception.
11. **What Nutin is not:** not a crypto project, not an AI wrapper, not a motivational brand, not consulting-only, not a fundraising scheme, and not a company claiming unreleased hardware breakthroughs.

These values line up with how Ymir Labs already behaves in public: REN's results are published with confidence intervals, including the result that is "within noise".

## 4. Structure and how the pieces fit

```
Nutin Technologies (parent; "Rewriting the Machine")
├── Ymir Labs: AI research lab        ← this website
│   └── Candid: flagship product (compute-efficient agents; built after funding)
├── Nutin Cloud: provider-neutral evidence & cloud workflow (early validation)
├── Nutin Constructs: small controlled edge infrastructure (after Cloud proof)
├── Nutin Academy / Foundation: talent and learning (concept)
└── Long-range research: compute architecture, memory, energy, materials (exploratory)
```

- **Ymir Labs** is Nutin's AI research arm. In older archive documents the AI programme appears under an earlier internal name; treat **Ymir Labs** as the only current name and don't mention the old one.
- **Candid** is where the lab's research becomes a product. See BRIEF.md §4 for the only publishable description (outcomes only).
- **REN** sits outside this tree: a solo proof of concept showing the founder can train and evaluate models rigorously on free hardware. It is not part of Candid.
- The connective idea: Cloud and Constructs make compute **controllable and evidenced**; Ymir Labs makes intelligence **cheaper per unit of compute and runnable on ordinary or local hardware**; the long-range research asks how far down the stack (systems, memory, chips, power) that efficiency can be pushed.

## 5. Product lines (all early; for narrative, not claims)

### Nutin Cloud: the near-term commercial wedge
- **What:** a provider-neutral workflow (a "compliance-to-cloud control plane") that helps an organisation work out what systems and data it has, where they run, which controls and evidence exist, what is missing, what can move, where it should run, and how it will be operated. Not a hyperscaler.
- **Problem it targets:** no reliable inventory of apps, data, owners and locations; compliance evidence scattered across email and spreadsheets; no fair way to compare infrastructure options; migrations that fail because rollback and acceptance are defined too late.
- **Outcome:** a customer can decide what may move, where it may run, how it will move, who approved it, and what evidence proves safe operation.
- **Candidate offers:** data-residency readiness review, cloud infrastructure review, partner-led local/private deployment, secure document AI, private AI workspace, training. All share one evidence model.
- **Explicit non-goals:** owning a data centre, guaranteeing compliance, replacing auditors or counsel, auto-migrating critical systems.
- **Status:** idea / early validation; seeking design partners; no MVP, customers or revenue.

### Nutin Constructs: controlled infrastructure from available hardware
- **What:** a single-rack edge-infrastructure demonstrator built from off-the-shelf compute, storage, networking, resilient power, cooling and security, managed through Nutin Cloud. Data stays local; services keep running through connectivity loss; power failover is controlled.
- **Why:** to gain measured knowledge of power, cooling, deployment, recovery and field support, without pretending to own a data centre.
- **First workloads (planned):** backup and recovery, secure document AI, private knowledge assistants, bounded research compute. No banking, payments or safety-critical work.
- **Gate:** a 30-day soak test with planned fault injection before any field pilot. Starts only after Cloud is proven.
- A smaller sibling concept, a rugged **edge-AI box** using existing chips, sits alongside it.

### Talent: Nutin Academy / Foundation (concept)
Practical learning in AI, cloud, data, electronics and energy tied to real delivery; fellowships and research habits for beginners and specialists. The old "founding seats" and contributor-economics ideas are **not** active and must not appear on the site.

## 6. Long-term ambitions (high level only)

The long-range vision is a full stack, built in this order and only when evidence and capital justify each step:

**cloud and services → controlled edge infrastructure → repeatable edge operations → trust and evidence systems → an operating/runtime layer → data fabric and storage → custom compute → new memory → devices → selected energy and materials programmes.**

- **Compute (NCU, "Nutin Computing Unit"):** a staged ladder that starts with a rugged box on existing chips, then custom boards, then packaging/chiplet research with partners, and only much later custom accelerator blocks. Judged by useful work per joule and per dollar, sustained thermals, recovery from power events and repairability, not headline TOPS.
- **Memory (AFRAM):** exploratory research. The near-term lane is *software* memory efficiency (compression, caching, retrieval, memory-aware scheduling). Device-level lanes (ferroelectric, phase-change) are literature tracks that need lab partners. No claim of beating DRAM.
- **Energy and materials:** thermal interfaces and cooling, battery safety, power electronics, rugged glass-ceramics. Start from sourceable parts and calibrated comparisons.
- **Devices:** phones, laptops and desktops appear as far-future product directions only.

**Site guidance:** at most a short, clearly labelled "long-term direction" passage (for example "over the long term, Nutin intends to work deeper down the stack, from infrastructure to compute, memory and energy, as evidence and resources allow"). No product names from this section beyond those BRIEF.md §6 allows, no specs, no dates.

## 7. How the company thinks about research (useful for the Research page tone)

- Every serious research line needs a dated problem and baseline, a literature and prior-art search, reproducible code, data and environment, recorded negative results, measured uncertainty, and ideally independent reproduction.
- Separate public claims from internal raw notes. Decide deliberately what to publish, what to patent and what to keep confidential.
- A stage is "real" only if it produces one of: a test, a prototype, a customer result, a protected invention, a repeatable process, a trained person, or revenue.
- Kill or pause any project that only creates hype, consumes money without learning, creates safety risk, or can't name a customer, test or partner.
- AI-specific principles from the archive that are safe to reflect in tone: human agency and the ability to undo; provenance of data; honest uncertainty; licensed, traceable training data with contamination checks; sandboxed tools; measured release gates.

## 8. Public vs internal (what may surface on the site)

| Topic | OK to reflect (in BRIEF.md's words) | Keep internal |
|---|---|---|
| Company | Early-stage technology company; Ymir Labs is its AI lab | Legal suffix, cap table, governance, fundraising |
| Ymir Labs / Candid | Outcomes in BRIEF.md §4 | Any architecture, method, model names, compute plans |
| Nutin Cloud | Provider-neutral workflow in development; seeking design partners | Customers, pricing, pipeline, security architecture |
| Constructs | Small edge-infrastructure concept using available hardware | Site, bill of materials, partners, unit economics |
| Compute / memory research | "Exploratory long-term research" | Chip or memory claims, vendor relationships, specs |
| Energy / materials / devices | At most a passing mention of long-range direction | Product names, specs, novelty or patent claims |
| Team | The founder only | Everyone else, roles, contributor plans |
| Equity or supporter schemes | Nothing | All of it |
| Revenue / funding | "Pre-revenue; no funding to date" | Any target, scenario or figure |
| Partnerships | None | Aspirational partners of any kind |

## 9. Narrative threads worth using

- **Efficiency as a moral and practical stance.** Cheaper intelligence is more widely available intelligence.
- **Measure, then claim.** The whole company is built around claim discipline. The site can make that its signature.
- **Start small, go deep.** A one-person lab today, with a decades-long view of the stack and a gated path to get there.
- **Built for hard conditions, useful everywhere.** Offline-capable and on ordinary hardware, phrased globally.
- **Rewriting the Machine.** The parent's tagline; works as a closing line on the company page.
