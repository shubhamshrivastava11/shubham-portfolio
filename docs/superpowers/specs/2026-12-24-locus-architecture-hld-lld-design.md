# Locus AI Case Study: HLD/LLD Architecture Toggle — Design Spec

**Goal:** Upgrade the existing AI Architecture section on `/case/locus` from a single diagram into a toggleable **HLD** (High-Level Design) / **LLD** (Low-Level Design) pair, so the section reads as a more rigorous system-design artifact for Staff/Senior PM hiring audiences.

**Non-goals:**
- No new factual, technical, or metric claims anywhere. Every LLD node is a direct decomposition of a sentence already published in `src/data/caseStudies.js`'s `architecture` object (or elsewhere on the site) — never an invented implementation detail (no fabricated vector DB, chunking strategy, data schema, or processing order that isn't already stated).
- No changes to the homepage (`src/App.jsx`'s `#locus` section, `LocusFlowDiagram`, `FLOW_STEPS`).
- No changes to the other 4 case studies (`jj-ai-invoice`, `deloitte-compliance`, `cygnus-aml`, `digital-i-mobile`).
- No new npm dependencies.
- The existing HLD diagram (`ArchitectureDiagram`, the 4-layer vertical stack) is visually unchanged — it simply becomes the content of the "HLD" tab.

## Data shape

Extend the existing `architecture` object in the `locus` entry of `src/data/caseStudies.js`. The current `layers` / `mvp02Layer` keys are untouched (they're the HLD data). Add a sibling `lld` object:

```js
architecture: {
  heading: "How it's built: read-only ingestion, grounded memory, cited answers",
  intro: 'Four layers, in production today, plus a fifth now in development:',
  layers: [ /* ...existing HLD layers, unchanged... */ ],
  mvp02Layer: { /* ...existing, unchanged... */ },
  lld: {
    layers: [
      {
        key: 'sources', title: 'Sources', mode: 'group',
        nodes: [
          { label: 'Slack',  brand: 'slack',  desc: 'Read-only OAuth listener' },
          { label: 'Gmail',  brand: 'gmail',  desc: 'Read-only OAuth listener' },
          { label: 'Notion', brand: 'notion', desc: 'Read-only OAuth listener' },
        ],
      },
      {
        key: 'memory', title: 'Memory Engine', mode: 'group',
        nodes: [
          { label: 'Retrieval (RAG)', desc: 'Retrieval over organizational context' },
          { label: 'Claude API', brand: 'claude', desc: 'Reasoning & generation' },
          { label: 'MCP', desc: 'Model Context Protocol' },
          { label: 'FastAPI', brand: 'fastapi', desc: 'Backend orchestration' },
        ],
      },
      {
        key: 'trust', title: 'Trust Layer', mode: 'sequence',
        nodes: [
          { label: 'Memory', desc: 'Grounded answer drafted from retrieved context' },
          { label: 'Citation', desc: 'Source citation attached to the answer' },
          { label: 'View Original', desc: 'Link-through to the original Slack, Gmail, or Notion source' },
        ],
      },
      {
        key: 'surface', title: 'Product Surface', mode: 'group',
        nodes: [
          { label: 'Loci', desc: 'Conversational assistant' },
          { label: 'Memory Explorer', desc: 'Structured memory browsing' },
          { label: 'Team Pulse', desc: 'Synthesized organizational digest' },
        ],
      },
    ],
    mvp02: {
      title: 'MVP 02 · Memory Intelligence', status: 'In development',
      centerLabel: 'Canonical Memory Objects',
      tags: ['Freshness', 'Supersession', 'Conflict detection', 'Provenance'],
    },
  },
},
```

Rationale for `mode`:
- `'group'` = the sub-nodes are listed together in the source text with no stated order (Sources, Memory Engine, Product Surface) → rendered as a wrapped row of parallel pills, no connecting arrows.
- `'sequence'` = the sub-nodes have an explicit, already-published order (the Trust Layer is stated verbatim elsewhere on the site as "Memory → Citation → View Original") → rendered as pills connected by `→`.

`lld.mvp02` decomposes the already-published sentence "Canonical Memory Objects feed back into the Memory Engine to track freshness, supersession, conflict detection, and provenance" into one center label + 4 tracked-property tags, in the same order as published.

## Component changes (`src/pages/CaseStudy.jsx`)

**Imports:** add `useState` to the React import, add `AnimatePresence` to the `framer-motion` import (both currently absent from this file).

**New local state**, declared inside `CaseStudy()` alongside the other derived booleans:
```js
const [archView, setArchView] = useState('hld');
```

**New component**, `ArchitectureDiagramLLD({ layers, mvp02, accent })`, defined next to the existing `ArchitectureDiagram` (same file, same conventions: inline styles, `C`/`accent` tokens). Structure per layer card — same outer card chrome as `ArchitectureDiagram` (`C.surface` background, `C.border`, `3px solid ${accent}` left border, connecting vertical line between cards) — but instead of one description paragraph, renders a wrapped flex row of small nested cards (`C.bg` background, `1px solid ${C.border}`, `10px` radius, `10px 12px` padding), one per node: optional `<Brand id={n.brand} size={14} radius={4}/>`, bold label, muted one-line desc below. In `'sequence'` mode, a `→` glyph (styled like the Model Evaluation contrast arrow: `fontSize: '0.75rem', color: C.subtle`) sits between consecutive node cards. The trailing MVP 02 block mirrors the HLD version's dashed-border treatment, with the `centerLabel` as the card's title and the 4 `tags` rendered as small accent-tinted pills in a wrapped row beneath the description.

**Toggle UI**, inserted between `cs.architecture.intro` and the diagram, styled identically to the homepage's `Product`/`How it works` toggle (`App.jsx:895-910` — same pill button markup, same active-state `GRAD` background, same `aria-pressed`), with `[['hld', 'HLD'], ['lld', 'LLD']]` as the pair list and `archView`/`setArchView` as the state.

**Swap behavior**: wrap the two diagram variants in `<AnimatePresence mode="wait">`, each as a `motion.div` with `initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}`, matching the homepage's crossfade exactly. `archView === 'hld'` renders the existing `<ArchitectureDiagram .../>` call unchanged; `archView === 'lld'` renders the new `<ArchitectureDiagramLLD layers={cs.architecture.lld.layers} mvp02={cs.architecture.lld.mvp02} accent={accent}/>`.

**Gating**: a `hasLld = Boolean(cs.architecture && cs.architecture.lld)` boolean (matching this file's existing `Boolean(x && x.y)` convention, e.g. `hasRoadmap`) controls whether the toggle renders at all. When `hasLld` is false, the section falls back to today's behavior: just the HLD diagram, no toggle. This only matters for future case studies that might add `architecture` without `lld` — the `locus` entry being built here always has both.

## Verification

Same discipline as the rest of this page's sections:
1. `npm run build` — must succeed with no errors.
2. `npm run dev`, navigate to `/case/locus`, confirm: the HLD tab is selected by default and visually unchanged from today; clicking LLD crossfades to the new diagram; each LLD layer shows the correct sub-nodes with correct icons (Slack/Gmail/Notion on Sources, Claude/FastAPI on the two Memory Engine nodes that have them); the Trust Layer shows 3 nodes connected by arrows in Memory → Citation → View Original order; the MVP 02 LLD block shows the 4 tags; toggling back to HLD restores the original diagram exactly; no console errors.
3. Confirm no other page or case study changed (`git diff --stat` should only touch `src/data/caseStudies.js` and `src/pages/CaseStudy.jsx`).
