export const caseStudies = [
  {
    slug: 'jj-ai-invoice',
    tag: 'MedTech · Enterprise AI',
    company: 'Johnson & Johnson',
    period: 'Oct 2025 – Present',
    title: 'AI Invoice Pipeline & Cloud Migration',
    hook: 'Turned a fragile SAP legacy system into a $2.4M-saving AI platform, in under a year.',
    accentColor: '#7C3AED',
    metrics: [
      { value: '$2.4M', label: 'Annual savings' },
      { value: '400+', label: 'Analyst hrs freed/mo' },
      { value: '4', label: 'Global regions' },
    ],
    summary: {
      problem: "A legacy SAP system left invoice processing fragile and manual across four regions, with no reliable way to catch errors before they became costly.",
      role: 'Product & Program Manager II — led discovery, the cloud migration business case, and the AI pipeline design.',
      decision: 'Automate only what the model could handle at high confidence, and route everything else to a person.',
      result: '$2.4M+ saved a year, invoice extraction errors down from 12% to under 2%.',
      status: 'Launched',
    },
    problem: {
      heading: 'A legacy SAP system holding global finance hostage',
      body: [
        'This pipeline is part of a $75M+ enterprise AI and digital transformation portfolio I lead across North America, South America, EMEA, and Asia Pacific.',
        'J&J\'s Accounts Payable team was running invoice processing on a monolithic SAP system that hadn\'t been modernised in over a decade. Analysts were manually keying in invoice data, cross-checking PDFs, and chasing approvals over email, a process so fragile that a single point of failure could halt payment runs for an entire region.',
        'The cost wasn\'t just inefficiency. It was downstream compliance risk: wrong invoice data meant wrong GL entries. Finance leadership had been trying to fix this for two years.',
      ],
      callout: 'Manual data entry error rate was running at 12%: every 1-in-8 invoices had a field that needed correction before it could be approved.',
    },
    approach: {
      heading: 'Decide what to automate, then build around it',
      steps: [
        {
          num: '01',
          title: 'Structured discovery across every region',
          body: 'Ran user interviews with AP analysts, controllers, and compliance leads across North America, South America, EMEA, and Asia Pacific. Mapped the full invoice lifecycle end-to-end and identified 11 distinct failure modes, from OCR errors on scanned PDFs to timezone-driven SLA misses.',
        },
        {
          num: '02',
          title: 'Built the business case for cloud migration',
          body: 'Worked with finance and engineering to quantify the cost of status quo vs. a cloud-native rebuild. The ROI model showed break-even at 14 months, enough to get executive sign-off in one review cycle.',
        },
        {
          num: '03',
          title: 'Decided what the AI should handle, and what a person should',
          body: "Partnered with ML engineers to spec an NLP/RAG extraction pipeline built around one rule: the model only acts automatically on extractions it's confident about. Anything below that bar goes to a person for review, never auto-populated. That decision, not the model's raw accuracy, is what got Finance's buy-in.",
        },
        {
          num: '04',
          title: 'Phased AWS migration across regions',
          body: 'Sequenced the migration starting with the smallest region (Asia Pacific) as a canary. Defined rollback criteria, trained regional champions, and ran parallel processing for 6 weeks before each cutover to validate accuracy against the legacy system.',
        },
      ],
    },
    built: {
      heading: 'What shipped',
      items: [
        { label: 'AI Invoice Extraction (NLP/RAG)', desc: 'End-to-end pipeline extracting structured data from PDFs, emails, and EDI files. PII redaction baked into the pipeline before any data hits storage.' },
        { label: 'LLM Hallucination Guardrails', desc: 'Confidence scoring on every extracted field. Low-confidence fields flagged for human review rather than auto-populated, critical for a finance context where errors have real dollar consequences.' },
        { label: 'SAP S/4HANA → AWS Migration', desc: 'Full migration from SAP monolith to microservices on AWS, modernizing enterprise payment platforms across all regions. Event-driven architecture with SQS queues between extraction, validation, and approval stages.' },
        { label: 'AI Anomaly Detection in ERP', desc: 'ML model running on ERP transaction data to flag invoice patterns that historically preceded compliance findings. Cut downstream errors by 40%.' },
      ],
    },
    results: {
      heading: 'Results after full rollout',
      items: [
        { before: '12% error rate', after: '<2% error rate', label: 'Invoice accuracy' },
        { before: '~6 days', after: '3.7 days', label: 'AP cycle time' },
        { before: 'Regional silos', after: 'Single unified platform', label: 'System architecture' },
      ],
    },
    learnings: [
      { title: 'Stakeholder alignment across regions is the real product', body: 'The technical migration was straightforward compared to getting regional finance controllers to agree on a shared data model. I learned to customise the "why this matters" narrative per region rather than using a single global deck.' },
      { title: 'Trust in AI requires visible safety rails, not just accuracy metrics', body: 'Finance teams didn\'t care that the model was 94% accurate. They cared about what happened to the 6%. Building the human-in-the-loop review UI first, before the pipeline was fully accurate, was the decision that unlocked adoption.' },
      { title: 'Canary rollouts are non-negotiable for enterprise migrations', body: 'Running Asia Pacific as a canary region for 6 weeks before the full rollout surfaced 3 edge cases in the extraction pipeline that would have been catastrophic at scale. Never skip the canary.' },
    ],
  },
  {
    slug: 'deloitte-compliance',
    tag: 'GovTech · Compliance SaaS',
    company: 'Deloitte Consulting',
    period: 'Apr – Oct 2025',
    title: 'State Education Compliance Platform',
    hook: 'Caught 50+ critical defects before launch. Cut bug fix time by 60%. Without adding a single headcount.',
    accentColor: '#047857',
    metrics: [
      { value: '50+', label: 'Defects caught pre-launch' },
      { value: '1.6d', label: 'MTTR (was 4 days)' },
      { value: '15+', label: 'State agencies served' },
    ],
    summary: {
      problem: 'A state compliance platform had no formal UAT process and an unprioritized backlog, eight weeks from a hard launch deadline.',
      role: 'Product & Program Manager (Contract) — built the UAT lifecycle and QA-to-engineering process from scratch.',
      decision: 'Fixed the testing and triage process first, before touching the product itself.',
      result: '50+ critical defects caught before launch; MTTR cut from 4 days to 1.6.',
      status: 'Launched',
    },
    problem: {
      heading: 'No QA process. 15 state agencies. A hard launch deadline.',
      body: [
        'Deloitte was building a compliance platform, with a 25-person delivery team, to help 15+ state education agencies manage federal reporting requirements. The problem: the platform was 8 weeks from launch with no formal UAT process and a backlog of 1,200+ items with zero prioritisation, and compliance records had errors that could trigger federal audit findings.',
        'The QA-to-Engineering handoff was entirely informal. Testers filed bugs in an email chain. Engineers triaged based on who was loudest. The result was a 4-day average MTTR, with critical bugs getting stuck in a queue behind cosmetic fixes.',
      ],
      callout: 'A single missed federal compliance deadline for a state agency can trigger funding clawbacks worth millions of dollars. The stakes were high.',
    },
    approach: {
      heading: 'Fixing the process before fixing the product',
      steps: [
        {
          num: '01',
          title: 'Designed the UAT lifecycle from scratch',
          body: 'Mapped the current chaos: who was testing what, in what order, with what criteria. Built a structured UAT lifecycle covering 6 platform modules: entry criteria, test case library, sign-off gates, and escalation paths. Got buy-in from both the engineering lead and the state agency project managers.',
        },
        {
          num: '02',
          title: 'Applied AI clustering to the backlog',
          body: 'Used NLP-based text clustering on the backlog to group semantically similar items. Surfaced 34% of backlog items as duplicates or low-signal noise. Eliminated them in one backlog grooming session, instantly reducing sprint load without any stakeholder conflict.',
        },
        {
          num: '03',
          title: 'Rebuilt the QA → Engineering triage workflow',
          body: 'Implemented severity tagging (P0–P3) with clear SLA targets per severity. P0 bugs went directly to the engineering lead\'s queue with a 4-hour response SLA. Created a shared Jira board so testers and engineers had the same real-time view of defect status.',
        },
        {
          num: '04',
          title: 'Ran intensive pre-launch UAT sprints',
          body: 'Organised 3 structured UAT sprints in the 6 weeks before launch, with state agency end users as participants. Each sprint focused on one compliance module. Ran daily defect standups to clear blockers same-day rather than letting them age.',
        },
      ],
    },
    built: {
      heading: 'What shipped',
      items: [
        { label: 'Structured UAT Lifecycle', desc: '6-module test framework with entry/exit criteria, test case library, and sign-off gates.' },
        { label: 'AI-Assisted Backlog Clustering', desc: 'NLP clustering pipeline that reduced the backlog by 34% in a single session. Freed the team to focus on what actually mattered for launch.' },
        { label: 'P0–P3 Triage System', desc: 'Severity-based SLA framework with real-time Jira tracking. P0 bugs had a 4-hour response target; MTTR dropped from 4 days to 1.6 days within 2 sprint cycles.' },
        { label: 'Data Quality Monitoring Dashboard', desc: 'Power BI dashboard tracking compliance records across all agencies in real time.' },
      ],
    },
    results: {
      heading: 'Results at launch',
      items: [
        { before: '4.0 days avg', after: '1.6 days avg', label: 'Bug resolution time (MTTR)' },
        { before: '1,200+ items', after: '~790 items', label: 'Backlog size after clustering' },
        { before: 'Informal email QA', after: 'Structured 6-module UAT', label: 'QA process' },
      ],
    },
    learnings: [
      { title: 'Process debt is just as costly as technical debt', body: 'The platform\'s bugs weren\'t the core problem; the lack of a process to catch and fix them was. Fixing the UAT lifecycle delivered more value than any single bug fix.' },
      { title: 'AI tools for internal PM work are underused', body: 'Using NLP clustering on a backlog isn\'t a common PM move, but it saved 2-3 weeks of backlog grooming. I\'m now applying this to any backlog over 300 items.' },
      { title: 'Government stakeholders need process visibility more than product demos', body: 'State agency PMs were nervous about the launch. What calmed them down wasn\'t feature demos; it was showing them the defect tracking board and the UAT sign-off criteria. Transparency is the product in GovTech.' },
    ],
  },
  {
    slug: 'cygnus-aml',
    tag: 'FinTech · Regulatory Reporting',
    company: 'Cygnus Compliance',
    period: 'Jan – Mar 2025',
    title: 'AML & ISO 20022 Compliance Engine',
    hook: 'Zero to compliance-ready MVP in 8 weeks, for a global bank.',
    accentColor: '#B45309',
    metrics: [
      { value: '97%', label: 'Filing success (was ~85%)' },
      { value: '60%', label: 'Fewer escalations' },
      { value: '8 wks', label: 'Discovery to MVP' },
    ],
    summary: {
      problem: 'A global bank needed a regulatory reporting engine built from zero, with no existing product, inside a hard deadline.',
      role: 'Product & Program Manager — owned discovery, MVP scope, and usability testing through launch.',
      decision: 'Scoped the first release to only ISO 20022 and core AML reporting, explicitly deferring KYC onboarding and audit trail to v2.',
      result: 'Filing success up from ~85% to ~97%, shipped in 8 weeks.',
      status: 'Launched',
    },
    problem: {
      heading: 'A global bank with a hard deadline and no product',
      body: [
        'A global bank\'s US compliance team needed a regulatory reporting engine that could handle ISO 20022 transaction reporting and AML/KYC screening before a hard regulatory deadline. They came to Cygnus Compliance with no existing product to build on, and a compliance team that had never used a software-driven reporting workflow.',
        'The filing success problem was the sharpest risk: manual compliance submissions were running at ~85% filing success, meaning about 15% of reports had errors that required manual remediation, a process that took 2-3 days per submission and was creating a backlog of escalations that threatened the compliance deadline.',
      ],
      callout: 'Missing the ISO 20022 deadline would have resulted in regulatory sanctions. There was no option to slip the timeline.',
    },
    approach: {
      heading: 'What went in, what waited, and why',
      steps: [
        {
          num: '01',
          title: 'Defined MVP scope with hard constraints',
          body: 'With 8 weeks total, I defined an MVP that covered only the ISO 20022 and core AML reporting flows, explicitly out-of-scoping KYC onboarding and audit trail features for v2. Got sign-off from the bank\'s compliance lead on the scope in writing before any engineering started.',
        },
        {
          num: '02',
          title: 'Rapid discovery in week 1',
          body: 'Ran a 5-day discovery sprint with the bank\'s compliance officers and IT team. Mapped the full regulatory reporting workflow, identified the 8 data fields with the highest error rates, and documented the PCI-DSS and AML/KYC constraints that the product had to satisfy.',
        },
        {
          num: '03',
          title: 'Three rounds of usability testing with compliance officers',
          body: 'Ran usability tests at week 3, week 5, and week 7, each with 6-8 compliance officers as participants. The week-3 session revealed that the field mapping for ISO 20022 message types was deeply confusing for non-technical users. Redesigned the data entry flow entirely before week 5.',
        },
        {
          num: '04',
          title: 'Pre-launch accuracy validation',
          body: 'In week 7-8, ran the reporting engine in parallel with the manual process on 200 real transactions. Measured filing success field-by-field. Identified 3 systematic errors in the XML serialisation layer and fixed them before go-live. Filing success went from ~91% in the first parallel run to ~97% at launch.',
        },
      ],
    },
    built: {
      heading: 'What shipped',
      items: [
        { label: 'ISO 20022 Reporting Engine', desc: 'End-to-end regulatory reporting for SWIFT ISO 20022 message types. XML generation, validation, and submission to the regulatory portal with full audit trail.' },
        { label: 'AML Transaction Screening', desc: 'Automated screening of transactions against sanctions lists and AML rule sets. Flagging system with configurable thresholds per transaction type.' },
        { label: 'PCI-DSS Compliant Data Layer', desc: 'Tokenisation of sensitive payment data, field-level encryption, and access controls meeting PCI-DSS Level 1 requirements.' },
        { label: 'Compliance Dashboard', desc: 'Real-time view of submission status, error rates, and pending escalations. Reduced the need for manual status checks and cut escalation tickets by 60%.' },
      ],
    },
    results: {
      heading: 'Results at and after launch',
      items: [
        { before: '~85%', after: '~97%', label: 'Regulatory filing success' },
        { before: '2-3 days/submission', after: 'Same-day', label: 'Error remediation time' },
        { before: 'Manual process', after: 'Automated + monitored', label: 'AML screening' },
        { before: 'High escalation volume', after: '60% fewer tickets', label: 'Compliance escalations (2 sprints)' },
      ],
    },
    learnings: [
      { title: 'Usability testing with compliance officers is different from testing with end users', body: 'Compliance officers think in regulation clauses, not UX flows. Framing usability tests around real regulatory scenarios ("show me how you\'d submit a SEPA credit transfer") unlocked far more useful feedback than task-based prompts.' },
      { title: 'Parallel running is worth the extra engineering cost', body: 'Running the new engine alongside the manual process for 2 weeks before launch cost roughly 20 extra engineering hours. It caught 3 systematic bugs that would have caused submission failures on day one. Always worth it.' },
      { title: 'Written MVP scope sign-off is a PM\'s best friend in regulated industries', body: 'Getting the bank\'s compliance lead to explicitly sign off on what was out-of-scope prevented two scope creep attempts during the sprint. In regulated industries, undocumented scope is a liability.' },
    ],
  },
  {
    slug: 'digital-i-mobile',
    tag: 'D2C · Consumer Mobile',
    company: 'Digital iTechnology',
    period: 'Mar – Dec 2024',
    title: 'Mobile App: 0 to 75K Users',
    hook: 'Took an app from zero to 75K installs while lifting retention 15 points in under a year.',
    accentColor: '#BE123C',
    metrics: [
      { value: '75K', label: 'App installs' },
      { value: '33 pts', label: 'Onboarding completion lift' },
      { value: '61%', label: '6-mo retention (↑ from 46%)' },
      { value: '40%', label: 'DAU/MAU ratio in Q1' },
    ],
    summary: {
      problem: "Most users dropped off at a single long registration screen before ever reaching the app's core value.",
      role: 'Product & Program Manager (Contract) — owned analytics instrumentation, the A/B testing program, and retention strategy.',
      decision: 'Built measurement infrastructure first, then let the funnel data point to the fix instead of guessing.',
      result: 'Onboarding completion up 33 points; installs to 75K.',
      status: 'Launched',
    },
    problem: {
      heading: 'Users were dropping off at one long form, not spread across the funnel',
      body: [
        'Digital iTechnology launched its consumer mobile app with strong initial download numbers driven by paid acquisition, but the product team quickly realised they had a leaky bucket: 54% of users were churning before the end of month 6, and the onboarding completion rate was sitting at 41%.',
        'The team had no behavioral analytics infrastructure in place, which meant retention decisions were being made on intuition, just a hunch that the onboarding was "a bit long."',
      ],
      callout: "Funnel analysis would later show that 63% of all onboarding drop-off happened at a single seven-field registration screen. Most users never got past it to see the product's core value.",
    },
    approach: {
      heading: 'Build measurement infrastructure, then run experiments',
      steps: [
        {
          num: '01',
          title: 'Built the analytics foundation',
          body: 'Instrumented the app with Amplitude event tracking across 40+ user actions. Set up cohort analysis by acquisition channel, onboarding path, and D1/D7/D30 retention. This was week 1; nothing else mattered until we could see what was actually happening.',
        },
        {
          num: '02',
          title: 'Identified the onboarding drop-off cliff',
          body: 'Funnel analysis revealed that 63% of onboarding drop-off was happening at a single screen: a 7-field registration form on step 3. Users were abandoning before they ever reached the value-delivering features. The fix was obvious once you could see the data.',
        },
        {
          num: '03',
          title: 'Ran 5 A/B tests on the onboarding flow',
          body: 'Tested progressive disclosure (collecting only email + name upfront, deferring other fields), a social login option, and two different value proposition framings. Each test ran for 2 weeks with statistical significance targets set at 95% confidence. The progressive disclosure variant won decisively.',
        },
        {
          num: '04',
          title: 'Built the behavioral cohort retention framework',
          body: 'Segmented users by behavior in their first 7 days. Found that users who completed 3+ sessions in week 1 had 2.1x the 90-day retention of those who completed 1-2 sessions. Redesigned the D1-D7 experience to drive users to that third session: in-app prompts, push notification sequence, and a personalisation hook.',
        },
      ],
    },
    built: {
      heading: 'What shipped',
      items: [
        { label: 'Amplitude Analytics Stack', desc: '40+ event tracking across the full user lifecycle. Cohort dashboards for acquisition, onboarding, retention, and monetisation. First time the team had real funnel visibility.' },
        { label: 'Redesigned Onboarding Flow', desc: 'Progressive disclosure replacing the 7-field form. Social login integration. Value proposition reframing. Lifted onboarding completion from 41% to 74% (+33 points).' },
        { label: 'D1–D7 Retention Intervention', desc: 'In-app prompts, contextual push notification sequence, and personalisation hook designed to drive users to their critical third session within the first 7 days.' },
        { label: 'A/B Testing Framework', desc: 'End-to-end experiment infrastructure with pre-defined significance thresholds, holdout groups, and a results dashboard. Enabled the team to run parallel experiments for the first time.' },
      ],
    },
    results: {
      heading: 'Results over 9 months',
      items: [
        { before: '41%', after: '74%', label: 'Onboarding completion rate' },
        { before: '46%', after: '61%', label: '6-month user retention' },
        { before: '0', after: '75,000', label: 'Total app installs' },
        { before: 'No analytics', after: '40+ events tracked', label: 'Behavioral instrumentation' },
      ],
    },
    learnings: [
      { title: 'You can\'t fix retention without measurement infrastructure', body: 'The first month was entirely spent on instrumentation. It felt slow. But every experiment after that was 10x faster to design and evaluate because we had real data. Measurement is not a nice-to-have; it\'s a prerequisite.' },
      { title: 'The "third session" insight unlocked our retention strategy', body: 'Cohort analysis showed a sharp retention cliff between users who had 2 vs. 3 early sessions. That single insight shaped 6 months of roadmap decisions. It\'s a reminder that the most valuable product insights are usually hiding in behavioral segmentation, not in user interviews.' },
      { title: 'A/B testing culture requires PM leadership to establish', body: 'The team was nervous about running experiments, worried about "hurting" some users. I had to actively make the case that decisions made without data were already hurting users. Once the first test shipped and the data was clear, the team was fully bought in.' },
    ],
  },
  {
    slug: 'locus',
    tag: 'AI · Organizational Memory',
    company: 'Co-founder',
    period: 'Jul 2026 – Present',
    title: 'Locus AI: The Memory Layer for Intelligent Work',
    hook: "Enterprise AI doesn't just have a retrieval problem, it has a memory and context-continuity problem. I co-founded Locus AI, a persistent, permission-aware organizational memory layer for people and AI agents, now in pilot with a distributed team of 15+ across engineering, data science, and design.",
    accentColor: '#4F46E5',
    metrics: [
      { value: '15+', label: 'Team members' },
      { value: '40+', label: 'Users have joined' },
      { value: '10',  label: 'Connectors in pilot' },
    ],
    press: { outlet: 'Product Insider Podcast', url: 'https://youtu.be/5cH0DbuJQbs', note: 'after Locus AI placed in the Top 3 products of AI PM Bootcamp Cohort 9', thumb: 'https://img.youtube.com/vi/5cH0DbuJQbs/hqdefault.jpg' },
    summary: {
      problem: "Teams lose track of why decisions were made, and an AI agent trained on stale documentation inherits the same blind spot.",
      role: 'Co-founder — product vision, customer research, requirements, scope, and go-to-market, plus hands-on design and engineering.',
      decision: 'Built a read-only, zero-workflow-change integration instead of another tool people have to remember to update.',
      result: '40+ users have joined the pilot across ten workplace connectors.',
      status: 'In pilot',
    },
    myRole: {
      mine: 'I led product vision, customer research, requirements, first-version scope, and go-to-market. I also worked hands-on: I designed some of the product\'s screens and built parts of the front end and back end myself.',
      team: 'Engineering, data science, and UI/UX design made up the rest of the 15-person team. The product\'s screens, in particular, are a team effort, not something I designed alone.',
    },
    problem: {
      heading: "A citably wrong answer is worse than no answer",
      body: [
        "A customer asks Locus AI's agent whether the free plan covers their whole team. The agent says yes, because the help page says so. The team changed that rule on Monday, in Slack, and the help page hasn't caught up yet. The agent is confidently, citably wrong.",
        "That's the sharper version of a problem every team already has: context, decisions, rationale, who owns what and why it changed, is fragmented across Slack threads, Notion docs, and email, and it decays with time. Retrieval tools can fetch a fact if you already know where to look. They can't tell you whether that fact is still current, what replaced it, or why it changed.",
      ],
      callout: "Across a structured 25-interview study, the same root cause kept showing up: people don't lack information, they lack a persistent, trustworthy record of how that information evolved.",
    },
    audience: {
      heading: "Who it's for",
      body: "Locus AI is built for product, engineering, and design teams who already have the answer somewhere in Slack, Gmail, or Notion, they just can't find it reliably. Today, most of them get by on pinned Slack messages and Notion docs that fall out of date, or on whoever has been there longest being the one who remembers why a decision was made.",
    },
    aiHypothesis: {
      heading: 'The bet: trust and continuity, not retrieval, is the bottleneck',
      intro: 'Enterprise Search asks "Where is the information?" Traditional RAG asks "What information is relevant?" Neither asks the question that actually matters once a team has used the same tools for years: is this still true, and can I verify it?',
      body: [
        'Locus AI\'s MVP 01 moves the question one step further: "What is relevant, and where did it come from?" MVP 02 goes further still: "What changed, what is current, why, and what evidence supports it?" That progression is the actual product bet, not a tagline: the hypothesis is that the dollar of value in enterprise AI sits in grounded, citable, decay-aware memory, not in another retrieval layer bolted onto existing search.',
        'It\'s why the product is built around a Memory → Citation → View Original trust flow rather than a confidence score, and why MVP 02 is Canonical Memory Objects (tracking freshness, supersession, and conflict) instead of a bigger retrieval index.',
      ],
      callout: 'Hypothesis: the hard problem in enterprise AI isn\'t finding information, it\'s knowing whether the information you found is still true. Solve for trust and continuity, and retrieval becomes the easy part.',
      evidence: 'Tested against a structured 25-interview VoC study, not assumed.',
    },
    voc: {
      heading: '25 structured interviews, 5 hypotheses scored',
      intro: "Before designing a single screen, I ran structured VoC interviews (25 completed against a target of 22) with PMs, engineers, and designers across enterprise, startup, and consultancy teams, scored on pain intensity, workaround quality, and willingness to pay against five specific hypotheses. This research, focused on how teams lose track of decisions, was the seed that grew into Locus AI's broader organizational-memory thesis.",
      image: '/locus/locus-voc-dashboard.png',
      imageAlt: 'Locus AI VoC research dashboard: 25 interviews, hypothesis validation, and signal score distribution',
      stats: [
        { value: '25', label: 'Interviews completed' },
        { value: '12', label: 'ICP: PM / Designer' },
        { value: '3.0', label: 'Avg signal score (1–5)' },
        { value: '68%', label: 'Want early access' },
      ],
      hypotheses: [
        { id: 'H1', label: 'Pain is real and frequent', result: 'confirmed', detail: '13 confirmed · 8 challenged · 4 open, the strongest signal of the five' },
        { id: 'H2', label: 'Existing workarounds are inadequate', result: 'confirmed', detail: '9 confirmed · 3 challenged · 13 open; pinned messages and Notion docs don\'t hold up without constant upkeep' },
        { id: 'H3', label: 'Onboarding is a shared pain', result: 'mixed', detail: '4 confirmed · 10 challenged · 11 open, the weakest signal of the five; descoped from MVP rather than forced in' },
        { id: 'H4', label: 'Zero manual entry is non-negotiable', result: 'confirmed', detail: '10 confirmed · 0 challenged · 15 open; nobody pushed back on this one' },
        { id: 'H5', label: '$12/mo self-serve pricing is viable', result: 'mixed', detail: '8 confirmed · 11 challenged · 6 open, the most contested signal of the five' },
      ],
      quotes: [
        { quote: "By the time I find the Slack thread where we decided, the decision's already been re-litigated twice.", role: 'Senior PM, developer-tools company' },
        { quote: "Six months later nobody remembers why we killed that pattern, so we rebuild it and kill it again.", role: 'Product Designer, fintech' },
        { quote: "Every new engineer asks the same five questions, and every time it's a senior dev who stops to answer.", role: 'Engineer, AI SaaS startup' },
        { quote: "Honestly, between Confluence and our program managers, we've mostly got this covered.", role: 'PM, enterprise networking company' },
      ],
    },
    prioritization: {
      heading: 'What shipped, what waited, what got cut',
      columns: [
        {
          label: 'Must have (v1)',
          items: [
            { title: 'Read-only ingestion from day one', reason: 'H2 confirmed existing workarounds decay without upkeep; a read-only listener delivers value without asking teams to change behavior.' },
            { title: 'Grounded answers with source citations', reason: 'H4 confirmed zero manual entry is non-negotiable, so every answer had to earn trust on its own, via a citation, not a promise.' },
          ],
        },
        {
          label: 'Later (MVP 02)',
          items: [
            { title: 'Freshness, supersession & conflict detection', reason: 'Canonical Memory Objects track whether a memory is still current, scoped from pilot usage rather than guessed upfront.' },
          ],
        },
        {
          label: 'Not in v1',
          items: [
            { title: 'Onboarding brief', reason: 'Only 4 of 25 interviews confirmed the need and 10 challenged it, the weakest signal of the five.' },
            { title: 'Manual decision logging', reason: '10 of 25 said they would not do it, and nobody argued for it.' },
            { title: "Posting or editing in users' tools", reason: 'Kept read-only to earn trust before asking for write access.' },
          ],
        },
      ],
    },
    approach: {
      heading: 'From decision-capture insight to a two-part memory system',
      steps: [
        {
          num: '01',
          title: 'Validated the pain with 25 structured VoC interviews',
          body: "Talked to PMs, consultants, and engineering leads about how they currently track decisions. The consistent finding: everyone already has the data, in Slack, Gmail, and Notion. What's missing is a layer that reads it passively and resurfaces it on demand, not another tool people have to remember to update.",
        },
        {
          num: '02',
          title: 'Chose a read-only, zero-workflow-change integration model',
          body: 'Ruled out anything that required teams to change behavior, like manually logging decisions. Locus AI connects via OAuth as a read-only listener (no exports, no new workflows), so it starts delivering value from day one without any manual data entry.',
        },
        {
          num: '03',
          title: 'Designed the product, then shipped MVP 01 into pilot',
          body: 'Designed the full product surface, marketing site, onboarding, Memory Explorer, Team Pulse, and Loci, before scoping engineering. MVP 01 is now in pilot with 40+ users answering: what is relevant, and where did it come from?',
        },
        {
          num: '04',
          title: 'Scoped MVP 02, Memory Intelligence, from pilot usage',
          body: 'Pilot feedback surfaced a deeper need than retrieval: understanding how context changes over time. MVP 02 is in development around Canonical Memory Objects, freshness, supersession, conflict detection, and provenance, moving the product from "what\'s relevant" to "what\'s current, and why."',
        },
      ],
    },
    architecture: {
      heading: "How it's built: read-only ingestion, grounded memory, cited answers",
      intro: 'Four layers, in pilot today, plus a fifth now in development:',
      layers: [
        { key: 'sources', title: 'Sources', brands: ['slack', 'gmail', 'msteams', 'discord', 'notion', 'confluence', 'jira', 'clickup', 'monday', 'github'], desc: 'Read-only OAuth listeners into ten workplace connectors in pilot: Slack, Gmail, Microsoft Teams, Discord, Notion, Confluence, Jira, ClickUp, Monday, and GitHub. No exports, no manual logging, no new workflow for the team to adopt.' },
        { key: 'memory', title: 'Memory Engine', brands: ['claude', 'fastapi'], desc: 'RAG retrieval over organizational context, orchestrated via the Claude API, MCP, and FastAPI.' },
        { key: 'trust', title: 'Trust Layer', desc: 'Memory → Citation → View Original: every answer carries a path back to its original source, across any connected workplace tool, for verification.' },
        { key: 'surface', title: 'Product Surface', desc: 'Loci (the conversational assistant), Memory Explorer, and Team Pulse — kept deliberately separate from the memory engine underneath so the interface can change without touching how context is captured and grounded.' },
      ],
      mvp02Layer: { title: 'MVP 02 · Memory Intelligence', status: 'In development', desc: 'Canonical Memory Objects feed back into the Memory Engine to track freshness, supersession, conflict detection, and provenance as context changes over time.' },
      lld: {
        layers: [
          {
            key: 'sources', title: 'Sources', mode: 'group',
            nodes: [
              { label: 'Slack', brand: 'slack', desc: 'Read-only OAuth listener' },
              { label: 'Gmail', brand: 'gmail', desc: 'Read-only OAuth listener' },
              { label: 'Microsoft Teams', brand: 'msteams', desc: 'Read-only OAuth listener' },
              { label: 'Discord', brand: 'discord', desc: 'Read-only OAuth listener' },
              { label: 'Notion', brand: 'notion', desc: 'Read-only OAuth listener' },
              { label: 'Confluence', brand: 'confluence', desc: 'Read-only OAuth listener' },
              { label: 'Jira', brand: 'jira', desc: 'Read-only OAuth listener' },
              { label: 'ClickUp', brand: 'clickup', desc: 'Read-only OAuth listener' },
              { label: 'Monday', brand: 'monday', desc: 'Read-only OAuth listener' },
              { label: 'GitHub', brand: 'github', desc: 'Read-only OAuth listener' },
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
              { label: 'View Original', desc: 'Link-through to the original source' },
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
    galleryIntro: "What's in pilot: read-only, permission-aware ingestion with no exports and no manual logging; a Memory Explorer for browsing structured memories directly; a Team Pulse digest; and Loci, the conversational assistant, all grounded through a Memory → Citation → View Original trust flow. Below is a sample of the screens designed end-to-end in Figma during the MVP 01 design phase; a few are earlier iterations, labeled as such.",
    gallery: [
      { src: '/locus/locus-landing-hero.png', alt: 'Locus AI landing page', title: 'Landing page', caption: 'An earlier hero design, from before the product repositioned around the memory-layer thesis: value prop paired with a live dashboard preview.' },
      { src: '/locus/locus-welcome.png', alt: 'Locus AI welcome and sign-in screen', title: 'Welcome / sign-in', caption: 'Google OAuth sign-in, the lowest-friction entry point for a tool that needs to feel trustworthy on day one.' },
      { src: '/locus/locus-onboarding.png', alt: 'Locus AI onboarding flow', title: 'Guided onboarding', caption: 'An earlier design, from when the connector list was Slack, Gmail, and Notion only. Step 1 of 3: connect workplace sources as read-only. No exports, no copy-paste, no new workflows.' },
      { src: '/locus/locus-dashboard.png', alt: 'Locus AI dashboard', title: 'Dashboard', caption: 'The daily home screen: organizational context at a glance, plus natural-language search across everything captured.' },
      { src: '/locus/locus-search-results.png', alt: 'Locus AI search results', title: 'Search results', caption: 'Every answer links back to its original Slack thread or Notion doc, part of the Memory → Citation → View Original trust flow.' },
      { src: '/locus/locus-decision-log.png', alt: 'Locus AI decision log table', title: 'Early decision log', caption: 'An early design iteration for structured memory browsing, since evolved into Memory Explorer.' },
      { src: '/locus/locus-pulse.png', alt: 'Locus AI weekly Pulse digest', title: 'Team Pulse', caption: 'The digest surfacing organizational context and activity that shipped live in MVP 01.' },
    ],
    successMetrics: [
      { metric: 'Decision-filtering accuracy', target: 'Catches over 95% of real decisions', actual: 'Not measured yet' },
      { metric: 'Extraction precision', target: 'Over 85% precise', actual: 'Not measured yet' },
      { metric: 'Adoption', target: '40+ users joined', actual: 'Regular use not published yet' },
    ],
    risks: [
      { risk: 'Wrong extraction — a task gets saved as a decision.', response: 'One model filters, a second extracts, and every answer links back to its source.' },
      { risk: 'Privacy, given read access into Slack, Gmail, and other tools.', response: 'Read-only access, users choose which channels connect, and raw messages are deleted after 30 days.' },
      { risk: 'People join but don\'t keep using it.', response: 'A small design-partner program with a feedback call every two weeks.' },
    ],
    gtm: {
      heading: 'Adoption as the product decision',
      now: {
        label: 'Now',
        title: 'Pilot-led, friction-first adoption',
        items: [
          'The zero-workflow-change, read-only integration model is the GTM strategy, not just an engineering choice: teams adopt Locus without changing how they work.',
          'Current motion: 40+ users have joined the pilot; B2B pilots in progress.',
        ],
      },
      next: {
        label: 'Next',
        title: 'Platform distribution',
        items: [
          'Expand beyond direct pilots via product interfaces, APIs, and agent-access patterns like MCP, so Locus can serve AI agents directly, not just a dashboard.',
        ],
      },
    },
    learnings: [
      { title: 'Get one team using it every week before adding more connectors', body: 'Joining was easier than building a habit. If I were starting over, I\'d lock in weekly usage with one team before expanding to new connectors or users.' },
      { title: 'Real usage reframed the problem', body: 'MVP 01 pilots and follow-on conversations showed the deeper need wasn\'t capturing decisions, it was preserving organizational memory as it changes over time. That insight, not a roadmap guess, is what shaped MVP 02.' },
      { title: 'Designing the full surface first exposes gaps early', body: 'Laying out every settings screen (Capture Controls, Privacy, Connected Sources) before writing a spec forced me to answer permissioning and data-retention questions months before an engineer would have hit them.' },
      { title: 'Read-only, zero-workflow-change integrations lower the adoption bar the most', body: 'The VoC interviews were consistent on this: teams will not adopt a tool that asks them to manually log anything. Designing Locus as a passive listener rather than a new inbox to check was the single highest-leverage product decision.' },
      { title: 'A digest beats a dashboard nobody opens', body: 'Early concepts leaned entirely on a pull-based dashboard. Adding Team Pulse, a push-based digest, came directly from VoC feedback that people forget to check dashboards but do read a well-timed summary.' },
    ],
    roadmap: [
      {
        stage: 'Foundation', title: 'Problem validated, product designed', period: '2026 H1', status: 'done',
        desc: '25 structured VoC interviews scored against 5 hypotheses; read-only, zero-workflow-change integration model chosen; product designed end-to-end in Figma before scoping engineering.',
      },
      {
        stage: 'MVP 01', title: 'Organizational memory — in pilot', period: '2026', status: 'live',
        desc: 'In pilot across its workplace connectors. Memory Explorer, Team Pulse, and Loci shipped to 40+ users, with grounded retrieval and source citations. Core question: what is relevant, and where did it come from?',
      },
      {
        stage: 'MVP 02', title: 'Memory Intelligence — in development', period: '2026 – 2027', status: 'active',
        desc: 'Canonical Memory Objects, freshness, supersession, conflict detection, and provenance, scoped directly from MVP 01 pilot usage. Core question: what changed, what is current, why, and what evidence supports it?',
      },
      {
        stage: 'Vision', title: 'Enterprise memory infrastructure', period: 'Beyond', status: 'planned',
        desc: 'Expand from high-context Product, Engineering, and Ops teams to an organization-wide memory layer, distributed through product interfaces, APIs, and agent-access patterns like MCP, serving both people and AI agents.',
      },
    ],
  },
];
