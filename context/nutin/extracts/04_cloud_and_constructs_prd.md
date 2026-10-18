> **BACKGROUND CONTEXT ONLY — do not publish verbatim. Public facts come from BRIEF.md; its DO NOT rules override this folder.**

# Extract: Nutin Cloud and Nutin Constructs V1 PRD (working v0.1, 13 July 2026)

Source: `NUTIN_Cloud_and_Constructs_V1_PRD_July_2026.docx` (text derivative). Trimmed to product definitions, problems, principles and boundaries. Removed: commercial scenarios and every figure, country-specific regulators and market framing, detailed requirement tables.

**Core decision:** build Nutin Cloud first as the revenue and evidence engine. Begin Constructs V1 only after explicit product, security, partner and funding gates are satisfied.

**Claim boundary (from the PRD itself):** Nutin is at idea and early-validation stage. This document specifies what will be built; it does not claim an existing MVP, revenue, owned data centre, bank-grade platform, proprietary chip, new memory hardware, custom silicon or orbital system.

## Part A: Nutin Cloud
**One-line product:** a provider-neutral compliance-to-cloud control plane that turns scattered system information, policy obligations and migration work into an auditable path to approved cloud and managed infrastructure.

**Primary outcome:** a customer can decide what may move, where it may run, how it will move, who approved it, and what evidence proves safe operation.

**Problems:**
- No single reliable inventory of applications, data, dependencies, owners, hosting locations, costs and recovery requirements.
- Compliance fragmented across documents, spreadsheets, emails, vendors and informal approvals, so audit evidence is slow and incomplete.
- No consistent way to compare infrastructure providers by location, assurance, SLA, recovery, latency, support and cost.
- Migrations fail when dependencies, rollback, acceptance, ownership and evidence are defined too late.
- Generic playbooks ignore local power, connectivity and procurement realities.

**Jobs to be done:**
- Give me a complete workload and dependency picture so I avoid hidden migration risk.
- Translate business sensitivity and obligations into clear hosting, access, encryption, backup and approval rules.
- Compare qualified infrastructure options using traceable facts rather than sales claims.
- Give every owner a runbook, rollback plan, acceptance criteria and evidence checklist.
- When an auditor or executive asks for proof, produce a time-bounded evidence pack without rebuilding it from email.

**MVP journey (planned):** create an organisation and team with MFA → import applications, data stores, dependencies, owners, locations and recovery needs → apply classification and control packs → generate gaps, evidence requests and accountable owners → compare provider options and placement scenarios → produce migration waves, runbooks and rollback → reviewers approve with full audit history → export a decision pack and evidence bundle.

**Non-goals:** owning or claiming a hyperscale data centre or bank-grade production environment; replacing legal counsel, auditors or provider due diligence; auto-migrating critical workloads; building a billing exchange, GPU marketplace or consumer hosting; *guaranteeing* compliance. (The product organises controls and evidence; accountable humans approve conclusions.)

## Part B: Nutin Constructs V1
**Working definition:** a single-rack, ground-deployable edge-infrastructure demonstrator integrating off-the-shelf compute, storage, networking, resilient power, cooling, physical security and remote management, while Nutin Cloud supplies policy, asset, evidence and fleet control.

**Why it exists:** long-term defensibility needs measured knowledge of power, cooling, networking, deployment, recovery and field support. A rack-scale demonstrator creates real reliability and cost data without pretending to own a data centre, and becomes a test bed for edge AI, energy-aware scheduling, local storage and thermal products. *The first version must prove safe operation and repeatable deployment, not raw benchmark supremacy.*

**Operating scenarios:** commission from an approved build and signed image; run a private knowledge assistant or backup with data staying local; keep approved services running during WAN loss and reconcile afterwards; fail over to backup power without uncontrolled shutdown; detect over-temperature, battery, storage, network or tamper faults and respond safely; restore from documented backup within measured recovery targets; patch or roll back with signed, staged releases; decommission with verified data sanitisation.

**Pilot stages:** design → bench → rack integration → failure testing → 30-day soak with planned fault injection → low-risk field pilot → proceed / revise / stop decision.

**Non-goals:** no satellites, wireless power or space hardware; no custom silicon or claimed DRAM replacement; no megawatt facility; no banking, payments, critical infrastructure or crypto mining; no harvesting of personal telemetry; no certification claims without external proof.
