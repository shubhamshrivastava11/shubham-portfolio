# Locus AI Case Study — Strategic Depth Sections — Design

## Context

Feedback on the portfolio (via the user, relaying outside review) flagged that the Locus AI case study is missing elements expected of senior-level AI product strategy: an AI architecture diagram, model evaluation, AI hypothesis, scalability plan, and GTM strategy.

Hard constraint, set explicitly by the user after discussion: every new section must be built **only from facts already true and published elsewhere on the site** — reorganized and reframed, not fabricated. No new model names, cost figures, pricing, or metrics that aren't already stated. This matches the project's established zero-fabrication policy (see `project_portfolio` memory — a prior unsolicited patch with invented claims was rejected).

In practice this means each "missing" element already has real raw material on the site today, just not labeled or surfaced as such:

| Missing element | Where the real material already lives |
|---|---|
| AI Hypothesis | `problem.body` — the "Enterprise Search → RAG → Locus MVP01 → MVP02" question-evolution paragraph |
| AI Architecture | Scattered across `built.items`, `approach.steps`, project `tags` (Claude API, MCP, FastAPI, Slack/Gmail/Notion APIs, RAG) |
| Model Evaluation | The Memory → Citation → View Original trust flow, and MVP02's conflict/provenance work |
| Scalability Plan | The `roadmap` "Vision" stage + the "read-only, zero-workflow-change integration model" decision in `approach.steps` |
| GTM Strategy | The same zero-workflow-change decision (it's a GTM lever, not just a technical one) + `voc.companies` (real interviewed companies) + current pilot numbers |

This spec's job is to pull each of these out into its own clearly labeled section, written with more force ("make it impactful" — user's direction), without introducing anything new and unverifiable.

## Placement & page order

All five sections are **Locus-only** — added to the `locus` object in `src/data/caseStudies.js`, rendered conditionally in `src/pages/CaseStudy.jsx` exactly like the existing optional `voc`/`roadmap`/`gallery` sections (`Boolean(cs.xxx)` guards), so the other four case studies are untouched and the `order`/`num` auto-numbering logic (`CaseStudy.jsx:62-63`) continues to work without manual renumbering.

New section order for Locus:

```
problem → aiHypothesis → voc → approach → architecture → built → modelEval → roadmap → scalability → gallery → gtm → results → learnings
```

Rationale for each insertion point:
- **AI Hypothesis** right after Problem: states the technical bet before VoC validates it.
- **Architecture** right after Approach: the approach section already narrates the read-only/grounded decision; the diagram makes it concrete.
- **Model Evaluation** right after Built: evaluates what was just described as shipped.
- **Scalability** right after Roadmap: forward-looking, pairs naturally with the Vision stage already there.
- **GTM** right after Gallery, before Results: frames commercial context immediately before the results it produced.

## Section-by-section content design

### 1. AI Hypothesis
**Heading:** "The bet: trust and continuity, not retrieval, is the bottleneck"
**Body:** Lifts and sharpens the existing four-stage question framing (Enterprise Search → Traditional RAG → MVP01 → MVP02) out of the Problem section's prose into its own callout-led section. Explicit hypothesis statement as a bold pull-quote (same visual treatment as `problem.callout`): *"The dollar of enterprise AI value sits in grounded, citable, decay-aware memory — not in one more retrieval layer on top of existing search."*
**Evidence line:** ties back to what already validates it — 30+ customer conversations and the 25-interview VoC study (both already stated numbers).

### 2. AI Architecture
**Heading:** "How it's built: read-only ingestion → grounded memory → cited answers"
**Visual:** a new layered architecture diagram (distinct from the homepage's horizontal `LocusFlowDiagram` — that one's a flow/sequence; this one is a layer stack, appropriate for "architecture"):
1. **Sources** — Slack / Gmail / Notion, read-only OAuth listeners (brand icons)
2. **Memory Engine** — RAG retrieval, orchestrated via Claude API + MCP + FastAPI (already-stated tags)
3. **Trust Layer** — Memory → Citation → View Original grounding
4. **Product Surface** — Loci (assistant), Memory Explorer, Team Pulse
5. **MVP02 overlay** (dashed, "in development") — Canonical Memory Objects feeding back into layer 2 for freshness/supersession/provenance

Each layer is a labeled card; a connecting line runs top to bottom. Reuses `Brand`/`BRANDS` for source icons — see Component Architecture below for the refactor this requires.
**Body:** one short paragraph per layer, built from existing `built.items` descriptions.

### 3. Model Evaluation
**Heading:** "Evaluation by construction, not by benchmark"
**Body:** states plainly that Locus's evaluation strategy is structural: every answer must resolve to a citation back to its source, so correctness is user-verifiable per-answer in real time rather than inferred from an aggregate offline score. MVP02's conflict-detection/provenance work extends this to evaluating the memory itself (is it still current), not just whether a given retrieval was relevant.
**Visual:** a two-row before/after-style contrast block, reusing the site's existing strikethrough → arrow treatment from the Results section (`r.before` / `r.after` pattern) for visual consistency:
- "Opaque accuracy score" → "Per-answer, user-verifiable grounding"
- "One-time offline eval" → "Continuous conflict & provenance detection (MVP02)"

### 4. Scalability Plan
**Heading:** "Scaling connectors, not rebuilding the core"
**Body:** three short beats, no new numbers:
- **Now:** 20+ connectors already live on the same read-only OAuth-listener pattern per source — adding a source is additive, not a re-architecture.
- **Near-term:** MVP02 exists specifically because memory *volume* growth creates a harder scaling problem than connector count — freshness, supersession, and conflict detection are the scaling bottleneck, not ingestion.
- **Long-term:** the existing Vision roadmap stage, restated — org-wide expansion distributed via APIs and agent-access patterns (MCP), serving people and AI agents alike.
**Visual:** simple 3-column "Now / Near-term / Long-term" layout, not a duplicate of the roadmap stepper directly above it.

### 5. GTM Strategy
**Heading:** "Adoption as the product decision"
**Body:** two-column "Now / Next":
- **Now (adoption wedge):** the zero-workflow-change, read-only integration choice *is* the GTM strategy, not just an engineering choice — it's explicitly what lowers the adoption bar (already-stated reasoning from `approach.steps`). Current motion: pilot-led, 40+ users in controlled adoption, B2B pilots in progress (already-stated numbers). Implied ICP from who was actually interviewed: high-context Product/Engineering/Ops teams at companies like Snowflake, Figma, Plaid, Cisco, Ford (`voc.companies`, already listed).
- **Next (expansion channel):** same Vision-stage language — API and MCP agent-access distribution as the path beyond direct pilots.

## Component architecture & data flow

- `src/data/caseStudies.js`: add `aiHypothesis`, `architecture`, `modelEval`, `scalability`, `gtm` keys to the `locus` object only. Shapes mirror existing sibling sections (e.g. `aiHypothesis: { heading, body, callout, evidence }`, matching `problem`'s shape).
- `src/pages/CaseStudy.jsx`: add `hasAiHypothesis`/`hasArchitecture`/`hasModelEval`/`hasScalability`/`hasGtm` booleans next to the existing `hasVoc`/`hasRoadmap`/`hasGallery`, extend the `order` array, add five new `<motion.section>` blocks following the exact visual conventions already used (`SLabel`, `up()` stagger, `C.surface` cards, `accent` border-left, `G`/`GE` gradient text for callouts/numbers).
- **Targeted refactor required:** the Architecture diagram needs real brand icons (Slack/Gmail/Notion), but `Brand`/`BRANDS` currently live only in `src/App.jsx` and aren't exported. Extract both into a new `src/components/Brand.jsx`, and update `App.jsx` to import from there instead of defining locally. This is in-scope (not a drive-by refactor) because the new diagram directly needs it, and it removes a would-be duplicate `BRANDS` dict in `CaseStudy.jsx`.
- New diagram component `ArchitectureDiagram`, defined locally in `CaseStudy.jsx` (Locus-only, not reused elsewhere — no new file needed beyond the `Brand` extraction). Static layered-card layout; no new animation library or state beyond what Framer Motion already provides via the existing `up()`/`whileInView` pattern used for every other section.

## Accessibility, responsiveness, testing

- New sections follow the exact same responsive/motion conventions as every existing section (`grid md:grid-cols-*`, `whileInView` once-triggered fade-up) — no new patterns to validate.
- No test runner in this repo; verification is `npm run build` plus a manual pass in the dev server at desktop and mobile widths, consistent with the rest of the codebase.

## Explicit non-goals

- Not adding any new factual claims, metrics, model names, pricing, or cost figures — every sentence must trace to something already published on the site.
- Not touching the homepage spotlight (`src/App.jsx`'s `#locus` section) or its existing `LocusFlowDiagram` — this pass is scoped to `/case/locus` only.
- Not adding these sections to the other four case studies (J&J, Deloitte, Cygnus, Digital iTechnology) — they don't have the same AI-strategy-depth expectation and shoehorning would read as padding.
