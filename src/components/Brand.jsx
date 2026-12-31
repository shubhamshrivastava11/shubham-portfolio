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
  msteams:        { mono: 'MS',  color: '#6264A7', name: 'Microsoft Teams' },
  discord:        { mono: 'DC',  color: '#5865F2', name: 'Discord' },
  confluence:     { mono: 'CF',  color: '#2684FF', name: 'Confluence' },
  clickup:        { mono: 'CU',  color: '#7B68EE', name: 'ClickUp' },
  monday:         { mono: 'MO',  color: '#FF3D57', name: 'Monday.com' },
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
