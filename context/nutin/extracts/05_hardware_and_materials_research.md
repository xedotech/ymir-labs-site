> **BACKGROUND CONTEXT ONLY — do not publish verbatim. Public facts come from BRIEF.md; its DO NOT rules override this folder.**

# Extract: Science & Materials Roadmap and Technical Deep Dive: NCU, AFRAM, Materials (June 2026)

Sources: `NUTIN_FULL_FOUNDATION_FOLDER/06_Technical_DeepDive/SCIENCE_AND_MATERIALS_ROADMAP.md`, `NUTIN_Founding_Pack/03_Research/TECHNICAL_DEEPDIVE_NCU_AFRAM_MATERIALS.md`. Trimmed. **Everything here is long-range or exploratory.** On the site, at most one clearly labelled sentence about long-term hardware direction (see NUTIN_BIG_PICTURE.md §6).

## Purpose
Keep long-term science alive without making public claims that cannot be proved.

## Core technical principle
Turn big hardware dreams into measurable stages. A stage is only real if it produces one of: a test, a prototype, a customer result, a protected invention, a repeatable process, a trained person, or revenue.

## NCU (Nutin Computing Unit) ladder
- **NCU-0:** rugged edge AI box using existing CPU/GPU/NPU hardware; focus on enclosure, power, thermals, software stack, security and offline operation. The realistic first hardware-related product.
- **NCU-1:** custom board with power/thermal optimisation, still using purchased chips.
- **NCU-2:** chiplet-style module partnerships and advanced packaging research.
- **NCU-3:** custom accelerator blocks through foundry/EDA partners; needs compiler/runtime and benchmark discipline.
- **NCU-4:** a long-term full compute ecosystem.
- **Early metrics:** tokens per joule, images per watt, sustained temperature under load, uptime through power fluctuation, inference latency, repair time, local model capability, privacy/security posture, support burden.

## AFRAM (memory research family)
- **AFRAM-A:** software/architecture memory efficiency: compression, retrieval, caching, context pruning, memory-aware scheduling, near-memory concepts simulated in software. Can start now with software benchmarks.
- **AFRAM-F:** ferroelectric memory literature track (HfO2/HZO). Requires researchers and lab partners.
- **AFRAM-P:** phase-change / neuromorphic memory literature track. Requires strict scepticism.
- **Policy:** no claim that AFRAM beats DRAM until measured device/system data exists.

## Materials and energy programmes (research directions)
- **Thermal:** thermal interface materials, heat spreaders, cold plates, airflow, cooling basics. Can yield practical products earlier than chips.
- **Battery safety:** pack architecture, fire barriers, monitoring, recycling.
- **Power:** buy SiC/GaN devices first; build drivers, packaging, firmware, chargers and power-quality monitoring for edge compute.
- **Glass-ceramics:** insulators, tiles, housings, thermal barriers. Research-only unless a real product emerges.

## Scientific discipline
For every idea: define the property targeted, compare to current materials, identify the test method, the lab access needed, cost/scaling issues and safety issues, and tag it build now / research / scrap / watch. Always write the hypothesis before the experiment; log everything including failures; compare against a cheap commercial baseline; use partner labs before unsafe private experiments; separate public claims from internal raw notes.

**Scrap or pause** if: no lab access, unsafe handling, no measurable product path, only hype articles support it, impossible cost, no customer problem solved, or IP can't be protected or published safely.
