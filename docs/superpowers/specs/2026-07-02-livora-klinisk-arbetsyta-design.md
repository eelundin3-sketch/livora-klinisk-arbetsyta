# Livora Klinisk Arbetsyta — Demo Design

**Date:** 2026-07-02
**Status:** Approved for autonomous build (user directive: "Build something based on this prompt, and use all the interviews here as inspiration")

## What this is

A working, pitchable demo of Livora's unified clinician workspace for Swedish primary care. It implements the nine features from Erik's own demo spec (`Desktop/livora-demo-features.md`), rebuilt to the regulatory discipline of the "20 AI Agent Concepts, Built to Regulation" document, and grounded in the 31 clinician interviews through a visible evidence layer.

Three source documents govern the build, in priority order where they conflict:

1. **The 20-agent regulation document** (the prompt) — the compliance line: every feature transforms/compiles/formats a conclusion a clinician already reached, with structural human review; nothing independently evaluates a patient's status, urgency, or eligibility.
2. **`livora-demo-features.md`** — the feature list, build order, and demo choreography.
3. **The 31 interviews** — verbatim grounding: quotes, workflow details, dataset calibration.

## Deliberate scope decisions

- **Synthetic data only, deterministic.** Static typed TS seed modules, never randomized at runtime. Same demo twice in a row gives the same result.
- **No backend, no auth, no DB.** Persona picker sets a session variable. All state is client-side React state; a page reload resets the demo (a feature, not a bug — repeatable demos).
- **No live LLM calls.** All "generated" content is pre-authored per synthetic case (the demo spec explicitly endorses this: "ingen i publiken kan se om texten kom från en modell eller skrevs i förväg").
- **Honesty is UI, not pitch-talk.** Every AI-touched surface carries the amber "unverified/model-generated" state until a clinician confirms it (green). Each action panel has a one-line "Regulatorisk gräns" footer stating what the system deliberately does NOT do.

## Stack

Next.js 16.2 (App Router, verified against bundled docs in `node_modules/next/dist/docs/` — async request APIs and middleware→proxy do not affect this build), React 19, Tailwind CSS 4, TypeScript. Liv Labs design tokens ported from the approved `Demo/Boss Clinic Account/design/tokens.css`: cream canvas, racing green `#06402B`, semantic rule **green = clinician-confirmed, amber = model-generated/unverified**, Fraunces display + Inter body.

## Architecture

```
src/
  data/          # deterministic seed — the demo IS this data
    patients.ts        # 16 patients, Swedish names, fake personnummer, chronic dx, meds, visits
    arenden.ts         # queue items across 5 types: recept | provsvar | sjukintyg | remiss | meddelande
    referrals.ts       # outgoing referrals/lab orders w/ dates for Bevakning (loop-closer)
    sbar.ts            # pre-authored SBAR variants per patient × recipient specialty
    phrases.ts         # FK-calibrated phrase library per diagnosis (utmattning, depression, ryggsmärta)
    notes.ts           # dual-audience note pairs (clinical terse + patient plain-language)
    evidence.ts        # interview evidence: verbatim quotes keyed by feature, extracted from the 31 transcripts
  lib/
    types.ts           # all domain types
    rules.ts           # pure date-math: pickup-gap check, early-pickup check, overdue-vs-SLA
    store.tsx          # React context: persona, queue state, outbox, journal, toasts
  components/
    shell/             # sidebar, topbar, persona picker, demo banner ("syntetisk data")
    queue/             # unified list, filter chips, row, severity badge, age indicator
    panels/            # per-type inline action panels (accordion)
    patient/           # timeline, notes w/ dual-view toggle, clone-note
    bevakning/         # loop-closer table
    ui/                # Evidence popover ("Grundat i intervju"), RegulatoryLine footer, StateBadge
```

Routes: `/` (persona picker) → `/inkorg` (the core view) · `/bevakning` · `/patient/[id]`.

## Feature map (build order) and its regulatory basis

| # | Feature | From demo spec | Regulatory basis (20-doc) |
|---|---------|----------------|---------------------------|
| 1 | Synthetic dataset w/ severity variance | §1 | — (substrate) |
| 2 | Unified queue, filter chips not tabs, inline expansion | §2 | Aggregation/presentation of already-recorded items |
| 3 | Severity badges | §3 | **Reframed**: badge = the lab's own flag + deterministic seeded rule trace, shown in a "varför flaggat" tooltip. The UI never claims AI classified clinical severity (the 20-doc excludes content-based criticality classification). |
| 4 | One-click normal-result flow | §4 | Executes the clinician's confirmation; button exists ONLY on `normal` items — red items visibly lack the shortcut |
| 5 | Renewal gap-check w/ visible date math | §5 | Agent 13: checklist surfaced, no pre-staging; doctor decides, then system executes |
| 6 | SBAR referral, recipient-tailored, side-by-side | §6 | Agent 3: reformatting signed content per pre-set specialty rule; review before send |
| 7 | Sjukintyg w/ phrase library + mandatory own-assessment field | §7 | Agent 1: draft from documentation, flag unsupported fields, sign and submit are separate explicit actions; the doctor's own assessment field is never pre-filled |
| 8 | Dual-audience note toggle | §8 | Agent 19: reformatting a signed note for a second audience, separate review gate, Art 50 "AI-genererad" label |
| 9 | Clone note w/ today's date | §9 | Trivial procedural (Hakan Kurt's verbatim request) |
| 10 | Bevakning (referral/result loop-closer) | — | Agent 4: overdue by date vs. region SLA, never ranked by clinical severity; UI states this |
| 11 | Evidence layer: "Grundat i intervju" popovers | — | Meta-feature: every feature cites the verbatim clinician quote that motivated it |

## Interview evidence pipeline

A workflow fans out readers over all 31 transcripts, each extracting: interviewee name/role, verbatim quotes (Swedish preserved) relevant to any of the 11 features above, workflow details usable for dataset calibration, and systems named (Cosmic, TakeCare, 1177, Webcert, Pascal, Lifecare…). Results compile into `src/data/evidence.ts`. Quotes render verbatim in the UI with attribution as given in the transcripts.

## Demo choreography (encoded in the UI, sidebar order)

Open on Inkorg → click through 3 item types inline without leaving the page (20 seconds, proves "inga flikbyten") → attempt the red lab result: no shortcut exists, full review panel → renewal flag with the date math shown → SBAR side-by-side toggle → sjukintyg before/after with the empty mandatory assessment field highlighted → dual-note toggle → "och förresten": clone-note.

## Error handling & testing

Deterministic data means the main failure modes are type drift and rule bugs. `lib/rules.ts` is pure and unit-tested (vitest): gap thresholds, early-pickup detection, SLA overdue arithmetic, boundary dates. Components are typechecked (`tsc --noEmit`) and the app is click-verified via preview browser before delivery.

## What is deliberately absent

Real EHR write integration, NPÖ/consent flows, medication recommendations, autonomous triage/prioritization by content, auto-submission of anything to FK/registries — per both the demo spec's "Skippa helt" section and the 20-doc's four excluded concepts. The demo banner states data is synthetic and integrations are simulated.
