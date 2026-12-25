# Locus AI Case Study Strategy Sections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add five new sections to the `/case/locus` case study page — AI Hypothesis, AI Architecture, Model Evaluation, Scalability, and GTM Strategy — addressing feedback that the case study lacked senior-level AI strategy signals, built entirely from facts already published elsewhere on the site.

**Architecture:** Each section is a `{ heading, ... }` object added to the `locus` entry in `src/data/caseStudies.js`, rendered as a new `<motion.section>` in `src/pages/CaseStudy.jsx` following the exact visual conventions already used by `problem`/`approach`/`built` (SLabel, `up()` stagger, `C.surface` cards, `accent` border). The Architecture section also needs real brand icons (Slack/Gmail/Notion/Claude/FastAPI), which requires extracting the `Brand`/`BRANDS` helper (currently private to `src/App.jsx`) into a shared `src/components/Brand.jsx` module.

**Tech Stack:** React 19, Framer Motion 12, React Router 7, Vite 8 — all already dependencies. No new npm packages, no backend, no new routes (same `/case/locus` page).

## Global Constraints

- No new factual claims, metrics, model names, pricing, or cost figures anywhere in this work — every sentence in every new section must trace to something already published on the site (see the spec's source-material table).
- All five new sections apply to the `locus` case study only — the other four case studies (`jj-ai-invoice`, `deloitte-compliance`, `cygnus-aml`, `digital-i-mobile`) are untouched.
- No new npm dependencies.
- Follow existing code style exactly: inline `style={{...}}` objects, no CSS-in-JS libraries, same `C`/`accent`/`up()`/`SLabel` conventions already used throughout `CaseStudy.jsx`.
- Not touching the homepage spotlight (`src/App.jsx`'s `#locus` section) or its existing `LocusFlowDiagram`/`FLOW_STEPS` — this plan is scoped to `/case/locus` only, except for the `Brand` extraction (Task 1), which changes *where* `Brand`/`BRANDS` live but not their behavior or appearance in `App.jsx`.
- No test runner in this repo — verification is `npm run build` plus a manual check in the dev server, matching the rest of the codebase.
- Section order on the page must end up: `problem → aiHypothesis → voc → approach → architecture → built → modelEval → roadmap → scalability → gallery → gtm → results → learnings`.

---

### Task 1: Extract `Brand`/`BRANDS`/`LinkedIn`/`GitHub` into a shared component

**Files:**
- Create: `src/components/Brand.jsx`
- Modify: `src/App.jsx:1-111`

**Interfaces:**
- Consumes: nothing new (pure extraction).
- Produces: `src/components/Brand.jsx` exports `LinkedIn`, `GitHub` (icon components, zero props) and `Brand` (props `{ id, size = 16, radius }`). Task 3 (Architecture section) imports `Brand` from this file into `CaseStudy.jsx`.

- [ ] **Step 1: Create `src/components/Brand.jsx`**

```jsx
const LinkedIn = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const GitHub = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

/* Mirrors the two color tokens Brand actually needs (C.subtle, C.text) from
   App.jsx's/CaseStudy.jsx's local color objects — kept local here rather than
   importing either file's `C`, matching this codebase's existing pattern of
   each file owning its own small color-token object. */
const SUBTLE = '#6B6775';
const TEXT = '#14121F';

/* ── Brand logos ──
   Real logos (sourced from an open, CC0-licensed icon set) get an actual
   SVG. Brands that library excludes for trademark reasons (AWS, Azure,
   Salesforce, Tableau, Slack...) plus employers/universities/cert bodies
   with no safe logo source get a designed monogram badge instead, in the
   brand's real color where confidently known, or the site's own accent
   palette otherwise. */
export const BRANDS = {
  python:         { logo: '/logos/python.svg', name: 'Python' },
  react:          { logo: '/logos/react.svg', name: 'React' },
  figma:          { logo: '/logos/figma.svg', name: 'Figma' },
  notion:         { logo: '/logos/notion.svg', name: 'Notion' },
  google:         { logo: '/logos/google.svg', name: 'Google' },
  googleanalytics:{ logo: '/logos/googleanalytics.svg', name: 'Google Analytics' },
  googlecloud:    { logo: '/logos/googlecloud.svg', name: 'Google Cloud' },
  databricks:     { logo: '/logos/databricks.svg', name: 'Databricks' },
  postman:        { logo: '/logos/postman.svg', name: 'Postman' },
  coursera:       { logo: '/logos/coursera.svg', name: 'Coursera' },
  apple:          { logo: '/logos/apple.svg', name: 'Apple' },
  youtube:        { logo: '/logos/youtube.svg', name: 'YouTube' },
  jira:           { logo: '/logos/jira.svg', name: 'Jira' },
  mixpanel:       { logo: '/logos/mixpanel.svg', name: 'Mixpanel' },
  sap:            { logo: '/logos/sap.svg', name: 'SAP' },
  miro:           { logo: '/logos/miro.svg', name: 'Miro' },
  claude:         { logo: '/logos/claude.svg', name: 'Claude' },
  anthropic:      { logo: '/logos/anthropic.svg', name: 'Anthropic' },
  fastapi:        { logo: '/logos/fastapi.svg', name: 'FastAPI' },
  langchain:      { logo: '/logos/langchain.svg', name: 'LangChain' },
  scrumalliance:  { logo: '/logos/scrumalliance.svg', name: 'Scrum Alliance' },
  trello:         { logo: '/logos/trello.svg', name: 'Trello' },
  zoom:           { logo: '/logos/zoom.svg', name: 'Zoom' },
  linkedin:       { component: 'LinkedIn', name: 'LinkedIn' },
  github:         { component: 'GitHub', name: 'GitHub' },

  // Fallback monograms — real known brand color
  aws:            { mono: 'AWS', color: '#FF9900', name: 'AWS' },
  azuredevops:    { mono: 'ADO', color: '#0078D4', name: 'Azure DevOps' },
  salesforce:     { mono: 'SF',  color: '#00A1E0', name: 'Salesforce' },
  tableau:        { mono: 'TB',  color: '#E97627', name: 'Tableau' },
  powerbi:        { mono: 'PBI', color: '#F2C811', name: 'Power BI' },
  slack:          { mono: 'SL',  color: '#4A154B', name: 'Slack' },
  gmail:          { mono: 'GM',  color: '#EA4335', name: 'Gmail' },
  jnj:            { logo: '/logos/jnj.svg', wordmark: true, name: 'Johnson & Johnson' },
  deloitte:       { logo: '/logos/deloitte.svg', wordmark: true, name: 'Deloitte' },
  pmi:            { mono: 'PMI', color: '#6E217A', name: 'Project Management Institute' },
  mulesoft:       { mono: 'MU',  color: '#00A0DF', name: 'MuleSoft' },

  // Fallback monograms — site accent palette (no confidently-known brand color)
  amplitude:      { mono: 'AM',  color: '#7C3AED', name: 'Amplitude' },
  productboard:   { mono: 'PB',  color: '#4F46E5', name: 'Productboard' },
  deeplearningai: { mono: 'DL',  color: '#047857', name: 'DeepLearning.AI' },
  marquis:        { mono: 'WW',  color: '#B45309', name: "Marquis Who's Who" },
  pendo:          { mono: 'PD',  color: '#BE123C', name: 'Pendo.io' },
  workato:        { mono: 'WK',  color: '#0F766E', name: 'Workato' },
  wes:            { mono: 'WES', color: '#0369A1', name: 'World Education Services' },
  productschool:  { mono: 'PS',  color: '#7C3AED', name: 'Product School' },
  britishcouncil: { mono: 'BC',  color: '#4F46E5', name: 'British Council' },
  heyfurnish:     { mono: 'HF',  color: '#047857', name: 'HeyFurnish' },
  locus:          { mono: 'LO',  color: '#84CC16', name: 'Locus AI' },
  cygnus:         { mono: 'CY',  color: '#B45309', name: 'Cygnus Compliance' },
  digitalitech:   { mono: 'DI',  color: '#BE123C', name: 'Digital iTechnology' },
  openlogix:      { mono: 'OL',  color: '#0369A1', name: 'Openlogix' },
  worldsoft:      { mono: 'WT',  color: '#4F46E5', name: 'Worldsoft Technologies' },
  oakland:        { logo: '/logos/oakland.svg', wordmark: true, name: 'Oakland University' },
  rgpv:           { mono: 'RG',  color: '#047857', name: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya' },
};

export const Brand = ({ id, size = 16, radius }) => {
  const b = BRANDS[id];
  if (!b) return null;
  if (b.logo) {
    // Wordmark logos (company text logos, wide aspect ratio) get a fixed
    // height + auto width instead of a forced square — squashing "Deloitte."
    // into a 16x16 box would render it as an unreadable sliver.
    return b.wordmark
      ? <img src={b.logo} alt="" title={b.name} loading="lazy" style={{ display: 'inline-block', height: size, width: 'auto', maxWidth: size * 4.5, objectFit: 'contain', flexShrink: 0 }}/>
      : <img src={b.logo} alt="" title={b.name} width={size} height={size} loading="lazy" style={{ display: 'inline-block', objectFit: 'contain', flexShrink: 0 }}/>;
  }
  if (b.component === 'LinkedIn') return <span title={b.name} style={{ display: 'inline-flex', color: SUBTLE, flexShrink: 0 }}><LinkedIn/></span>;
  if (b.component === 'GitHub') return <span title={b.name} style={{ display: 'inline-flex', color: SUBTLE, flexShrink: 0 }}><GitHub/></span>;
  /* Fallback monograms are deliberately mono-tone (not per-brand color) —
     a wall of differently-colored invented badges next to real, correctly
     colored logos read as noisy. Real logos carry the color; these recede. */
  return (
    <span title={b.name} style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      width: size, height: size, borderRadius: radius ?? Math.round(size * 0.28),
      background: TEXT, color: '#fff', fontSize: Math.max(7, size * 0.34), fontWeight: 800, letterSpacing: '-0.02em',
    }}>
      {b.mono}
    </span>
  );
};

export { LinkedIn, GitHub };
```

- [ ] **Step 2: Replace the extracted block in `src/App.jsx` with an import**

Find this exact block (`src/App.jsx` lines 1–111 — everything from the top of the file through the blank line after `Brand`'s closing `};`, right before the `DeckArrows` comment):

```js
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Briefcase, GraduationCap, Award, ArrowRight, Download, MapPin, Star, Pin, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const LinkedIn = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const GitHub = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

/* ── Brand logos ──
   Real logos (sourced from an open, CC0-licensed icon set) get an actual
   SVG. Brands that library excludes for trademark reasons (AWS, Azure,
   Salesforce, Tableau, Slack...) plus employers/universities/cert bodies
   with no safe logo source get a designed monogram badge instead, in the
   brand's real color where confidently known, or the site's own accent
   palette otherwise. */
const BRANDS = {
  python:         { logo: '/logos/python.svg', name: 'Python' },
  react:          { logo: '/logos/react.svg', name: 'React' },
  figma:          { logo: '/logos/figma.svg', name: 'Figma' },
  notion:         { logo: '/logos/notion.svg', name: 'Notion' },
  google:         { logo: '/logos/google.svg', name: 'Google' },
  googleanalytics:{ logo: '/logos/googleanalytics.svg', name: 'Google Analytics' },
  googlecloud:    { logo: '/logos/googlecloud.svg', name: 'Google Cloud' },
  databricks:     { logo: '/logos/databricks.svg', name: 'Databricks' },
  postman:        { logo: '/logos/postman.svg', name: 'Postman' },
  coursera:       { logo: '/logos/coursera.svg', name: 'Coursera' },
  apple:          { logo: '/logos/apple.svg', name: 'Apple' },
  youtube:        { logo: '/logos/youtube.svg', name: 'YouTube' },
  jira:           { logo: '/logos/jira.svg', name: 'Jira' },
  mixpanel:       { logo: '/logos/mixpanel.svg', name: 'Mixpanel' },
  sap:            { logo: '/logos/sap.svg', name: 'SAP' },
  miro:           { logo: '/logos/miro.svg', name: 'Miro' },
  claude:         { logo: '/logos/claude.svg', name: 'Claude' },
  anthropic:      { logo: '/logos/anthropic.svg', name: 'Anthropic' },
  fastapi:        { logo: '/logos/fastapi.svg', name: 'FastAPI' },
  langchain:      { logo: '/logos/langchain.svg', name: 'LangChain' },
  scrumalliance:  { logo: '/logos/scrumalliance.svg', name: 'Scrum Alliance' },
  trello:         { logo: '/logos/trello.svg', name: 'Trello' },
  zoom:           { logo: '/logos/zoom.svg', name: 'Zoom' },
  linkedin:       { component: 'LinkedIn', name: 'LinkedIn' },
  github:         { component: 'GitHub', name: 'GitHub' },

  // Fallback monograms — real known brand color
  aws:            { mono: 'AWS', color: '#FF9900', name: 'AWS' },
  azuredevops:    { mono: 'ADO', color: '#0078D4', name: 'Azure DevOps' },
  salesforce:     { mono: 'SF',  color: '#00A1E0', name: 'Salesforce' },
  tableau:        { mono: 'TB',  color: '#E97627', name: 'Tableau' },
  powerbi:        { mono: 'PBI', color: '#F2C811', name: 'Power BI' },
  slack:          { mono: 'SL',  color: '#4A154B', name: 'Slack' },
  gmail:          { mono: 'GM',  color: '#EA4335', name: 'Gmail' },
  jnj:            { logo: '/logos/jnj.svg', wordmark: true, name: 'Johnson & Johnson' },
  deloitte:       { logo: '/logos/deloitte.svg', wordmark: true, name: 'Deloitte' },
  pmi:            { mono: 'PMI', color: '#6E217A', name: 'Project Management Institute' },
  mulesoft:       { mono: 'MU',  color: '#00A0DF', name: 'MuleSoft' },

  // Fallback monograms — site accent palette (no confidently-known brand color)
  amplitude:      { mono: 'AM',  color: '#7C3AED', name: 'Amplitude' },
  productboard:   { mono: 'PB',  color: '#4F46E5', name: 'Productboard' },
  deeplearningai: { mono: 'DL',  color: '#047857', name: 'DeepLearning.AI' },
  marquis:        { mono: 'WW',  color: '#B45309', name: "Marquis Who's Who" },
  pendo:          { mono: 'PD',  color: '#BE123C', name: 'Pendo.io' },
  workato:        { mono: 'WK',  color: '#0F766E', name: 'Workato' },
  wes:            { mono: 'WES', color: '#0369A1', name: 'World Education Services' },
  productschool:  { mono: 'PS',  color: '#7C3AED', name: 'Product School' },
  britishcouncil: { mono: 'BC',  color: '#4F46E5', name: 'British Council' },
  heyfurnish:     { mono: 'HF',  color: '#047857', name: 'HeyFurnish' },
  locus:          { mono: 'LO',  color: '#84CC16', name: 'Locus AI' },
  cygnus:         { mono: 'CY',  color: '#B45309', name: 'Cygnus Compliance' },
  digitalitech:   { mono: 'DI',  color: '#BE123C', name: 'Digital iTechnology' },
  openlogix:      { mono: 'OL',  color: '#0369A1', name: 'Openlogix' },
  worldsoft:      { mono: 'WT',  color: '#4F46E5', name: 'Worldsoft Technologies' },
  oakland:        { logo: '/logos/oakland.svg', wordmark: true, name: 'Oakland University' },
  rgpv:           { mono: 'RG',  color: '#047857', name: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya' },
};

const Brand = ({ id, size = 16, radius }) => {
  const b = BRANDS[id];
  if (!b) return null;
  if (b.logo) {
    // Wordmark logos (company text logos, wide aspect ratio) get a fixed
    // height + auto width instead of a forced square — squashing "Deloitte."
    // into a 16x16 box would render it as an unreadable sliver.
    return b.wordmark
      ? <img src={b.logo} alt="" title={b.name} loading="lazy" style={{ display: 'inline-block', height: size, width: 'auto', maxWidth: size * 4.5, objectFit: 'contain', flexShrink: 0 }}/>
      : <img src={b.logo} alt="" title={b.name} width={size} height={size} loading="lazy" style={{ display: 'inline-block', objectFit: 'contain', flexShrink: 0 }}/>;
  }
  if (b.component === 'LinkedIn') return <span title={b.name} style={{ display: 'inline-flex', color: C.subtle, flexShrink: 0 }}><LinkedIn/></span>;
  if (b.component === 'GitHub') return <span title={b.name} style={{ display: 'inline-flex', color: C.subtle, flexShrink: 0 }}><GitHub/></span>;
  /* Fallback monograms are deliberately mono-tone (not per-brand color) —
     a wall of differently-colored invented badges next to real, correctly
     colored logos read as noisy. Real logos carry the color; these recede. */
  return (
    <span title={b.name} style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      width: size, height: size, borderRadius: radius ?? Math.round(size * 0.28),
      background: C.text, color: '#fff', fontSize: Math.max(7, size * 0.34), fontWeight: 800, letterSpacing: '-0.02em',
    }}>
      {b.mono}
    </span>
  );
};

```

Replace it with:

```js
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Briefcase, GraduationCap, Award, ArrowRight, Download, MapPin, Star, Pin, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { LinkedIn, GitHub, Brand } from './components/Brand';

```

- [ ] **Step 3: Verify the build succeeds**

Run: `npm run build`
Expected: `✓ built in ...ms` with no errors.

- [ ] **Step 4: Manual browser verification**

Run: `npm run dev`, open the printed local URL, and confirm the homepage is visually unchanged: nav social icons, hero LinkedIn/GitHub buttons, Experience-timeline brand icons, Skills brand icons, Certifications brand icons, project tag brand icons, and the Testimonials LinkedIn icon all still render exactly as before.

Stop here and report back if anything doesn't match — don't proceed to commit until it does.

- [ ] **Step 5: Commit**

```bash
git add src/components/Brand.jsx src/App.jsx
git commit -m "Extract Brand/BRANDS/LinkedIn/GitHub into shared src/components/Brand.jsx"
```

---

### Task 2: AI Hypothesis section

**Files:**
- Modify: `src/data/caseStudies.js` (locus object, inside `problem`/`voc`)
- Modify: `src/pages/CaseStudy.jsx` (order/booleans + new section)

**Interfaces:**
- Consumes: `cs.aiHypothesis` (new data shape: `{ heading, intro, body: string[], callout, evidence }`), existing `SLabel`, `up()`, `C`, `accent`, `num`.
- Produces: nothing later tasks depend on — each section task is independent past Task 1.

- [ ] **Step 1: Add `aiHypothesis` data to the `locus` object in `src/data/caseStudies.js`**

Find this exact block:

```js
      callout: 'Across 30+ customer conversations and a structured 25-interview VoC study, the pattern held everywhere: people don\'t lack information, they lack a persistent, trustworthy record of how that information evolved.',
    },
    voc: {
```

Replace with:

```js
      callout: 'Across 30+ customer conversations and a structured 25-interview VoC study, the pattern held everywhere: people don\'t lack information, they lack a persistent, trustworthy record of how that information evolved.',
    },
    aiHypothesis: {
      heading: 'The bet: trust and continuity, not retrieval, is the bottleneck',
      intro: 'Enterprise Search asks "Where is the information?" Traditional RAG asks "What information is relevant?" Neither asks the question that actually matters once a team has used the same tools for years: is this still true, and can I verify it?',
      body: [
        'Locus AI\'s MVP 01 moves the question one step further: "What is relevant, and where did it come from?" MVP 02 goes further still: "What changed, what is current, why, and what evidence supports it?" That progression is the actual product bet, not a tagline: the hypothesis is that the dollar of value in enterprise AI sits in grounded, citable, decay-aware memory, not in another retrieval layer bolted onto existing search.',
        'It\'s why the product is built around a Memory → Citation → View Original trust flow rather than a confidence score, and why MVP 02 is Canonical Memory Objects (tracking freshness, supersession, and conflict) instead of a bigger retrieval index.',
      ],
      callout: 'Hypothesis: the hard problem in enterprise AI isn\'t finding information, it\'s knowing whether the information you found is still true. Solve for trust and continuity, and retrieval becomes the easy part.',
      evidence: 'Tested against 30+ customer conversations and a structured 25-interview VoC study, not assumed.',
    },
    voc: {
```

- [ ] **Step 2: Add `hasAiHypothesis` and update `order` in `src/pages/CaseStudy.jsx`**

Find this exact block:

```js
  const hasVoc = Boolean(cs.voc);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasVoc && 'voc', 'approach', 'built', hasRoadmap && 'roadmap', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

Replace with:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', 'built', hasRoadmap && 'roadmap', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

- [ ] **Step 3: Insert the AI Hypothesis section between Problem and Voice of Customer**

Find this exact block:

```jsx
          <div style={{ marginTop: '20px', padding: '18px 22px', borderRadius: '14px', background: `${accent}08`, borderLeft: `3px solid ${accent}` }}>
            <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.72, fontStyle: 'italic' }}>{cs.problem.callout}</p>
          </div>
        </motion.section>

        {/* Voice of Customer */}
        {hasVoc && (
```

Replace with:

```jsx
          <div style={{ marginTop: '20px', padding: '18px 22px', borderRadius: '14px', background: `${accent}08`, borderLeft: `3px solid ${accent}` }}>
            <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.72, fontStyle: 'italic' }}>{cs.problem.callout}</p>
          </div>
        </motion.section>

        {/* AI Hypothesis */}
        {hasAiHypothesis && (
          <motion.section {...up(0.055)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.aiHypothesis} label="AI Hypothesis"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '16px' }}>{cs.aiHypothesis.heading}</h2>
            <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.78, marginBottom: '16px' }}>{cs.aiHypothesis.intro}</p>
            {cs.aiHypothesis.body.map((p, i) => (
              <p key={i} style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.78, marginBottom: '16px' }}>{p}</p>
            ))}
            <div style={{ marginTop: '4px', padding: '18px 22px', borderRadius: '14px', background: `${accent}08`, borderLeft: `3px solid ${accent}` }}>
              <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.72, fontStyle: 'italic' }}>{cs.aiHypothesis.callout}</p>
            </div>
            <p style={{ fontSize: '0.8125rem', color: C.subtle, marginTop: '14px' }}>{cs.aiHypothesis.evidence}</p>
          </motion.section>
        )}

        {/* Voice of Customer */}
        {hasVoc && (
```

- [ ] **Step 4: Verify the build succeeds**

Run: `npm run build`
Expected: `✓ built in ...ms` with no errors.

- [ ] **Step 5: Manual browser verification**

Run: `npm run dev`, navigate to `/case/locus`. Confirm a new "02 · AI HYPOTHESIS" section appears between "The Problem" and "Voice of Customer", with the heading, two body paragraphs, an italic callout box with a purple left border, and a small evidence line below it. Confirm all later section numbers (Approach, What I Built, Roadmap, etc.) shifted up by one and are still sequential with no gaps.

Stop here and report back if anything doesn't match.

- [ ] **Step 6: Commit**

```bash
git add src/data/caseStudies.js src/pages/CaseStudy.jsx
git commit -m "Add AI Hypothesis section to Locus case study"
```

---

### Task 3: AI Architecture section

**Files:**
- Modify: `src/data/caseStudies.js` (locus object, inside `approach`/`built`)
- Modify: `src/pages/CaseStudy.jsx` (import, order/booleans, `ArchitectureDiagram` component, new section)

**Interfaces:**
- Consumes: `cs.architecture` (new data shape: `{ heading, intro, layers: [{ key, title, brands?: string[], desc }], mvp02Layer: { title, status, desc } }`), `Brand` (from Task 1's `src/components/Brand.jsx`).
- Produces: `ArchitectureDiagram` component, local to `CaseStudy.jsx`, used once by this section only.

- [ ] **Step 1: Add `architecture` data to the `locus` object in `src/data/caseStudies.js`**

Find this exact block:

```js
        {
          num: '04',
          title: 'Scoped MVP 02, Memory Intelligence, from pilot usage',
          body: '30+ post-launch customer conversations and pilot feedback surfaced a deeper need than retrieval: understanding how context changes over time. MVP 02 is in development around Canonical Memory Objects, freshness, supersession, conflict detection, and provenance, moving the product from "what\'s relevant" to "what\'s current, and why."',
        },
      ],
    },
    built: {
      heading: 'What\'s live in MVP 01',
```

Replace with:

```js
        {
          num: '04',
          title: 'Scoped MVP 02, Memory Intelligence, from pilot usage',
          body: '30+ post-launch customer conversations and pilot feedback surfaced a deeper need than retrieval: understanding how context changes over time. MVP 02 is in development around Canonical Memory Objects, freshness, supersession, conflict detection, and provenance, moving the product from "what\'s relevant" to "what\'s current, and why."',
        },
      ],
    },
    architecture: {
      heading: "How it's built: read-only ingestion, grounded memory, cited answers",
      intro: 'Four layers, in production today, plus a fifth now in development:',
      layers: [
        { key: 'sources', title: 'Sources', brands: ['slack', 'gmail', 'notion'], desc: 'Read-only OAuth listeners into Slack, Gmail & Notion. No exports, no manual logging, no new workflow for the team to adopt.' },
        { key: 'memory', title: 'Memory Engine', brands: ['claude', 'fastapi'], desc: 'RAG retrieval over organizational context, orchestrated via the Claude API, MCP, and FastAPI.' },
        { key: 'trust', title: 'Trust Layer', desc: 'Memory → Citation → View Original: every answer carries a path back to its original Slack, Gmail, or Notion source for verification.' },
        { key: 'surface', title: 'Product Surface', desc: 'Loci (the conversational assistant), Memory Explorer, and Team Pulse — kept deliberately separate from the memory engine underneath so the interface can change without touching how context is captured and grounded.' },
      ],
      mvp02Layer: { title: 'MVP 02 · Memory Intelligence', status: 'In development', desc: 'Canonical Memory Objects feed back into the Memory Engine to track freshness, supersession, conflict detection, and provenance as context changes over time.' },
    },
    built: {
      heading: 'What\'s live in MVP 01',
```

- [ ] **Step 2: Add the `Brand` import and `ArchitectureDiagram` component to `src/pages/CaseStudy.jsx`**

Find this exact block:

```jsx
import { useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
```

Replace with:

```jsx
import { useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
import { Brand } from '../components/Brand';
```

Find this exact block:

```jsx
const ROADMAP_STATUS = {
  done:    { label: 'Shipped',         color: '#0F766E' },
  live:    { label: 'Live',            color: '#047857' },
  active:  { label: 'In Development',  color: '#7C3AED' },
  planned: { label: 'Planned',         color: '#6B6775' },
};

export default function CaseStudy() {
```

Replace with:

```jsx
const ROADMAP_STATUS = {
  done:    { label: 'Shipped',         color: '#0F766E' },
  live:    { label: 'Live',            color: '#047857' },
  active:  { label: 'In Development',  color: '#7C3AED' },
  planned: { label: 'Planned',         color: '#6B6775' },
};

/* Layered-stack diagram for the AI Architecture section — distinct from the
   homepage's horizontal LocusFlowDiagram (a sequence), this is a stack of
   labeled layers connected top to bottom, appropriate for "architecture." */
function ArchitectureDiagram({ layers, mvp02Layer, accent }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {layers.map((l, i) => (
        <div key={l.key}>
          <div style={{ padding: '16px 18px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}`, borderLeft: `3px solid ${accent}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              {l.brands && (
                <div style={{ display: 'flex', gap: '6px' }}>
                  {l.brands.map(b => <Brand key={b} id={b} size={18} radius={5}/>)}
                </div>
              )}
              <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: C.text }}>{l.title}</p>
            </div>
            <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>{l.desc}</p>
          </div>
          {i < layers.length - 1 && <div style={{ width: '0px', height: '16px', margin: '0 auto', borderLeft: `2px solid ${C.border}` }}/>}
        </div>
      ))}
      {mvp02Layer && (
        <>
          <div style={{ width: '0px', height: '16px', margin: '0 auto', borderLeft: `2px dashed ${C.border}` }}/>
          <div style={{ padding: '16px 18px', borderRadius: '14px', background: `${accent}08`, border: `1px dashed ${accent}55` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', flexWrap: 'wrap', gap: '8px' }}>
              <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: accent }}>{mvp02Layer.title}</p>
              <span style={{ fontSize: '0.625rem', fontWeight: 700, color: accent, background: `${accent}14`, border: `1px solid ${accent}30`, borderRadius: '980px', padding: '2px 9px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{mvp02Layer.status}</span>
            </div>
            <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>{mvp02Layer.desc}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default function CaseStudy() {
```

- [ ] **Step 3: Add `hasArchitecture` and update `order`**

Find this exact block:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', 'built', hasRoadmap && 'roadmap', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

Replace with:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasArchitecture = Boolean(cs.architecture);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', hasArchitecture && 'architecture', 'built', hasRoadmap && 'roadmap', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

- [ ] **Step 4: Insert the AI Architecture section between Approach and What I Built**

Find this exact block:

```jsx
            ))}
          </div>
        </motion.section>

        {/* What I Built */}
        <motion.section {...up(0.1)} style={{ marginBottom: '48px' }}>
          <SLabel accent={accent} num={num.built} label="What I Built"/>
```

Replace with:

```jsx
            ))}
          </div>
        </motion.section>

        {/* AI Architecture */}
        {hasArchitecture && (
          <motion.section {...up(0.09)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.architecture} label="AI Architecture"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '12px' }}>{cs.architecture.heading}</h2>
            <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.78, marginBottom: '20px' }}>{cs.architecture.intro}</p>
            <ArchitectureDiagram layers={cs.architecture.layers} mvp02Layer={cs.architecture.mvp02Layer} accent={accent}/>
          </motion.section>
        )}

        {/* What I Built */}
        <motion.section {...up(0.1)} style={{ marginBottom: '48px' }}>
          <SLabel accent={accent} num={num.built} label="What I Built"/>
```

- [ ] **Step 5: Verify the build succeeds**

Run: `npm run build`
Expected: `✓ built in ...ms` with no errors.

- [ ] **Step 6: Manual browser verification**

Run: `npm run dev`, navigate to `/case/locus`. Confirm a new "AI ARCHITECTURE" section appears between "My Approach" and "What I Built": a vertical stack of 4 cards (Sources with Slack/Gmail/Notion icons, Memory Engine with Claude/FastAPI icons, Trust Layer, Product Surface) connected by vertical lines, followed by a dashed "MVP 02 · Memory Intelligence" card with an "In development" pill. Confirm section numbering is still sequential.

Stop here and report back if anything doesn't match.

- [ ] **Step 7: Commit**

```bash
git add src/data/caseStudies.js src/pages/CaseStudy.jsx
git commit -m "Add AI Architecture section with layered diagram to Locus case study"
```

---

### Task 4: Model Evaluation section

**Files:**
- Modify: `src/data/caseStudies.js` (locus object, inside `built`/`roadmap`)
- Modify: `src/pages/CaseStudy.jsx` (order/booleans + new section)

**Interfaces:**
- Consumes: `cs.modelEval` (new data shape: `{ heading, body: string[], contrasts: [{ before, after }] }`).
- Produces: nothing later tasks depend on.

- [ ] **Step 1: Add `modelEval` data to the `locus` object in `src/data/caseStudies.js`**

Find this exact block:

```js
        { label: 'Grounded retrieval & trust flow', desc: 'Every answer is supported by source evidence: Memory → Citation → View Original carries a user from a retrieved answer straight back to the original Slack, Gmail, or Notion source for verification.' },
      ],
    },
    roadmap: [
```

Replace with:

```js
        { label: 'Grounded retrieval & trust flow', desc: 'Every answer is supported by source evidence: Memory → Citation → View Original carries a user from a retrieved answer straight back to the original Slack, Gmail, or Notion source for verification.' },
      ],
    },
    modelEval: {
      heading: 'Evaluation by construction, not by benchmark',
      body: [
        'Locus AI\'s evaluation strategy is structural rather than score-based: every answer must resolve to a citation back to its original source. That makes correctness user-verifiable per answer, in real time, rather than inferred from an aggregate offline accuracy number that can look good on a benchmark and still be wrong on a specific question.',
        'MVP 02 extends the same principle one level deeper: instead of only checking whether a given retrieval was relevant, Canonical Memory Objects evaluate whether the memory itself is still current, flagging supersession and conflict as organizational context changes.',
      ],
      contrasts: [
        { before: 'Opaque accuracy score', after: 'Per-answer, user-verifiable grounding' },
        { before: 'One-time offline eval', after: 'Continuous conflict & provenance detection (MVP 02)' },
      ],
    },
    roadmap: [
```

- [ ] **Step 2: Add `hasModelEval` and update `order`**

Find this exact block:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasArchitecture = Boolean(cs.architecture);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', hasArchitecture && 'architecture', 'built', hasRoadmap && 'roadmap', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

Replace with:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasArchitecture = Boolean(cs.architecture);
  const hasModelEval = Boolean(cs.modelEval);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', hasArchitecture && 'architecture', 'built', hasModelEval && 'modelEval', hasRoadmap && 'roadmap', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

- [ ] **Step 3: Insert the Model Evaluation section between What I Built and Roadmap**

Find this exact block:

```jsx
          <div className="grid md:grid-cols-2 gap-3">
            {cs.built.items.map((item, i) => (
              <div key={i} style={{ padding: '18px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
                  <ChevronRight size={13} style={{ color: accent, flexShrink: 0, marginTop: '2px' }}/>
                  <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text }}>{item.label}</p>
                </div>
                <p style={{ fontSize: '0.875rem', color: C.muted, lineHeight: 1.65, paddingLeft: '21px' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Roadmap — scroll-triggered, staggered timeline */}
        {hasRoadmap && (
```

Replace with:

```jsx
          <div className="grid md:grid-cols-2 gap-3">
            {cs.built.items.map((item, i) => (
              <div key={i} style={{ padding: '18px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
                  <ChevronRight size={13} style={{ color: accent, flexShrink: 0, marginTop: '2px' }}/>
                  <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text }}>{item.label}</p>
                </div>
                <p style={{ fontSize: '0.875rem', color: C.muted, lineHeight: 1.65, paddingLeft: '21px' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Model Evaluation */}
        {hasModelEval && (
          <motion.section {...up(0.102)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.modelEval} label="Model Evaluation"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '16px' }}>{cs.modelEval.heading}</h2>
            {cs.modelEval.body.map((p, i) => (
              <p key={i} style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.78, marginBottom: '16px' }}>{p}</p>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              {cs.modelEval.contrasts.map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <span style={{ fontSize: '0.9375rem', color: C.subtle, textDecoration: 'line-through' }}>{c.before}</span>
                  <span style={{ fontSize: '0.75rem', color: C.subtle }}>→</span>
                  <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: accent }}>{c.after}</span>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Roadmap — scroll-triggered, staggered timeline */}
        {hasRoadmap && (
```

- [ ] **Step 4: Verify the build succeeds**

Run: `npm run build`
Expected: `✓ built in ...ms` with no errors.

- [ ] **Step 5: Manual browser verification**

Run: `npm run dev`, navigate to `/case/locus`. Confirm a new "MODEL EVALUATION" section appears between "What I Built" and "Roadmap", with two body paragraphs followed by two contrast rows (strikethrough "before" → bold accent-colored "after"), visually matching the existing Results-section row style.

Stop here and report back if anything doesn't match.

- [ ] **Step 6: Commit**

```bash
git add src/data/caseStudies.js src/pages/CaseStudy.jsx
git commit -m "Add Model Evaluation section to Locus case study"
```

---

### Task 5: Scalability section

**Files:**
- Modify: `src/data/caseStudies.js` (locus object, inside `roadmap`/`galleryIntro`)
- Modify: `src/pages/CaseStudy.jsx` (order/booleans + new section)

**Interfaces:**
- Consumes: `cs.scalability` (new data shape: `{ heading, stages: [{ label, title, desc }] }`).
- Produces: nothing later tasks depend on.

- [ ] **Step 1: Add `scalability` data to the `locus` object in `src/data/caseStudies.js`**

Find this exact block:

```js
      {
        stage: 'Vision', title: 'Enterprise memory infrastructure', period: 'Beyond', status: 'planned',
        desc: 'Expand from high-context Product, Engineering, and Ops teams to an organization-wide memory layer, distributed through product interfaces, APIs, and agent-access patterns like MCP, serving both people and AI agents.',
      },
    ],
    galleryIntro: 'A sample of the 40+ screens I designed end-to-end in Figma during the MVP 01 design phase, from first-touch marketing to the core product surface.',
```

Replace with:

```js
      {
        stage: 'Vision', title: 'Enterprise memory infrastructure', period: 'Beyond', status: 'planned',
        desc: 'Expand from high-context Product, Engineering, and Ops teams to an organization-wide memory layer, distributed through product interfaces, APIs, and agent-access patterns like MCP, serving both people and AI agents.',
      },
    ],
    scalability: {
      heading: 'Scaling connectors, not rebuilding the core',
      stages: [
        { label: 'Now', title: '20+ connectors on one pattern', desc: 'Every source (Slack, Gmail, Notion today) connects the same way: a read-only OAuth listener. Adding a source is additive, not a re-architecture.' },
        { label: 'Near-term', title: 'The real bottleneck is memory, not ingestion', desc: 'MVP 02 (Memory Intelligence) exists because the harder scaling problem isn\'t connecting more sources, it\'s tracking freshness, supersession, and conflict as the memory corpus grows.' },
        { label: 'Long-term', title: 'From team tool to memory infrastructure', desc: 'The roadmap\'s Vision stage: expand from high-context Product, Engineering, and Ops teams to an organization-wide memory layer, distributed through product interfaces, APIs, and agent-access patterns like MCP, serving both people and AI agents.' },
      ],
    },
    galleryIntro: 'A sample of the 40+ screens I designed end-to-end in Figma during the MVP 01 design phase, from first-touch marketing to the core product surface.',
```

- [ ] **Step 2: Add `hasScalability` and update `order`**

Find this exact block:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasArchitecture = Boolean(cs.architecture);
  const hasModelEval = Boolean(cs.modelEval);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', hasArchitecture && 'architecture', 'built', hasModelEval && 'modelEval', hasRoadmap && 'roadmap', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

Replace with:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasArchitecture = Boolean(cs.architecture);
  const hasModelEval = Boolean(cs.modelEval);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasScalability = Boolean(cs.scalability);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', hasArchitecture && 'architecture', 'built', hasModelEval && 'modelEval', hasRoadmap && 'roadmap', hasScalability && 'scalability', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

- [ ] **Step 3: Insert the Scalability section between Roadmap and Product Design gallery**

Find this exact block:

```jsx
              </div>
            </div>
          </motion.section>
        )}

        {/* Product Design Gallery */}
        {hasGallery && (
```

Replace with:

```jsx
              </div>
            </div>
          </motion.section>
        )}

        {/* Scalability */}
        {hasScalability && (
          <motion.section {...up(0.107)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.scalability} label="Scalability"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '20px' }}>{cs.scalability.heading}</h2>
            <div className="grid md:grid-cols-3 gap-3">
              {cs.scalability.stages.map((s, i) => (
                <div key={i} style={{ padding: '18px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>{s.label}</p>
                  <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text, marginBottom: '6px' }}>{s.title}</p>
                  <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.65 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Product Design Gallery */}
        {hasGallery && (
```

- [ ] **Step 4: Verify the build succeeds**

Run: `npm run build`
Expected: `✓ built in ...ms` with no errors.

- [ ] **Step 5: Manual browser verification**

Run: `npm run dev`, navigate to `/case/locus`. Confirm a new "SCALABILITY" section appears between "Roadmap" and "Product Design", showing 3 cards side by side on desktop (Now / Near-term / Long-term), stacking vertically on mobile.

Stop here and report back if anything doesn't match.

- [ ] **Step 6: Commit**

```bash
git add src/data/caseStudies.js src/pages/CaseStudy.jsx
git commit -m "Add Scalability section to Locus case study"
```

---

### Task 6: GTM Strategy section

**Files:**
- Modify: `src/data/caseStudies.js` (locus object, inside `gallery`/`results`)
- Modify: `src/pages/CaseStudy.jsx` (order/booleans + new section)

**Interfaces:**
- Consumes: `cs.gtm` (new data shape: `{ heading, now: { label, title, items: string[] }, next: { label, title, items: string[] } }`).
- Produces: nothing later tasks depend on — this is the last task.

- [ ] **Step 1: Add `gtm` data to the `locus` object in `src/data/caseStudies.js`**

Find this exact block:

```js
      { src: '/locus/locus-pulse.png', alt: 'Locus AI weekly Pulse digest', title: 'Team Pulse', caption: 'The digest surfacing organizational context and activity that shipped live in MVP 01.' },
    ],
    results: {
      heading: 'Where the product stands',
```

Replace with:

```js
      { src: '/locus/locus-pulse.png', alt: 'Locus AI weekly Pulse digest', title: 'Team Pulse', caption: 'The digest surfacing organizational context and activity that shipped live in MVP 01.' },
    ],
    gtm: {
      heading: 'Adoption as the product decision',
      now: {
        label: 'Now',
        title: 'Pilot-led, friction-first adoption',
        items: [
          'The zero-workflow-change, read-only integration model is the GTM strategy, not just an engineering choice: teams adopt Locus without changing how they already work, which is what makes day-one value possible.',
          'Current motion: 40+ users in controlled adoption, B2B pilots in progress.',
          'Implied ICP from who was actually in the room during validation: high-context Product, Engineering, and Ops teams at companies including Snowflake, Figma, Plaid, Cisco, and Ford.',
        ],
      },
      next: {
        label: 'Next',
        title: 'Platform distribution',
        items: [
          'Same Vision-stage plan as the roadmap: expand beyond direct pilots via product interfaces, APIs, and agent-access patterns like MCP, so Locus can serve both people and AI agents, not just a dashboard.',
        ],
      },
    },
    results: {
      heading: 'Where the product stands',
```

- [ ] **Step 2: Add `hasGtm` and update `order`**

Find this exact block:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasArchitecture = Boolean(cs.architecture);
  const hasModelEval = Boolean(cs.modelEval);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasScalability = Boolean(cs.scalability);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', hasArchitecture && 'architecture', 'built', hasModelEval && 'modelEval', hasRoadmap && 'roadmap', hasScalability && 'scalability', hasGallery && 'gallery', 'results', 'learnings'].filter(Boolean);
```

Replace with:

```js
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasArchitecture = Boolean(cs.architecture);
  const hasModelEval = Boolean(cs.modelEval);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasScalability = Boolean(cs.scalability);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const hasGtm = Boolean(cs.gtm);
  const order = ['problem', hasAiHypothesis && 'aiHypothesis', hasVoc && 'voc', 'approach', hasArchitecture && 'architecture', 'built', hasModelEval && 'modelEval', hasRoadmap && 'roadmap', hasScalability && 'scalability', hasGallery && 'gallery', hasGtm && 'gtm', 'results', 'learnings'].filter(Boolean);
```

- [ ] **Step 3: Insert the GTM Strategy section between Product Design gallery and Results**

Find this exact block:

```jsx
          </motion.section>
        )}

        {/* Results */}
        <motion.section {...up(0.12)} style={{ marginBottom: '48px' }}>
          <SLabel accent={accent} num={num.results} label="Results"/>
```

Replace with:

```jsx
          </motion.section>
        )}

        {/* GTM Strategy */}
        {hasGtm && (
          <motion.section {...up(0.115)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.gtm} label="GTM Strategy"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '20px' }}>{cs.gtm.heading}</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {[cs.gtm.now, cs.gtm.next].map((col, ci) => (
                <div key={ci} style={{ padding: '20px 22px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>{col.label}</p>
                  <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text, marginBottom: '10px' }}>{col.title}</p>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {col.items.map((it, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>
                        <span style={{ color: accent, fontWeight: 700, flexShrink: 0, marginTop: '1px' }}>→</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Results */}
        <motion.section {...up(0.12)} style={{ marginBottom: '48px' }}>
          <SLabel accent={accent} num={num.results} label="Results"/>
```

- [ ] **Step 4: Verify the build succeeds**

Run: `npm run build`
Expected: `✓ built in ...ms` with no errors.

- [ ] **Step 5: Manual browser verification**

Run: `npm run dev`, navigate to `/case/locus`. Confirm a new "GTM STRATEGY" section appears between "Product Design" and "Results": two side-by-side cards on desktop ("Now" / "Next"), each with arrow-bulleted items, stacking vertically on mobile. Scroll the whole page top to bottom one more time and confirm all 13 sections (Problem, AI Hypothesis, Voice of Customer, My Approach, AI Architecture, What I Built, Model Evaluation, Roadmap, Scalability, Product Design, GTM Strategy, Results, What I Learned) are present, numbered 01–13 with no gaps or duplicates, and the page still loads correctly when navigating directly to `/case/locus#roadmap` (the roadmap anchor-scroll behavior from `src/pages/CaseStudy.jsx`'s `useEffect` should be unaffected by this work).

Stop here and report back if anything doesn't match.

- [ ] **Step 6: Commit and push**

```bash
git add src/data/caseStudies.js src/pages/CaseStudy.jsx
git commit -m "Add GTM Strategy section to Locus case study"
git push
```

Expected: push succeeds, `git status` shows branch up to date with `origin/main`. Vercel auto-deploys from `main`.

---

## Self-Review Notes

- **Spec coverage:** AI Hypothesis (spec §1) → Task 2. AI Architecture + diagram (spec §2) → Task 1 (Brand extraction prerequisite) + Task 3. Model Evaluation (spec §3) → Task 4. Scalability (spec §4) → Task 5. GTM Strategy (spec §5) → Task 6. Section order (spec "Placement & page order") → verified cumulatively correct across Tasks 2–6's `order` array edits, final order matches `problem → aiHypothesis → voc → approach → architecture → built → modelEval → roadmap → scalability → gallery → gtm → results → learnings` exactly. Non-goals (homepage untouched, other 4 case studies untouched, no new facts) → no task modifies `App.jsx`'s `#locus` section or any non-`locus` entry in `caseStudies.js`; every new sentence traces to the spec's source-material table.
- **Type/naming consistency:** `hasAiHypothesis`/`hasArchitecture`/`hasModelEval`/`hasScalability`/`hasGtm` are each declared once (in the task that introduces them) and referenced identically in that same task's `order` array and JSX guard — verified no mismatched casing (e.g. not `hasAIHypothesis` vs `hasAiHypothesis`) across all six `order`-array edits. `cs.aiHypothesis`/`cs.architecture`/`cs.modelEval`/`cs.scalability`/`cs.gtm` property names match exactly between their `caseStudies.js` data keys and their `CaseStudy.jsx` JSX references. `ArchitectureDiagram`'s props (`layers`, `mvp02Layer`, `accent`) match exactly between its definition (Task 3 Step 2) and its one call site (Task 3 Step 4). `Brand` import path (`../components/Brand`) matches the file created in Task 1 (`src/components/Brand.jsx`, relative to `src/pages/CaseStudy.jsx`).
- **No placeholders:** every task contains complete, pasteable code and finished copy — no TBD/TODO, no "similar to Task N," no facts left unwritten. Manual verification steps list concrete, checkable observations.
