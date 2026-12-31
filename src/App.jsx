import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Briefcase, GraduationCap, Award, ArrowRight, Download, MapPin, Star, Quote, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { LinkedIn, GitHub, Brand } from './components/Brand';

/* Explicit prev/next controls for horizontal decks — horizontal scroll is
   easy to miss (no vertical-scroll muscle memory, no swipe on desktop), so
   don't rely on people discovering it. Arrows disable at each end. */
const DeckArrows = ({ deckRef, count }) => {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = deckRef.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4);
    };
    // Re-measure after layout settles (content just changed size/count) and on scroll/resize
    const raf = requestAnimationFrame(update);
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [deckRef, count]);

  const scrollBy = dir => deckRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  const btn = (dir, disabled) => (
    <button aria-label={dir < 0 ? 'Scroll left' : 'Scroll right'} onClick={() => scrollBy(dir)} disabled={disabled}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '30px', height: '30px', borderRadius: '50%',
        border: `1px solid ${C.border}`, background: C.bg, color: disabled ? C.border : C.muted,
        cursor: disabled ? 'default' : 'pointer', transition: 'color 0.15s, border-color 0.15s',
      }}
      onMouseEnter={e => { if (!disabled) { e.currentTarget.style.color = C.purple; e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)'; } }}
      onMouseLeave={e => { e.currentTarget.style.color = disabled ? C.border : C.muted; e.currentTarget.style.borderColor = C.border; }}>
      {dir < 0 ? <ChevronLeft size={16}/> : <ChevronRight size={16}/>}
    </button>
  );

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
      <span style={{ fontSize: '0.6875rem', color: C.subtle }}>{count} {count === 1 ? 'entry' : 'entries'} · scroll or use arrows</span>
      <div style={{ display: 'flex', gap: '6px' }}>
        {btn(-1, atStart)}
        {btn(1, atEnd)}
      </div>
    </div>
  );
};

/* ── Color tokens (light theme) ──
   Same violet→indigo identity as before, recalibrated to AA-contrast
   depths for a white page. Lime is reserved for the Locus spotlight only. */
const C = {
  bg:         '#FFFFFF',
  surface:    '#F7F6FB',
  surfaceAlt: '#F0EDFA',
  border:     'rgba(20,18,38,0.10)',
  bHover:     'rgba(20,18,38,0.22)',
  text:       '#14121F',
  muted:      '#45414F',
  subtle:     '#6B6775',
  blue:       '#4F46E5',
  indigo:     '#4F46E5',
  emerald:    '#047857',
  gold:       '#B45309',
  purple:     '#7C3AED',
  green:      '#16A34A',
  lime:       '#84CC16',
};

/* Translucent dark-on-light fills for "ghost" elements that used to be white-on-black */
const GHOST_BG = 'rgba(20,18,38,0.045)';
const GHOST_BG_HOVER = 'rgba(20,18,38,0.08)';

const GRAD = 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)';
const G = { background: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' };
const GE = { background: 'linear-gradient(135deg, #047857 0%, #4F46E5 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' };

/* ── Project data ── */
const projects = [
  {
    id: 'heyfurnish',
    slug: null, index: '01', tag: 'AI · Home & Lifestyle',
    title: 'HeyFurnish',
    company: 'Product & Program Lead', period: 'May 2026 – Present',
    heroValue: '90s', heroLabel: 'to full design package',
    hook: 'Most furniture-buying happens room-by-room, leaving homes visually unbalanced and budgets misallocated. I designed and shipped HeyFurnish to fix this: an AI platform that simultaneously optimizes budget across furniture, lighting, décor, and storage, generating three tiered design packages in 90 seconds.',
    scope: 'Product & Program Lead · Product ownership from zero: strategy, AI architecture, and affiliate monetization · Cross-room budget allocation engine.',
    aiNote: 'Cross-room constraint-satisfaction engine that simultaneously allocates budget across all room elements rather than styling pieces in isolation.',
    metrics: [
      { value: '90s',   label: 'To first design package' },
      { value: '3',     label: 'Tiered design packages' },
    ],
    tags: ['AI Design', 'React Native', 'Affiliate Commerce', '0-to-1'],
    url: 'https://heyfurnish.com',
    featured: true,
    badges: [{ label: '● Website Live', color: '#047857' }],
    filters: ['0→1', 'AI-heavy', 'Consumer'],
  },
  {
    id: 'jj-ai-invoice',
    slug: 'jj-ai-invoice', index: '02', tag: 'MedTech · Enterprise AI',
    title: 'AI Invoice Pipeline & Cloud Migration',
    company: 'Johnson & Johnson', period: 'Oct 2025 – Present',
    heroValue: '$2.4M', heroLabel: 'annual savings',
    hook: "J&J's invoice processing ran on decade-old SAP infrastructure: siloed across four global regions, manual at scale, and accumulating compliance risk. I led a global SAP S/4HANA → AWS modernization and shipped an enterprise AI platform built on LLMs, RAG, and NLP, cutting invoice extraction errors from 12% to under 2% and saving $2.4M+ a year.",
    scope: '$75M+ enterprise AI & digital transformation portfolio · North America, South America, EMEA & Asia Pacific · Engineering, Finance, Legal & Compliance cross-functional · MedTech regulatory context.',
    aiNote: 'LLM hallucination guardrails keep all outputs audit-safe; PII controls meet MedTech regulatory standards before any data persists.',
    metrics: [
      { value: '$2.4M', label: 'Annual savings' },
      { value: '400+',  label: 'Analyst hrs freed/mo' },
    ],
    tags: ['LLM', 'RAG', 'NLP', 'AWS', 'Microservices', 'PII Compliance'],
    filters: ['Enterprise AI', 'AI-heavy'],
  },
  {
    id: 'deloitte-compliance',
    slug: 'deloitte-compliance', index: '03', tag: 'GovTech · Compliance SaaS',
    title: 'State Education Compliance Platform',
    company: 'Deloitte Consulting', period: 'Apr – Oct 2025',
    heroValue: '50+', heroLabel: 'defects caught pre-launch',
    hook: 'The platform had no formal UAT process, so defects surfaced late, sprint planning was reactive, and engineering triage averaged 4 days per issue. I designed the UAT lifecycle from scratch across 6 modules, applied AI text clustering to 1,200+ backlog items to eliminate low-signal work, and rebuilt the QA-to-engineering handoff with zero added headcount.',
    scope: '15+ state education agencies · 6 product modules · AI text clustering (unsupervised NLP) on 1,200+ backlog items · Multi-agency regulated environment.',
    aiNote: 'Unsupervised NLP text clustering applied to 1,200+ backlog items surfaced high-signal work before sprint planning without tooling investment.',
    metrics: [
      { value: '50+',  label: 'Defects caught pre-launch' },
      { value: '1.6d', label: 'MTTR (was 4 days)' },
      { value: '34%',  label: 'Sprint waste eliminated' },
    ],
    tags: ['UAT', 'Agile', 'AI Clustering', 'Multi-agency'],
    filters: ['Enterprise AI', 'AI-heavy'],
  },
  {
    id: 'cygnus-aml',
    slug: 'cygnus-aml', index: '04', tag: 'FinTech · Regulatory Reporting',
    title: 'AML & ISO 20022 Compliance Engine',
    company: 'Cygnus Compliance', period: 'Jan – Mar 2025',
    heroValue: '97%', heroLabel: 'filing success',
    hook: 'No existing product, a hard regulatory deadline, and a global bank needing ISO 20022 + AML compliance from zero. I led the full lifecycle: discovery, three rounds of usability testing with 20+ compliance officers, a prioritized roadmap, and shipping to production, taking filing success from ~85% to ~97% in 8 weeks from kickoff.',
    scope: '0→1 in 8 weeks · PCI-DSS + AML/KYC compliance · 20+ compliance officer stakeholders · B2B regulated financial services.',
    metrics: [
      { value: '97%',   label: 'Filing success (was ~85%)' },
      { value: '60%',   label: 'Fewer escalations post-launch' },
    ],
    tags: ['ISO 20022', 'PCI-DSS', 'AML/KYC', 'Python ML'],
    filters: ['Enterprise AI', '0→1'],
  },
  {
    id: 'digital-i-mobile',
    slug: 'digital-i-mobile', index: '05', tag: 'D2C · Consumer Mobile',
    title: 'Mobile App: 0 to 75K Users',
    company: 'Digital iTechnology', period: 'Mar – Dec 2024',
    heroValue: '75K', heroLabel: 'installs from zero',
    hook: 'The app launched with a broken onboarding funnel that killed conversions before users reached core value, and no experimentation framework in place. I owned the full product lifecycle: designed and ran 5 sequential A/B tests to fix the funnel, built a behavioral cohort framework to identify and re-engage high-churn segments, and led the GTM plan that hit 40% DAU/MAU within Q1.',
    scope: 'Full lifecycle ownership · D2C consumer mobile · Amplitude + Mixpanel for behavioral cohort analysis and experiment measurement.',
    metrics: [
      { value: '75K', label: 'Installs from zero' },
      { value: '61%', label: 'Retention (↑ from 46%)' },
      { value: '33 pts', label: 'Onboarding lift from A/B tests' },
    ],
    tags: ['A/B Testing', 'Cohort Analysis', 'GTM', 'Retention'],
    filters: ['Consumer'],
  },
  {
    id: 'locus',
    slug: 'locus', index: '06', tag: 'AI · Organizational Memory',
    title: 'Locus AI',
    company: 'Co-founder', period: '2026',
    heroValue: '40+', heroLabel: 'users have joined',
    hook: "Enterprise AI doesn't just have a retrieval problem, it has a memory and context-continuity problem. Locus AI is a persistent, permission-aware organizational memory layer for both people and AI agents. I co-founded Locus AI and lead product vision, customer research, requirements, scope, and go-to-market for a distributed team of 15+ across engineering, data science, and design; I also designed screens and built some front-end and back-end modules myself. MVP 01 is in pilot across ten workplace connectors (Slack, Gmail, Microsoft Teams, Discord, Notion, Confluence, Jira, ClickUp, Monday, and GitHub), with grounded retrieval and source citations, and 40+ users have joined. MVP 02, Memory Intelligence, is in development to track how organizational context evolves: freshness, supersession, conflict detection, and provenance.",
    scope: 'Co-founder · distributed team of 15+ across engineering, data science, and design · 40+ users have joined the pilot · ten connectors in pilot · locusaiapp.com.',
    aiNote: 'Grounded retrieval with source citations, every answer traced through a Memory → Citation → View Original trust flow back to its source. MVP 02 adds Canonical Memory Objects to track how that memory changes over time.',
    metrics: [
      { value: '15+', label: 'Team members led' },
      { value: '40+', label: 'Users have joined' },
      { value: '10',  label: 'Connectors in pilot' },
    ],
    tags: ['Claude API', 'MCP', 'FastAPI', 'Slack API', 'Gmail API', 'Notion API', 'RAG'],
    url: 'https://locusaiapp.com',
    filters: ['0→1', 'AI-heavy', 'Consumer'],
    badges: [{ label: '● MVP 01 · In Pilot', color: '#047857' }],
    designPreview: {
      hero: '/locus/locus-landing-hero.png',
      heroAlt: 'Locus AI landing page: hero and product dashboard',
      thumbs: [
        { src: '/locus/locus-dashboard.png', alt: 'Dashboard screen' },
        { src: '/locus/locus-decision-log.png', alt: 'Memory Explorer screen' },
        { src: '/locus/locus-pulse.png', alt: 'Team Pulse screen' },
        { src: '/locus/locus-search-results.png', alt: 'Search results screen' },
      ],
    },
  },
  {
    id: 'ai-job-copilot',
    slug: null, index: '06', tag: 'AI · Productivity',
    title: 'AI Job Co-pilot',
    company: 'Side Project', period: '2025',
    heroValue: '80%+', heroLabel: 'time saved per application',
    hook: 'Tailoring a strong job application takes 45–90 minutes of repetitive, high-effort work that degrades in quality across multiple submissions. I built an end-to-end tool in one evening: ATS keyword gap analysis, resume bullet tailoring, and cover letter generation. Dogfooded on real applications to Merative, Headspace, and Intuit.',
    scope: 'Solo build · Shipped and validated on real applications in one evening.',
    metrics: [
      { value: '80%+', label: 'Time saved per application' },
      { value: '3',    label: 'Workflow steps automated' },
      { value: '1 eve', label: 'Build-to-validation cycle' },
    ],
    tags: ['LLMs', 'Python', 'NLP', 'ATS Optimization', 'GenAI'],
    filters: ['0→1', 'AI-heavy', 'Consumer'],
  },
];

/* ── Work section structure ── */
const FEATURED_WORK = [
  {
    projectId: 'locus', name: 'Locus AI', industry: 'AI · Organizational Memory', flagship: true,
    problem: "Enterprise AI doesn't just have a retrieval problem, it has a memory and context-continuity problem.",
    decision: 'I co-founded Locus AI and lead product vision, customer research, scope, and go-to-market for a team of 15+.',
    result: '40+ users have joined the pilot across ten workplace connectors.',
    url: 'https://locusaiapp.com',
    press: { outlet: 'Product Insider Podcast', url: 'https://youtu.be/5cH0DbuJQbs', note: 'after Locus AI placed in the Top 3 products of AI PM Bootcamp Cohort 9', thumb: 'https://img.youtube.com/vi/5cH0DbuJQbs/hqdefault.jpg' },
  },
  {
    projectId: 'jj-ai-invoice', name: 'AI Invoice Pipeline & Cloud Migration', industry: 'MedTech · Enterprise AI',
    problem: "J&J's invoice processing ran on decade-old SAP infrastructure: siloed across four global regions, manual at scale, and accumulating compliance risk.",
    decision: 'I led a global SAP S/4HANA → AWS modernization and shipped an enterprise AI platform built on LLMs, RAG, and NLP.',
    result: '$2.4M+ saved a year, invoice extraction errors down from 12% to under 2%.',
  },
  {
    projectId: 'cygnus-aml', name: 'AML & ISO 20022 Compliance Engine', industry: 'FinTech · Regulatory Reporting',
    problem: 'No existing product, a hard regulatory deadline, and a global bank needing ISO 20022 + AML compliance from zero.',
    decision: 'I led the full lifecycle in 8 weeks: discovery, three rounds of usability testing with compliance officers, a prioritized roadmap, and shipping to production.',
    result: 'Filing success up from ~85% to ~97%.',
  },
];

const MORE_WORK = [
  {
    projectId: 'deloitte-compliance', name: 'State Education Compliance Platform', industry: 'GovTech · Compliance SaaS',
    sentence: 'Built the UAT process from scratch for a 15+ agency state compliance platform with an 8-week launch deadline.',
    result: '50+ critical defects caught before launch; MTTR cut from 4 days to 1.6.',
  },
  {
    projectId: 'digital-i-mobile', name: 'Mobile App: 0 to 75K Users', industry: 'D2C · Consumer Mobile',
    sentence: 'Diagnosed a broken onboarding funnel and ran five sequential A/B tests to fix it.',
    result: 'Onboarding completion up 33 points (41% → 74%); installs to 75K.',
  },
  {
    projectId: 'heyfurnish', name: 'HeyFurnish', industry: 'AI · Home & Lifestyle',
    sentence: 'Designed and shipped an AI platform that optimizes budget across furniture, lighting, décor, and storage into three tiered design packages.',
    result: '90 seconds to a full design package, live at heyfurnish.com.',
  },
  {
    projectId: 'ai-job-copilot', name: 'AI Job Co-pilot', industry: 'AI · Productivity',
    sentence: 'Built an end-to-end tool for ATS keyword analysis, resume tailoring, and cover letter generation in one evening.',
    result: '80%+ time saved per application.',
  },
];

const HOW_I_WORK = [
  { title: 'Decide what the AI should not do', proof: 'J&J: any extracted field below a confidence threshold is flagged for a human, never auto-populated.' },
  { title: 'Cut scope before cutting quality', proof: 'The bank platform: KYC onboarding and audit trail were explicitly out-of-scoped for v2, in writing, before engineering started.' },
  { title: 'Roll out in phases', proof: 'J&J: the AWS migration started with the smallest region as a canary before the full four-region cutover.' },
];

/* ── Experience & education ── */
const timeline = [
  { type: 'work', period: '2026 – Present', role: 'Co-founder',
    org: 'Locus AI', location: 'Remote', domain: 'AI · Organizational Memory', accent: '#84CC16', brand: 'locus',
    keyResult: { value: '15+', label: 'Team members led across 5 disciplines' },
    bullets: [
      'Lead product vision, customer research, requirements, scope, and go-to-market for a distributed team of 15+ across backend engineering, frontend engineering, data science, and design, building a persistent, permission-aware organizational memory layer for people and AI agents',
      'Shipped MVP 01 in pilot across ten workplace connectors (Slack, Gmail, Microsoft Teams, Discord, Notion, Confluence, Jira, ClickUp, Monday, and GitHub) with grounded retrieval and source citations; 40+ users have joined',
      'Personally designed screens and built front-end and back-end modules alongside the team; MVP 02 (Memory Intelligence) in development',
    ]},
  { type: 'work', period: 'May 2026 – Present', role: 'Product & Program Lead',
    org: 'HeyFurnish', location: 'Remote', domain: 'AI · Home & Lifestyle', accent: '#0F766E', brand: 'heyfurnish',
    keyResult: { value: 'Live', label: 'Web launched' },
    bullets: [
      'Defined ICP (homeowners undertaking full-room renovations, $800–$2K budgets) through 15+ discovery interviews before writing a line of code',
      'Architected the cross-room budget allocation engine and chose an affiliate-first monetization model targeting sub-30-day payback',
    ]},
  { type: 'work', period: 'Oct 2025 – Present', role: 'Product & Program Manager II',
    org: 'Johnson & Johnson', location: 'New Jersey, United States', domain: 'MedTech · Enterprise AI', accent: '#7C3AED', brand: 'jnj',
    keyResult: { value: '$75M+', label: 'Product portfolio managed' },
    bullets: [
      'Lead product strategy, roadmap, and execution across a $75M+ enterprise AI and digital transformation portfolio spanning North America, South America, EMEA, and Asia Pacific',
      'Led a global SAP S/4HANA → AWS modernization delivering $2.4M+ annual savings, modernizing enterprise payment platforms across four regions',
      'Own the AI invoice platform, built on LLMs, RAG, and NLP, reclaiming 400+ analyst hours/month while cutting invoice extraction errors from 12% to <2% through enterprise AI guardrails',
      'Defined product vision, strategy, and OKRs for a supplier-onboarding workstream, improving onboarding efficiency by ~25% through customer discovery and data-driven prioritization',
    ]},
  { type: 'work', period: 'Apr – Oct 2025', role: 'Product & Program Manager (Contract)',
    org: 'Deloitte Consulting', location: 'Jersey City, NJ', domain: 'GovTech · Compliance SaaS', accent: '#047857', brand: 'deloitte',
    keyResult: { value: '50+', label: 'Critical defects caught pre-launch' },
    bullets: [
      'Coordinated QA, Engineering, and State Compliance Officers across 15+ agencies and 6 modules, designing UAT processes, severity taxonomy, and triage SLAs from zero',
      'Applied AI text clustering to 1,200+ backlog items in a single session, separating high-signal from noise before sprint planning without tooling spend',
      'Rebuilt the QA-to-Engineering handoff: defined runbooks and escalation paths that cut decision latency without adding headcount',
    ]},
  { type: 'work', period: 'Jan – Mar 2025', role: 'Product & Program Manager',
    org: 'Cygnus Compliance', location: 'New York, NY', domain: 'FinTech · Regulatory Reporting', accent: '#B45309', brand: 'cygnus',
    keyResult: { value: '$50M+', label: 'Transaction volume on day one' },
    bullets: [
      'Led discovery and roadmap for a greenfield AML product; 3 rounds of usability testing with 20+ compliance officers shaped every prioritization decision from day one',
      'Translated PCI-DSS, AML/KYC, and ISO 20022 requirements into a phased delivery plan that reached production in 8 weeks from kickoff',
      'Used post-launch VoC data to identify the top escalation drivers and eliminate them within 2 sprint cycles, cutting ticket volume by 60%',
    ]},
  { type: 'work', period: 'Mar – Dec 2024', role: 'Product & Program Manager (Contract)',
    org: 'Digital iTechnology', location: 'Austin, TX', domain: 'D2C · Consumer Mobile', accent: '#BE123C', brand: 'digitalitech',
    keyResult: { value: '75K', label: 'Installs from zero in 9 months' },
    bullets: [
      'Designed and ran 5 sequential A/B tests targeting onboarding funnel failure points identified via Amplitude cohort analysis, systematically eliminating each drop-off',
      'Built a behavioral segmentation framework (activation, high-churn, re-engagement cohorts) enabling targeted in-app and push campaigns at scale via Mixpanel',
      'Led GTM strategy and channel mix decisions, defining launch sequencing and KPIs that drove 40% DAU/MAU in Q1 post-launch',
    ]},
  { type: 'work', period: 'Jun – Sep 2023', role: 'Product & Program Management Intern',
    org: 'Openlogix (K2 Partnering Solutions)', location: 'Bloomfield Hills, MI', domain: 'FinTech · WealthTech', accent: '#0369A1', brand: 'openlogix',
    keyResult: { value: '$2.5M', label: 'AUM secured at pilot launch' },
    bullets: [
      'Applied ICE scoring across 50K+ SQL records to rationalize roadmap prioritization and reduce decision delays by 35%',
      'Delivered a compliance-ready investment platform MVP, coordinating Engineering, Compliance, and client stakeholders in parallel to hit a hard go-live date',
    ]},
  { type: 'edu', period: 'Jan 2022 – Dec 2023', role: 'M.S. Information Technology Management',
    org: 'Oakland University', location: 'Michigan, USA', domain: 'Graduate Studies', brand: 'oakland', bullets: [] },
  { type: 'work', period: 'Jan 2018 – Nov 2021', role: 'Product & Program Manager',
    org: 'Worldsoft Technologies', location: 'Bhopal, India', domain: 'FinTech · Retail Banking', accent: '#4F46E5', brand: 'worldsoft',
    keyResult: { value: '31%', label: 'Account activation lift across 30K+ users' },
    bullets: [
      'Designed API integration strategy with banking partners, defining data contracts and error handling that drove account activation at scale across 30K+ users',
      'Built SQL dashboards tracking 12+ compliance KPIs, giving operations real-time regulatory health visibility and cutting support tickets by 45%',
    ]},
  { type: 'edu', period: 'Aug 2013 – May 2017', role: 'B.E. Computer Science',
    org: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya', location: 'Bhopal, India', domain: 'Undergraduate Studies', brand: 'rgpv', bullets: [] },
];

const CORE_STRENGTHS = [
  'LLMs & RAG systems',
  'Product experimentation',
  'Analytics & data-driven roadmapping',
  '0→1 product development',
];

/* Only actual branded tools get a logo — generic methodology/skill labels (A/B Testing, RAG, OKRs...) stay plain text */
const SKILL_BRAND = {
  Python: 'python', 'Power BI': 'powerbi', Tableau: 'tableau', Amplitude: 'amplitude', Mixpanel: 'mixpanel',
  AWS: 'aws', 'Azure DevOps': 'azuredevops', SAP: 'sap', Jira: 'jira', Figma: 'figma', Productboard: 'productboard', Miro: 'miro', Notion: 'notion',
};

const skills = [
  { group: 'Product',   items: ['Product Strategy', '0→1 Product Development', 'Roadmapping', 'Product Discovery', 'Customer Research', 'Prioritization', 'A/B Testing', 'GTM Strategy'] },
  { group: 'Program',   items: ['Cross-functional Program Delivery', 'Portfolio Governance', 'Risk & Dependency Management', 'Stakeholder Management', 'UAT & Release Management', 'Agile/Scrum', 'Resource & Capacity Planning'] },
  { group: 'AI & Data', items: ['LLMs', 'RAG', 'NLP', 'AI Evals', 'Hallucination Guardrails', 'Python', 'SQL', 'Power BI'] },
];

const CERTIFICATIONS = [
  { name: 'AI For Everyone', issuer: 'DeepLearning.AI', brand: 'deeplearningai', date: 'May 2026' },
  { name: 'Certified Scrum Master (CSM)', issuer: 'Scrum Alliance', brand: 'scrumalliance', date: 'Mar 2025', expires: 'Mar 2027' },
  { name: 'Certified Scrum Product Owner (CSPO)', issuer: 'Scrum Alliance', brand: 'scrumalliance', date: 'Mar 2025', expires: 'Mar 2027' },
  { name: 'Technical Product Management', issuer: 'Project Management Institute', brand: 'pmi', date: 'Mar 2024' },
  { name: 'Responsible AI: Applying AI Principles with Google Cloud', issuer: 'Google', brand: 'google', date: 'Apr 2024' },
  { name: 'Advanced Google Analytics', issuer: 'Google', brand: 'google', date: 'Apr 2024', expires: 'Apr 2027' },
  { name: 'Product Analytics', issuer: 'Product School', brand: 'productschool', date: 'Oct 2024' },
  { name: 'Academy Accreditation: Databricks Lakehouse Fundamentals', issuer: 'Databricks', brand: 'databricks', date: 'May 2024' },
  { name: 'Honored Listee', issuer: "Marquis Who's Who", brand: 'marquis', date: 'Mar 2025', expires: 'Dec 2029' },
];

const TESTIMONIALS = [
  {
    quote: "I watched Shubham build Locus AI, an MCP-native platform that turns scattered workplace context into organizational memory, from an early idea into a fully working AI product, with real founder-level ownership throughout. He led a cross-functional team of 15+ across product, design, and engineering, placed 2nd in Cohort 9 of the AI PM Accelerator, and is now in early conversations with investors. He has a genuine entrepreneurial mindset and the ability to execute. Any team would be fortunate to have him.",
    name: 'Dr. Nancy Li',
    title: 'AI Product Manager Coach · Forbes · Award-winning Director of Product · 100,000+ YouTube subscribers',
    relationship: "Was Shubham's mentor",
    date: 'August 2026',
    accent: C.gold,
    featured: true,
  },
  {
    quote: "Shubham has a real command of the details that go into building a product like Locus AI. His technical depth is strong, but what stands out is that he never loses sight of the functional side too, he can look at the same problem as both an engineer and a product thinker. Beyond the build, Shubham consistently went above and beyond on go-to-market strategy and marketing the product, which isn't always where technical folks choose to spend their energy. He brings strong work ethic to everything he does, and he's genuinely a pleasure to work with.",
    name: 'Geethanjali Muthu',
    title: 'VP, Principal AI Product Manager · Payments, Money Movement & Fraud',
    relationship: 'Worked together on the same team',
    date: 'August 2026',
    accent: '#047857',
  },
  {
    quote: "After collaborating closely with Shubham on a project, I must say, his exceptional skills and dedication truly stood out. Shubham consistently showed strong leadership qualities, skillfully coordinating tasks and ensuring we met our project milestones. His strategic approach and keen attention to detail were incredibly valuable to our team's success. Wishing him all the best in his future endeavors.",
    name: 'Deepa Palariya',
    title: 'Data Analyst, Magna International',
    relationship: 'Worked together on the same team',
    date: 'April 2024',
    accent: '#7C3AED',
    more: true,
  },
  {
    quote: 'I had the pleasure of working with Shubham at Openlogix, where he impressed me with his technical expertise, problem-solving skills, and dedication to delivering high-quality solutions. Shubham is a skilled software engineer with a strong understanding of backend development. He is a great team player who communicates effectively and is always eager to learn and take on new challenges.',
    name: 'Akash Ranglani',
    title: 'Mulesoft Integration Architect',
    relationship: 'Managed Shubham directly at Openlogix',
    date: 'April 2024',
    accent: '#0369A1',
    more: true,
  },
  {
    quote: "I watched Shubham take Locus AI from an ambitious idea to a working product with real users. He conducted dozens of customer interviews to validate the need, then stepped into founder-level ownership, leading a cross-functional team of 15+ across product, design, engineering, and AI. What stood out most was his leadership: when delivery challenges arose, he met people one-on-one to understand what was blocking them rather than just pushing the schedule — pairing urgency with real empathy. His engineering background let him go deep on APIs, embeddings, vector search, and privacy, while never losing sight of the customer. I recommend him for product leadership roles where someone needs to turn an uncertain idea into a real product.",
    name: 'Mark Walker',
    title: 'Software Engineering Manager at O.C. Tanner',
    relationship: "Was Shubham's mentor",
    date: 'September 2026',
    accent: C.indigo,
  },
];

/* ── Animation helper ── */
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

/* ── Hover helpers (inline event handlers) ── */
const hoverGhost = {
  onMouseEnter: e => { e.currentTarget.style.color = C.text; e.currentTarget.style.borderColor = 'rgba(20,18,38,0.25)'; e.currentTarget.style.background = GHOST_BG_HOVER; e.currentTarget.style.transform = 'translateY(-1px)'; },
  onMouseLeave: e => { e.currentTarget.style.color = C.muted; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = GHOST_BG; e.currentTarget.style.transform = ''; },
};

/* ── Section header ── */
const SH = ({ eyebrow, title }) => (
  <div style={{ marginBottom: '36px' }}>
    <p style={{ fontSize: '0.625rem', fontWeight: 600, color: C.blue, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '8px' }}>{eyebrow}</p>
    <h2 style={{ fontSize: 'clamp(1.5rem,3.5vw,2.25rem)', fontWeight: 800, color: C.text, letterSpacing: '-0.025em', lineHeight: 1.1 }}>{title}</h2>
  </div>
);

/* ─────────────────────────────────────────── */

export default function App() {
  const [selectedRole, setSelectedRole] = useState(0);
  const [showAllTestimonials, setShowAllTestimonials] = useState(false);
  const expDeckRef = useRef(null);

  return (
    <div style={{ background: C.bg, color: C.text }}>

      {/* ── NAV ── */}
      <header className="nav-blur" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 28px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <nav className="hidden md:flex items-center gap-8">
            {[['Work', '#work'], ['Experience', '#experience'], ['About', '#about'], ['Contact', '#contact']].map(([l, h]) => (
              <a key={l} href={h} className="nav-link" style={{ fontSize: '0.875rem', fontWeight: 500 }}>{l}</a>
            ))}
          </nav>
          <a href="/resume.pdf" target="_blank" rel="noreferrer"
            style={{ marginLeft: 'auto', fontSize: '0.875rem', fontWeight: 600, color: '#fff', background: GRAD, padding: '8px 20px', borderRadius: '980px', boxShadow: '0 4px 20px rgba(124,58,237,0.35)', textDecoration: 'none', transition: 'transform 0.15s, box-shadow 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(124,58,237,0.55)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,58,237,0.35)'; }}>
            Resume
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{ background: C.bg }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '88px 28px 0' }}>

          {/* Two-column layout: text left, photo right */}
          {/* flex-col-reverse on mobile puts photo on top */}
          <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:gap-16">

            {/* ── LEFT: all text content ── */}
            <div className="flex-1">

              {/* Status badge */}
              <motion.div {...up(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '22px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.22)', borderRadius: '980px', padding: '6px 14px' }}>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full ping-slow" style={{ background: C.green, opacity: 0.6 }}/>
                  <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: C.green }}/>
                </span>
                <span style={{ fontSize: '0.6875rem', color: C.muted, letterSpacing: '0.08em', fontWeight: 500, textTransform: 'uppercase' }}>
                  Open to Senior Product & Program Manager · Open to Relocation Across the U.S.
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1 {...up(0.04)} style={{ fontSize: 'clamp(2.25rem,5vw,3.75rem)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.032em', color: C.text, marginBottom: '10px' }}>
                Shubham<br/>Shrivastava
              </motion.h1>

              {/* Title */}
              <motion.p {...up(0.07)} style={{ fontSize: 'clamp(1rem,2vw,1.25rem)', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: '16px' }}>
                <span style={G}>AI Product Manager and Program Lead</span>
              </motion.p>

              {/* Main line */}
              <motion.p {...up(0.09)} style={{ fontSize: 'clamp(1.0625rem,2.2vw,1.3125rem)', fontWeight: 700, letterSpacing: '-0.015em', color: C.text, lineHeight: 1.4, maxWidth: '480px', marginBottom: '16px' }}>
                I build AI with guardrails, not guesswork.
              </motion.p>

              {/* Bio */}
              <motion.p {...up(0.1)} style={{ fontSize: '0.9375rem', color: C.muted, maxWidth: '480px', marginBottom: '28px', lineHeight: 1.75 }}>
                I lead a $75M+ AI and digital transformation portfolio at Johnson & Johnson across four regions, and I co-founded Locus AI. Before that, I launched an anti-money-laundering platform for a global bank in 8 weeks.
              </motion.p>

              {/* CTAs */}
              <motion.div {...up(0.12)} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <a href="#work"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: GRAD, color: '#fff', padding: '10px 22px', borderRadius: '980px', fontSize: '0.9375rem', fontWeight: 600, boxShadow: '0 4px 20px rgba(124,58,237,0.32)', textDecoration: 'none', transition: 'transform 0.15s, box-shadow 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(124,58,237,0.5)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,58,237,0.32)'; }}>
                  See my work <ArrowRight size={15}/>
                </a>
                <a href="/resume.pdf" target="_blank" rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(20,18,38,0.045)', color: C.muted, border: `1px solid ${C.border}`, padding: '10px 22px', borderRadius: '980px', fontSize: '0.9375rem', fontWeight: 500, textDecoration: 'none', transition: 'color 0.15s, border-color 0.15s, transform 0.15s' }}
                  {...hoverGhost}>
                  <Download size={15}/> Resume
                </a>
                <a href="https://linkedin.com/in/shubhamshrivastava11/" target="_blank" rel="noreferrer" aria-label="LinkedIn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(20,18,38,0.045)', color: C.muted, border: `1px solid ${C.border}`, padding: '10px 16px', borderRadius: '980px', textDecoration: 'none', transition: 'color 0.15s, border-color 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = C.purple; e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = C.muted; e.currentTarget.style.borderColor = C.border; }}>
                  <LinkedIn/>
                </a>
                <a href="https://github.com/shubhamshrivastava11" target="_blank" rel="noreferrer" aria-label="GitHub"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(20,18,38,0.045)', color: C.muted, border: `1px solid ${C.border}`, padding: '10px 16px', borderRadius: '980px', textDecoration: 'none', transition: 'color 0.15s, border-color 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = C.text; e.currentTarget.style.borderColor = 'rgba(20,18,38,0.25)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = C.muted; e.currentTarget.style.borderColor = C.border; }}>
                  <GitHub/>
                </a>
              </motion.div>

              {/* Location */}
              <motion.p {...up(0.13)} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: C.subtle }}>
                <MapPin size={12} style={{ color: C.purple }}/> Jersey City, NJ
              </motion.p>
            </div>

            {/* ── RIGHT: profile photo ── */}
            <motion.div {...up(0.05)} className="flex justify-center md:justify-end flex-shrink-0">
              <div style={{ position: 'relative' }}>
                {/* Glow behind photo */}
                <div style={{ position: 'absolute', inset: '-20px', background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.15) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}/>
                <div style={{ position: 'relative', zIndex: 1, width: '260px', height: '320px', borderRadius: '28px', overflow: 'hidden', boxShadow: `0 0 0 1px rgba(124,58,237,0.22), 0 20px 48px rgba(20,18,38,0.18)` }}>
                  <img src="/profile.jpg" alt="Shubham Shrivastava" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}/>
                </div>
              </div>
            </motion.div>

          </div>{/* end two-col */}

          {/* Proof strip — full width below both columns, real values, no count-up */}
          <motion.div {...up(0.2)} style={{ margin: '52px 0 0', padding: '28px 0 52px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', borderTop: `1px solid ${C.border}` }}>
            {[
              { value: '$2.4M+',       label: 'saved a year',          sub: 'AI invoice program' },
              { value: '8 weeks',      label: 'to launch',             sub: 'bank compliance platform' },
              { value: '~41% → ~74%',  label: 'onboarding completion', sub: 'mobile app' },
              { value: '40+',          label: 'users have joined',     sub: 'Locus AI pilot' },
            ].map((s, i) => (
              <div key={i}>
                <p style={{ fontSize: 'clamp(1.5rem,3vw,2.0625rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1, ...GE }}>{s.value}</p>
                <p style={{ fontSize: '0.8125rem', color: C.muted, fontWeight: 500, marginTop: '4px' }}>{s.label}</p>
                <p style={{ fontSize: '0.6875rem', color: C.subtle, marginTop: '2px' }}>{s.sub}</p>
              </div>
            ))}
          </motion.div>

        </div>
      </section>
      {/* ── WORK ── */}
      <section id="work" style={{ background: C.bg, padding: '64px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 24px' }}>
          <motion.div {...up(0)}>
            <SH eyebrow="Selected Work" title="Products I've built & shipped"/>
          </motion.div>

          {/* Featured work — three large cards, Locus AI first (flagship) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '40px' }}>
            {FEATURED_WORK.map((f, i) => {
              const p = projects.find(pr => pr.id === f.projectId);
              return (
                <motion.article key={f.projectId} {...up(i * 0.06)} className="glass-card"
                  style={f.flagship
                    ? { padding: '26px 28px', position: 'relative', border: '1px solid rgba(132,204,22,0.4)', boxShadow: '0 0 0 1px rgba(132,204,22,0.12), 0 0 40px rgba(132,204,22,0.12)' }
                    : { padding: '26px 28px', border: `1px solid rgba(124,58,237,0.22)`, boxShadow: '0 0 32px rgba(124,58,237,0.07)' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                        <h3 style={{ fontSize: '1.1875rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', lineHeight: 1.3 }}>{f.name}</h3>
                        {f.flagship && (
                          <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#4D7C0F', background: 'rgba(132,204,22,0.16)', border: '1px solid rgba(132,204,22,0.4)', padding: '2px 9px', borderRadius: '980px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Flagship</span>
                        )}
                      </div>
                      <p style={{ fontSize: '0.75rem', color: C.subtle }}>{f.industry}</p>
                    </div>
                    {p?.badges?.[0] && (
                      <span style={{ fontSize: '0.625rem', fontWeight: 600, color: p.badges[0].color, background: `${p.badges[0].color}1A`, border: `1px solid ${p.badges[0].color}33`, padding: '3px 10px', borderRadius: '980px', whiteSpace: 'nowrap' }}>{p.badges[0].label}</span>
                    )}
                  </div>
                  <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.65, marginBottom: '8px' }}>{f.problem}</p>
                  <p style={{ fontSize: '0.9375rem', color: C.text, lineHeight: 1.65, marginBottom: f.press ? '12px' : '14px' }}>{f.decision}</p>
                  {f.press && (
                    <a href={f.press.url} target="_blank" rel="noopener noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(132,204,22,0.1)', border: '1px solid rgba(132,204,22,0.3)', borderRadius: '14px', padding: '8px', textDecoration: 'none', marginBottom: '14px', transition: 'background 0.15s, border-color 0.15s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(132,204,22,0.18)'; e.currentTarget.style.borderColor = 'rgba(132,204,22,0.5)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(132,204,22,0.1)'; e.currentTarget.style.borderColor = 'rgba(132,204,22,0.3)'; }}>
                      {f.press.thumb && (
                        <div style={{ position: 'relative', flexShrink: 0, width: '88px', height: '50px', borderRadius: '8px', overflow: 'hidden' }}>
                          <img src={f.press.thumb} alt={`${f.press.outlet} episode thumbnail`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/>
                          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(20,18,38,0.28)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(255,255,255,0.92)' }}>
                              <Play size={10} fill="#4D7C0F" color="#4D7C0F" style={{ marginLeft: '1px' }}/>
                            </span>
                          </div>
                        </div>
                      )}
                      <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#4D7C0F', lineHeight: 1.45 }}>
                        Featured on {f.press.outlet} — {f.press.note} <ArrowRight size={12} style={{ display: 'inline', verticalAlign: 'middle' }}/>
                      </p>
                    </a>
                  )}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', paddingTop: '14px', borderTop: `1px solid ${C.border}` }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, ...GE }}>{f.result}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {f.url && (
                        <a href={f.url} target="_blank" rel="noopener noreferrer"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(4,120,87,0.08)', color: C.emerald, border: '1px solid rgba(4,120,87,0.28)', fontSize: '0.8125rem', fontWeight: 600, padding: '8px 16px', borderRadius: '980px', textDecoration: 'none', transition: 'border-color 0.15s' }}
                          onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(4,120,87,0.5)'}
                          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(4,120,87,0.28)'}>
                          Live site <ArrowRight size={13}/>
                        </a>
                      )}
                      <Link to={`/case/${f.projectId}`}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: GRAD, color: '#fff', fontSize: '0.8125rem', fontWeight: 600, padding: '8px 18px', borderRadius: '980px', textDecoration: 'none', transition: 'transform 0.15s, box-shadow 0.15s', flexShrink: 0 }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(124,58,237,0.45)'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                        Case study <ArrowRight size={13}/>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* More work — smaller cards, responsive grid, no horizontal scroll */}
          <motion.div {...up(0.1)} style={{ marginBottom: '14px' }}>
            <p style={{ fontSize: '0.625rem', fontWeight: 700, color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.1em' }}>More work</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-3">
            {MORE_WORK.map((m, i) => {
              const p = projects.find(pr => pr.id === m.projectId);
              return (
                <motion.div key={m.projectId} {...up(i * 0.05)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px 22px', display: 'flex', flexDirection: 'column' }}>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: C.text, letterSpacing: '-0.01em', marginBottom: '2px' }}>{m.name}</h4>
                  <p style={{ fontSize: '0.6875rem', color: C.subtle, marginBottom: '10px' }}>{m.industry}</p>
                  <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6, marginBottom: '10px', flex: 1 }}>{m.sentence}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', paddingTop: '10px', borderTop: `1px dashed ${C.border}` }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: C.emerald }}>{m.result}</p>
                    {p?.slug && (
                      <Link to={`/case/${p.slug}`} style={{ fontSize: '0.75rem', color: C.blue, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                        Case study <ArrowRight size={11}/>
                      </Link>
                    )}
                    {!p?.slug && p?.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', color: C.blue, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                        Live site <ArrowRight size={11}/>
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW I WORK ── */}
      <section style={{ background: C.bg, padding: '48px 0 64px', borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 24px' }}>
          <motion.div {...up(0)}>
            <SH eyebrow="How I Work" title="A few decisions I make the same way every time"/>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-3">
            {HOW_I_WORK.map((h, i) => (
              <motion.div key={h.title} {...up(i * 0.06)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderLeft: `3px solid ${C.purple}`, borderRadius: '14px', padding: '20px 22px' }}>
                <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: C.text, letterSpacing: '-0.01em', marginBottom: '8px' }}>{h.title}</h4>
                <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>{h.proof}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE (work only) ── */}
      <section id="experience" style={{ background: C.bg, padding: '64px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 28px' }}>
          <motion.div {...up(0)}>
            <SH eyebrow="Experience" title="Career timeline"/>
          </motion.div>

          {(() => {
            const workEntries = timeline.filter(t => t.type === 'work');
            const item = workEntries[selectedRole];
            const accent = item.accent || C.blue;
            return (
              <>
                <DeckArrows deckRef={expDeckRef} count={workEntries.length}/>
                {/* Horizontal scrollable deck */}
                <motion.div {...up(0.06)} ref={expDeckRef} className="hscroll" style={{ display: 'flex', gap: '10px', overflowX: 'auto', scrollSnapType: 'x mandatory', paddingBottom: '14px', marginBottom: '20px' }}>
                  {workEntries.map((t, i) => {
                    const tAccent = t.accent || C.blue;
                    const isSelected = i === selectedRole;
                    return (
                      <button key={i} onClick={() => setSelectedRole(i)}
                        style={{
                          flexShrink: 0, width: '168px', textAlign: 'left', cursor: 'pointer', scrollSnapAlign: 'start',
                          padding: '14px 16px', borderRadius: '14px',
                          background: isSelected ? C.surfaceAlt : C.surface,
                          border: `1.5px solid ${isSelected ? tAccent : C.border}`,
                          boxShadow: isSelected ? `0 6px 18px ${tAccent}22` : 'none',
                          transition: 'border-color 0.15s, box-shadow 0.15s, background 0.15s',
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', minHeight: '18px' }}>
                          {t.brand ? <Brand id={t.brand} size={16} radius={5}/> : <Briefcase size={13} style={{ color: tAccent }}/>}
                        </div>
                        <span style={{ display: 'block', fontSize: '0.5625rem', color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>{t.period}</span>
                        <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: C.text, letterSpacing: '-0.01em', lineHeight: 1.25, marginBottom: '3px' }}>{t.org}</p>
                        <p style={{ fontSize: '0.6875rem', color: C.subtle, lineHeight: 1.3 }}>{t.role}</p>
                      </button>
                    );
                  })}
                </motion.div>

                {/* Detail panel */}
                <AnimatePresence mode="wait">
                  <motion.div key={selectedRole}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}
                    style={{ background: C.surface, border: `1px solid ${C.border}`, borderLeft: `2px solid ${accent}`, borderRadius: '14px', padding: '20px 24px' }}>

                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.625rem', fontWeight: 600, color: accent, textTransform: 'uppercase', letterSpacing: '0.08em', background: `${accent}14`, padding: '2px 8px', borderRadius: '980px', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <Briefcase size={8}/> Work
                      </span>
                      <span style={{ fontSize: '0.6875rem', color: C.subtle }}>{item.period}</span>
                      <span style={{ fontSize: '0.6875rem', color: C.subtle }}>· {item.domain}</span>
                    </div>

                    <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text, letterSpacing: '-0.01em', marginBottom: '2px' }}>{item.role}</h3>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.8125rem', color: accent, fontWeight: 500, marginBottom: item.bullets.length > 0 ? '12px' : 0 }}>
                      {item.brand && <Brand id={item.brand} size={16} radius={5}/>}
                      {item.org} · {item.location}
                    </p>

                    {item.bullets.length > 0 && (
                      <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '12px', borderTop: `1px solid ${C.border}`, marginBottom: item.keyResult ? '12px' : 0 }}>
                        {item.bullets.map((b, j) => (
                          <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>
                            <span style={{ color: accent, fontWeight: 700, flexShrink: 0, marginTop: '1px' }}>→</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.keyResult && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '10px', borderTop: `1px dashed ${C.border}` }}>
                        <span style={{ fontSize: '0.625rem', color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>Key Result</span>
                        <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.022em', lineHeight: 1, ...GE }}>{item.keyResult.value}</span>
                        <span style={{ fontSize: '0.8125rem', color: C.muted }}>{item.keyResult.label}</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </>
            );
          })()}
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section style={{ background: C.bg, padding: '48px 0 64px', borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 28px' }}>
          <motion.div {...up(0)} style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '0.625rem', fontWeight: 700, color: C.gold, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <GraduationCap size={11}/> Education
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-3">
            {timeline.filter(t => t.type === 'edu').map((e, i) => (
              <motion.div key={i} {...up(i * 0.06)}
                style={{ background: C.surface, border: `1px solid ${C.border}`, borderLeft: `2px solid ${C.gold}`, borderRadius: '14px', padding: '20px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  {e.brand && <Brand id={e.brand} size={20} radius={6}/>}
                  <span style={{ fontSize: '0.6875rem', color: C.subtle }}>{e.period}</span>
                </div>
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text, letterSpacing: '-0.01em', marginBottom: '2px' }}>{e.role}</h3>
                <p style={{ fontSize: '0.8125rem', color: C.gold, fontWeight: 500 }}>{e.org} · {e.location}</p>
                <p style={{ fontSize: '0.75rem', color: C.subtle, marginTop: '4px' }}>{e.domain}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ background: C.bg, padding: '64px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 28px' }}>
          <motion.div {...up(0)}>
            <SH eyebrow="Skills & Tools" title="What I work with"/>
          </motion.div>

          {/* Core strengths */}
          <motion.div {...up(0.04)} style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.18)', borderRadius: '14px', padding: '18px 24px', marginBottom: '16px' }}>
            <p style={{ fontSize: '0.625rem', fontWeight: 700, color: C.blue, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Star size={10}/> Core Strengths
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {CORE_STRENGTHS.map(s => (
                <span key={s} style={{ fontSize: '0.875rem', color: C.blue, padding: '4px 14px', borderRadius: '980px', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', fontWeight: 600 }}>{s}</span>
              ))}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-3 mb-3">
            {skills.map((g, i) => (
              <motion.div key={i} {...up(i * 0.06)} className="glass-card" style={{ padding: '20px 24px' }}>
                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: C.blue, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>{g.group}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                  {g.items.map(item => (
                    <span key={item} className="pill-tag" style={SKILL_BRAND[item] ? { display: 'inline-flex', alignItems: 'center', gap: '6px' } : undefined}>
                      {SKILL_BRAND[item] && <Brand id={SKILL_BRAND[item]} size={14} radius={4}/>}
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...up(0.22)} style={{ marginTop: '8px' }}>
            <p style={{ fontSize: '0.625rem', fontWeight: 700, color: C.gold, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Award size={10}/> Licenses & Certifications
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {CERTIFICATIONS.map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '10px 12px', borderRadius: '12px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <Brand id={c.brand} size={22} radius={6}/>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: C.text, lineHeight: 1.35 }}>{c.name}</p>
                    <p style={{ fontSize: '0.6875rem', color: C.subtle, marginTop: '2px' }}>
                      {c.issuer} · {c.date}{c.expires ? ` – ${c.expires}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" style={{ background: C.bg, padding: '64px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 28px' }}>
          <motion.div {...up(0)}>
            <SH eyebrow="Social Proof" title="What colleagues say"/>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-3">
            {TESTIMONIALS.filter(t => showAllTestimonials || !t.more).map((t, i) => (
              <motion.div
                key={i}
                {...up(i * 0.08)}
                className={`glass-card ${t.featured ? 'md:col-span-2' : ''}`}
                style={{
                  padding: '24px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  ...(t.featured && {
                    background: `linear-gradient(135deg, ${t.accent}14 0%, ${C.surface} 60%)`,
                    border: `1px solid ${t.accent}55`,
                    boxShadow: `0 0 0 1px ${t.accent}22, 0 12px 32px ${t.accent}1F`,
                  }),
                }}
              >
                {t.featured && (
                  <span style={{
                    alignSelf: 'flex-start',
                    fontSize: '0.625rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                    color: t.accent, background: `${t.accent}1A`, border: `1px solid ${t.accent}40`,
                    borderRadius: '999px', padding: '4px 10px', marginBottom: '14px',
                  }}>
                    ★ Featured · Locus AI Mentor
                  </span>
                )}
                <Quote size={t.featured ? 24 : 20} style={{ color: t.accent, opacity: 0.5, marginBottom: '10px', flexShrink: 0 }} fill={t.accent} strokeWidth={0}/>
                <p style={{ fontSize: t.featured ? '1.0625rem' : '0.9375rem', color: C.text, lineHeight: 1.7, fontStyle: 'italic', marginBottom: '20px', flex: 1 }}>
                  "{t.quote}"
                </p>
                <div className="divider" style={{ marginBottom: '16px' }}/>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ flexShrink: 0, width: '38px', height: '38px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8125rem', fontWeight: 700, color: '#fff', background: t.accent }}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: C.text }}>{t.name}</p>
                    <p style={{ fontSize: '0.75rem', color: C.subtle }}>{t.title}</p>
                  </div>
                  <span style={{ color: C.subtle, flexShrink: 0 }}><LinkedIn/></span>
                </div>
                <p style={{ fontSize: '0.6875rem', color: C.subtle, marginTop: '12px', paddingTop: '12px', borderTop: `1px dashed ${C.border}` }}>
                  {t.relationship} · {t.date} · LinkedIn recommendation
                </p>
              </motion.div>
            ))}
          </div>

          {TESTIMONIALS.some(t => t.more) && (
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button type="button" onClick={() => setShowAllTestimonials(v => !v)}
                style={{ fontSize: '0.8125rem', fontWeight: 600, color: C.blue, background: 'none', border: 'none', cursor: 'pointer', padding: '8px 16px' }}>
                {showAllTestimonials ? 'Show less' : 'Show more'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ background: C.bg, padding: '64px 0', borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 28px' }}>
          <motion.div {...up(0)}>
            <SH eyebrow="About" title="How I got here"/>
          </motion.div>
          <motion.p {...up(0.06)} style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.8, maxWidth: '680px' }}>
            I started as a developer building payment integrations and KYC workflows for a banking platform in India. That work pulled me into program and product management, where I found I liked owning outcomes more than code. I came to the U.S. for a master's in Information Technology Management, and have spent the years since building AI products in regulated, high-stakes environments. Outside of work, I advise product managers as they build and launch products from scratch.
          </motion.p>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: C.bg, padding: '72px 24px', textAlign: 'center', borderTop: `1px solid ${C.border}` }}>
        <motion.div {...up(0)} style={{ maxWidth: '560px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.625rem', fontWeight: 600, color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '14px' }}>Contact</p>
          <h2 style={{ fontSize: 'clamp(1.75rem,4vw,2.75rem)', fontWeight: 800, letterSpacing: '-0.028em', lineHeight: 1.2, marginBottom: '28px' }}>
            Bringing AI into real operations, or planning a complex launch? <span style={G}>Let's talk.</span>
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            <a href="mailto:shrivastavashubham213@gmail.com"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: GRAD, color: '#fff', padding: '12px 26px', borderRadius: '980px', fontSize: '0.9375rem', fontWeight: 600, boxShadow: '0 4px 20px rgba(124,58,237,0.32)', textDecoration: 'none', transition: 'transform 0.15s, box-shadow 0.15s', wordBreak: 'break-word', maxWidth: '100%' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(124,58,237,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,58,237,0.32)'; }}>
              <Mail size={14}/> shrivastavashubham213@gmail.com
            </a>
            <a href="https://linkedin.com/in/shubhamshrivastava11/" target="_blank" rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(20,18,38,0.045)', color: C.muted, border: `1px solid ${C.border}`, padding: '12px 24px', borderRadius: '980px', fontSize: '0.9375rem', fontWeight: 500, textDecoration: 'none', transition: 'color 0.15s, border-color 0.15s, transform 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.color = C.purple; e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = C.muted; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = ''; }}>
              <LinkedIn/> LinkedIn
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: C.surface, borderTop: `1px solid ${C.border}`, padding: '32px 28px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <span style={{ fontSize: '1.0625rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Shubham<span style={G}>.</span>
          </span>
          <p style={{ fontSize: '0.6875rem', color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Product & Program Leader · Jersey City, NJ · © {new Date().getFullYear()}
          </p>
        </div>
      </footer>

    </div>
  );
}
