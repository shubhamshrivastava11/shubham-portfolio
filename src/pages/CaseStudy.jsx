import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ChevronRight, Play } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
import { Brand, BRANDS } from '../components/Brand';

const C = {
  bg:     '#FFFFFF',
  surface:'#F7F6FB',
  border: 'rgba(20,18,38,0.10)',
  text:   '#14121F',
  muted:  '#45414F',
  subtle: '#6B6775',
  purple: '#7C3AED',
};

const GRAD = 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)';
const G = { background: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' };

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const ROADMAP_STATUS = {
  done:    { label: 'Shipped',         color: '#0F766E' },
  live:    { label: 'In Pilot',        color: '#047857' },
  active:  { label: 'In Development',  color: '#7C3AED' },
  planned: { label: 'Planned',         color: '#6B6775' },
};

/* Vertical connector between pipeline stages, with looping "live data"
   dots traveling down the track. Purely decorative — hidden under
   prefers-reduced-motion, since the static layout already conveys the
   same information via labels and arrows. */
function FlowConnector({ color, reduceMotion, dotCount = 1 }) {
  return (
    <div style={{ position: 'relative', width: '2px', height: '26px', margin: '0 auto', background: color }}>
      {!reduceMotion && Array.from({ length: dotCount }).map((_, i) => (
        <motion.span key={i}
          initial={{ top: '-14%', opacity: 0 }}
          animate={{ top: '110%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: 'linear', delay: i * (1.3 / dotCount) }}
          style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: '9px', height: '9px', borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}` }}
        />
      ))}
    </div>
  );
}

/* Full animated process-flow diagram for Locus AI's architecture section:
   every source connector named individually, the Memory Engine, an
   internal Memory → Citation → View Original sequence for the Trust
   Layer, the three named product-surface components, and the MVP 02
   feedback loop back into the Memory Engine — all connected by the
   looping FlowConnector above so the diagram reads as "live." */
function ArchitectureDiagram({ layers, mvp02Layer, accent }) {
  const reduceMotion = useReducedMotion();
  const sources = layers.find(l => l.key === 'sources');
  const memory = layers.find(l => l.key === 'memory');
  const trust = layers.find(l => l.key === 'trust');
  const surface = layers.find(l => l.key === 'surface');
  const box = { padding: '16px 18px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}`, borderLeft: `3px solid ${accent}` };
  const pill = { fontSize: '0.75rem', fontWeight: 600, color: accent, background: `${accent}12`, border: `1px solid ${accent}30`, borderRadius: '980px', padding: '4px 11px', whiteSpace: 'nowrap' };

  return (
    <div>
      {/* Sources — every connector named individually */}
      {sources && (
        <>
          <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>{sources.title} · {sources.brands.length} connectors, in pilot</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(118px, 1fr))', gap: '8px' }}>
            {sources.brands.map(b => (
              <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '8px 10px', borderRadius: '10px', background: C.bg, border: `1px solid ${C.border}` }}>
                <Brand id={b} size={16} radius={4}/>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: C.text }}>{BRANDS[b]?.name || b}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6, marginTop: '10px' }}>{sources.desc}</p>
        </>
      )}

      <FlowConnector color={accent} reduceMotion={reduceMotion} dotCount={3}/>

      {/* Memory Engine */}
      {memory && (
        <div style={box}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            {memory.brands && (
              <div style={{ display: 'flex', gap: '6px' }}>
                {memory.brands.map(b => <Brand key={b} id={b} size={18} radius={5}/>)}
              </div>
            )}
            <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: C.text }}>{memory.title}</p>
          </div>
          <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>{memory.desc}</p>
        </div>
      )}

      <FlowConnector color={accent} reduceMotion={reduceMotion} dotCount={2}/>

      {/* Trust Layer — internal Memory → Citation → View Original sequence */}
      {trust && (
        <div style={box}>
          <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: C.text, marginBottom: '10px' }}>{trust.title}</p>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
            {['Memory', 'Citation', 'View Original'].map((step, i) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={pill}>{step}</span>
                {i < 2 && <ChevronRight size={13} style={{ color: accent, flexShrink: 0 }}/>}
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>{trust.desc}</p>
        </div>
      )}

      <FlowConnector color={accent} reduceMotion={reduceMotion} dotCount={2}/>

      {/* Product Surface — three named components */}
      {surface && (
        <div style={box}>
          <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: C.text, marginBottom: '10px' }}>{surface.title}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '10px' }}>
            {['Loci', 'Memory Explorer', 'Team Pulse'].map(item => (
              <span key={item} style={{ fontSize: '0.75rem', fontWeight: 600, color: C.text, background: C.bg, border: `1px solid ${C.border}`, borderRadius: '980px', padding: '5px 12px' }}>{item}</span>
            ))}
          </div>
          <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>{surface.desc}</p>
        </div>
      )}

      {/* MVP 02 feedback loop, back into the Memory Engine */}
      {mvp02Layer && (
        <div style={{ marginTop: '22px' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', overflow: 'hidden' }}>
            <div style={{ flex: 1, height: '2px', backgroundImage: `linear-gradient(90deg, ${accent} 50%, transparent 50%)`, backgroundSize: '10px 2px' }}/>
            <span style={{ fontSize: '0.625rem', fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>feeds back into the Memory Engine</span>
            <div style={{ flex: 1, height: '2px', backgroundImage: `linear-gradient(90deg, ${accent} 50%, transparent 50%)`, backgroundSize: '10px 2px' }}/>
            {!reduceMotion && (
              <motion.span
                initial={{ left: '0%' }} animate={{ left: '100%' }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', top: '50%', width: '9px', height: '9px', marginTop: '-4.5px', marginLeft: '-4.5px', borderRadius: '50%', background: accent, boxShadow: `0 0 8px ${accent}` }}
              />
            )}
          </div>
          <div style={{ padding: '16px 18px', borderRadius: '14px', background: `${accent}08`, border: `1px dashed ${accent}55` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', flexWrap: 'wrap', gap: '8px' }}>
              <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: accent }}>{mvp02Layer.title}</p>
              <span style={{ fontSize: '0.625rem', fontWeight: 700, color: accent, background: `${accent}14`, border: `1px solid ${accent}30`, borderRadius: '980px', padding: '2px 9px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{mvp02Layer.status}</span>
            </div>
            <p style={{ fontSize: '0.8125rem', color: C.muted, lineHeight: 1.6 }}>{mvp02Layer.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* Low-level decomposition of the same architecture: every layer's internal
   components, each with its own one-line description. 'group' mode lists
   sub-components with no stated order (wrapped pills); 'sequence' mode
   connects them with arrows where the source copy states an explicit order
   (the Trust Layer's Memory -> Citation -> View Original). No node here
   states anything not already published elsewhere in this case study. */
function ArchitectureDiagramLLD({ layers, mvp02, accent }) {
  const reduceMotion = useReducedMotion();
  const node = (n) => (
    <div key={n.label} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '10px 12px', borderRadius: '10px', background: C.bg, border: `1px solid ${C.border}`, minWidth: '140px' }}>
      {n.brand && <Brand id={n.brand} size={14} radius={4}/>}
      <div style={{ minWidth: 0 }}>
        <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: C.text, lineHeight: 1.3 }}>{n.label}</p>
        <p style={{ fontSize: '0.75rem', color: C.muted, lineHeight: 1.4, marginTop: '2px' }}>{n.desc}</p>
      </div>
    </div>
  );

  return (
    <div>
      {layers.map((l, i) => (
        <div key={l.key}>
          <div style={{ padding: '16px 18px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}`, borderLeft: `3px solid ${accent}` }}>
            <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: C.text, marginBottom: '10px' }}>{l.title}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '8px' }}>
              {l.nodes.map((n, j) => (
                <div key={n.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {node(n)}
                  {l.mode === 'sequence' && j < l.nodes.length - 1 && <ChevronRight size={14} style={{ color: accent, flexShrink: 0 }}/>}
                </div>
              ))}
            </div>
          </div>
          {i < layers.length - 1 && <FlowConnector color={accent} reduceMotion={reduceMotion} dotCount={1}/>}
        </div>
      ))}
      {mvp02 && (
        <div style={{ marginTop: '22px' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', overflow: 'hidden' }}>
            <div style={{ flex: 1, height: '2px', backgroundImage: `linear-gradient(90deg, ${accent} 50%, transparent 50%)`, backgroundSize: '10px 2px' }}/>
            <span style={{ fontSize: '0.625rem', fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>feeds back into the Memory Engine</span>
            <div style={{ flex: 1, height: '2px', backgroundImage: `linear-gradient(90deg, ${accent} 50%, transparent 50%)`, backgroundSize: '10px 2px' }}/>
            {!reduceMotion && (
              <motion.span
                initial={{ left: '0%' }} animate={{ left: '100%' }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', top: '50%', width: '9px', height: '9px', marginTop: '-4.5px', marginLeft: '-4.5px', borderRadius: '50%', background: accent, boxShadow: `0 0 8px ${accent}` }}
              />
            )}
          </div>
          <div style={{ padding: '16px 18px', borderRadius: '14px', background: `${accent}08`, border: `1px dashed ${accent}55` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', flexWrap: 'wrap', gap: '8px' }}>
              <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: accent }}>{mvp02.title}</p>
              <span style={{ fontSize: '0.625rem', fontWeight: 700, color: accent, background: `${accent}14`, border: `1px solid ${accent}30`, borderRadius: '980px', padding: '2px 9px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{mvp02.status}</span>
            </div>
            <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: C.text, marginBottom: '8px' }}>{mvp02.centerLabel}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {mvp02.tags.map(t => (
                <span key={t} style={{ fontSize: '0.75rem', fontWeight: 600, color: accent, background: `${accent}12`, border: `1px solid ${accent}30`, borderRadius: '980px', padding: '4px 11px' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const { hash } = useLocation();
  const cs = caseStudies.find(c => c.slug === slug);
  const [archView, setArchView] = useState('hld');

  // React Router doesn't auto-scroll to a #hash on client-side route changes
  // (only the browser's native full-page-load behavior does that), so links
  // like "/case/locus#roadmap" need this to actually land on the section.
  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [hash, slug]);

  if (!cs) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', background: C.bg }}>
        <p style={{ color: C.muted }}>Case study not found.</p>
        <Link to="/" className="nav-link inline-flex items-center gap-2" style={{ fontSize: '0.875rem' }}>
          <ArrowLeft size={14}/> Back to portfolio
        </Link>
      </div>
    );
  }

  const accent = cs.accentColor;
  const hasSummary = Boolean(cs.summary);
  const hasMyRole = Boolean(cs.myRole);
  const hasAudience = Boolean(cs.audience);
  const hasAiHypothesis = Boolean(cs.aiHypothesis);
  const hasVoc = Boolean(cs.voc);
  const hasPrioritization = Boolean(cs.prioritization);
  const hasArchitecture = Boolean(cs.architecture);
  const hasLld = Boolean(cs.architecture && cs.architecture.lld);
  const hasBuilt = Boolean(cs.built);
  const hasModelEval = Boolean(cs.modelEval);
  const hasSuccessMetrics = Boolean(cs.successMetrics && cs.successMetrics.length);
  const hasRisks = Boolean(cs.risks && cs.risks.length);
  const hasRoadmap = Boolean(cs.roadmap && cs.roadmap.length);
  const hasGallery = Boolean(cs.gallery && cs.gallery.length);
  const hasGtm = Boolean(cs.gtm);
  const hasResults = Boolean(cs.results);
  const order = [
    hasSummary && 'summary', hasMyRole && 'myRole', 'problem', hasAudience && 'audience',
    hasVoc && 'voc', hasAiHypothesis && 'aiHypothesis', hasPrioritization && 'prioritization',
    'approach', hasArchitecture && 'architecture', hasBuilt && 'built', hasGallery && 'gallery',
    hasModelEval && 'modelEval', hasSuccessMetrics && 'successMetrics', hasRisks && 'risks',
    hasGtm && 'gtm', hasResults && 'results', 'learnings', hasRoadmap && 'roadmap',
  ].filter(Boolean);
  const num = Object.fromEntries(order.map((key, i) => [key, String(i + 1).padStart(2, '0')]));

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: '100vh' }}>

      {/* Nav */}
      <header className="nav-blur" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 24px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" className="nav-link inline-flex items-center gap-2" style={{ fontSize: '0.875rem' }}>
            <ArrowLeft size={15}/> Back
          </Link>
          <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: C.purple, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{cs.tag}</span>
        </div>
      </header>

      <main style={{ maxWidth: '760px', margin: '0 auto', padding: '64px 24px 120px' }}>

        {/* Header */}
        <motion.div {...up(0)} style={{ marginBottom: '48px' }}>
          <p style={{ fontSize: '0.8125rem', color: C.subtle, marginBottom: '10px' }}>{cs.company} · {cs.period}</p>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 800, color: C.text, letterSpacing: '-0.03em', lineHeight: 1.08, marginBottom: '16px' }}>{cs.title}</h1>
          <p style={{ fontSize: '1.0625rem', fontStyle: 'italic', fontWeight: 500, ...G, marginBottom: '36px' }}>{cs.hook}</p>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {cs.metrics.map((m, i) => (
              <div key={i} style={{ padding: '18px', borderRadius: '14px', textAlign: 'center', background: C.surface, border: `1px solid ${C.border}` }}>
                <p style={{ fontSize: '1.625rem', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1, marginBottom: '6px', ...G }}>{m.value}</p>
                <p style={{ fontSize: '0.6875rem', color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{m.label}</p>
              </div>
            ))}
          </div>

          {cs.press && (
            <a href={cs.press.url} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '16px', maxWidth: '480px', background: `${accent}0D`, border: `1px solid ${accent}30`, borderRadius: '14px', padding: '8px', textDecoration: 'none', transition: 'background 0.15s, border-color 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = `${accent}1A`; e.currentTarget.style.borderColor = `${accent}55`; }}
              onMouseLeave={e => { e.currentTarget.style.background = `${accent}0D`; e.currentTarget.style.borderColor = `${accent}30`; }}>
              {cs.press.thumb && (
                <div style={{ position: 'relative', flexShrink: 0, width: '96px', height: '54px', borderRadius: '8px', overflow: 'hidden' }}>
                  <img src={cs.press.thumb} alt={`${cs.press.outlet} episode thumbnail`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(20,18,38,0.28)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.92)' }}>
                      <Play size={11} fill={accent} color={accent} style={{ marginLeft: '1px' }}/>
                    </span>
                  </div>
                </div>
              )}
              <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: accent, lineHeight: 1.45 }}>
                Featured on {cs.press.outlet}: {cs.press.note} <ChevronRight size={13} style={{ display: 'inline', verticalAlign: 'middle' }}/>
              </p>
            </a>
          )}
        </motion.div>

        <div style={{ height: '1px', background: 'rgba(20,18,38,0.10)', marginBottom: '48px' }}/>

        {/* Summary */}
        {hasSummary && (
          <motion.section {...up(0.03)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.summary} label="Summary"/>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                ['Problem', cs.summary.problem],
                ['My role', cs.summary.role],
                ['Key decision', cs.summary.decision],
                ['Result', cs.summary.result],
              ].map(([label, text]) => (
                <div key={label} style={{ padding: '16px 18px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: '0.625rem', fontWeight: 700, color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>{label}</p>
                  <p style={{ fontSize: '0.875rem', color: C.text, lineHeight: 1.6 }}>{text}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: accent, background: `${accent}14`, border: `1px solid ${accent}30`, borderRadius: '980px', padding: '4px 12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Status: {cs.summary.status}
            </div>
          </motion.section>
        )}

        {/* My Role */}
        {hasMyRole && (
          <motion.section {...up(0.04)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.myRole} label="My Role"/>
            <div className="grid md:grid-cols-2 gap-3">
              <div style={{ padding: '18px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: accent, marginBottom: '8px' }}>What I did</p>
                <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.7 }}>{cs.myRole.mine}</p>
              </div>
              <div style={{ padding: '18px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: C.subtle, marginBottom: '8px' }}>What the team did</p>
                <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.7 }}>{cs.myRole.team}</p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Problem */}
        <motion.section {...up(0.05)} style={{ marginBottom: '48px' }}>
          <SLabel accent={accent} num={num.problem} label="The Problem"/>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '16px' }}>{cs.problem.heading}</h2>
          {cs.problem.body.map((p, i) => (
            <p key={i} style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.78, marginBottom: '16px' }}>{p}</p>
          ))}
          <div style={{ marginTop: '20px', padding: '18px 22px', borderRadius: '14px', background: `${accent}08`, borderLeft: `3px solid ${accent}` }}>
            <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.72, fontStyle: 'italic' }}>{cs.problem.callout}</p>
          </div>
        </motion.section>

        {/* Who It's For */}
        {hasAudience && (
          <motion.section {...up(0.052)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.audience} label="Who It's For"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '16px' }}>{cs.audience.heading}</h2>
            <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.78 }}>{cs.audience.body}</p>
          </motion.section>
        )}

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
          <motion.section {...up(0.06)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.voc} label="Voice of Customer"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '12px' }}>{cs.voc.heading}</h2>
            <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.78, marginBottom: '20px' }}>{cs.voc.intro}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3" style={{ marginBottom: '20px' }}>
              {cs.voc.stats.map((s, i) => (
                <div key={i} style={{ padding: '16px', borderRadius: '14px', textAlign: 'center', background: C.surface, border: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: '1.375rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, marginBottom: '4px', ...G }}>{s.value}</p>
                  <p style={{ fontSize: '0.625rem', color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</p>
                </div>
              ))}
            </div>

            {cs.voc.image && (
              <div style={{ borderRadius: '14px', overflow: 'hidden', border: `1px solid ${C.border}`, marginBottom: '20px' }}>
                <img src={cs.voc.image} alt={cs.voc.imageAlt} loading="lazy" style={{ width: '100%', display: 'block' }}/>
              </div>
            )}

            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>Hypothesis validation</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {cs.voc.hypotheses.map((h, i) => {
                  const resultColor = h.result === 'confirmed' ? '#047857' : h.result === 'mixed' ? '#B45309' : C.subtle;
                  const resultLabel = h.result === 'confirmed' ? 'Confirmed' : h.result === 'mixed' ? 'Mixed signal' : 'Open';
                  return (
                    <div key={i} style={{ padding: '12px 16px', borderRadius: '12px', background: C.surface, border: `1px solid ${C.border}`, borderLeft: `3px solid ${resultColor}` }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '4px' }}>
                        <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: C.text }}>{h.id} · {h.label}</p>
                        <span style={{ fontSize: '0.625rem', fontWeight: 700, color: resultColor, textTransform: 'uppercase', letterSpacing: '0.05em', flexShrink: 0 }}>{resultLabel}</span>
                      </div>
                      <p style={{ fontSize: '0.75rem', color: C.subtle }}>{h.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3" style={{ marginBottom: cs.voc.companies ? '20px' : 0 }}>
              {cs.voc.quotes.map((q, i) => (
                <div key={i} style={{ padding: '16px 18px', borderRadius: '12px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: '0.875rem', color: C.text, fontStyle: 'italic', lineHeight: 1.6, marginBottom: '8px' }}>"{q.quote}"</p>
                  <p style={{ fontSize: '0.75rem', color: C.subtle }}>{q.role}</p>
                </div>
              ))}
            </div>

            {cs.voc.companies && (
              <div>
                <p style={{ fontSize: '0.6875rem', color: C.subtle, marginBottom: '8px' }}>Practitioners interviewed from:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {cs.voc.companies.map(co => <span key={co} className="pill-tag" style={{ fontSize: '0.75rem' }}>{co}</span>)}
                </div>
              </div>
            )}
          </motion.section>
        )}

        {/* Prioritization */}
        {hasPrioritization && (
          <motion.section {...up(0.075)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.prioritization} label="Prioritization"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '20px' }}>{cs.prioritization.heading}</h2>
            <div className="grid md:grid-cols-3 gap-3">
              {cs.prioritization.columns.map((col, i) => (
                <div key={i} style={{ padding: '18px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>{col.label}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {col.items.map((it, j) => (
                      <div key={j}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: C.text, marginBottom: '3px' }}>{it.title}</p>
                        {it.reason && <p style={{ fontSize: '0.8125rem', color: C.subtle, lineHeight: 1.55 }}>{it.reason}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Approach */}
        <motion.section {...up(0.08)} style={{ marginBottom: '48px' }}>
          <SLabel accent={accent} num={num.approach} label="My Approach"/>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '28px' }}>{cs.approach.heading}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {cs.approach.steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: '18px' }}>
                <div style={{ flexShrink: 0, width: '32px', height: '32px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6875rem', fontWeight: 700, color: accent, background: `${accent}12`, border: `1px solid ${accent}22`, marginTop: '2px' }}>
                  {s.num}
                </div>
                <div>
                  <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text, marginBottom: '4px' }}>{s.title}</p>
                  <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.72 }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* AI Architecture */}
        {hasArchitecture && (
          <motion.section {...up(0.09)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.architecture} label="AI Architecture"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '12px' }}>{cs.architecture.heading}</h2>
            <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.78, marginBottom: '20px' }}>{cs.architecture.intro}</p>

            {hasLld && (
              <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                {[['hld', 'HLD'], ['lld', 'LLD']].map(([key, label]) => {
                  const active = archView === key;
                  return (
                    <button key={key} type="button" onClick={() => setArchView(key)} aria-pressed={active}
                      style={{
                        fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em',
                        padding: '7px 16px', borderRadius: '980px', cursor: 'pointer',
                        border: `1px solid ${active ? accent : C.border}`,
                        color: active ? '#fff' : C.muted,
                        background: active ? GRAD : 'transparent',
                        transition: 'background 0.2s ease, color 0.2s ease, border-color 0.2s ease',
                      }}>
                      {label}
                    </button>
                  );
                })}
              </div>
            )}

            <AnimatePresence mode="wait">
              {archView === 'hld' || !hasLld ? (
                <motion.div key="hld" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <ArchitectureDiagram layers={cs.architecture.layers} mvp02Layer={cs.architecture.mvp02Layer} accent={accent}/>
                </motion.div>
              ) : (
                <motion.div key="lld" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <ArchitectureDiagramLLD layers={cs.architecture.lld.layers} mvp02={cs.architecture.lld.mvp02} accent={accent}/>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        )}

        {/* What I Built */}
        {hasBuilt && (
          <motion.section {...up(0.1)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.built} label="What I Built"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '20px' }}>{cs.built.heading}</h2>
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
        )}

        {/* Product Design Gallery */}
        {hasGallery && (
          <motion.section {...up(0.11)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.gallery} label="Product Design"/>
            {cs.galleryIntro && (
              <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.72, marginBottom: '24px' }}>{cs.galleryIntro}</p>
            )}
            <div className="grid md:grid-cols-2 gap-3">
              {cs.gallery.map((g, i) => (
                <div key={i} style={{ borderRadius: '14px', overflow: 'hidden', background: C.surface, border: `1px solid ${C.border}` }}>
                  <img src={g.src} alt={g.alt} loading="lazy" style={{ width: '100%', display: 'block', borderBottom: `1px solid ${C.border}` }}/>
                  <div style={{ padding: '12px 16px' }}>
                    <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: C.text, marginBottom: '2px' }}>{g.title}</p>
                    <p style={{ fontSize: '0.8125rem', color: C.subtle, lineHeight: 1.55 }}>{g.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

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

        {/* Success Measures */}
        {hasSuccessMetrics && (
          <motion.section {...up(0.103)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.successMetrics} label="Success Measures"/>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {cs.successMetrics.map((m, i) => (
                <div key={i} style={{ padding: '16px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: '0.6875rem', color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>{m.metric}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                    <span style={{ fontSize: '0.875rem', color: C.text }}><strong>Target:</strong> {m.target}</span>
                    <span style={{ fontSize: '0.875rem', color: C.subtle }}><strong>Actual:</strong> {m.actual}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Top Risks */}
        {hasRisks && (
          <motion.section {...up(0.106)} style={{ marginBottom: '48px' }}>
            <SLabel accent={accent} num={num.risks} label="Top Risks"/>
            <div className="grid md:grid-cols-3 gap-3">
              {cs.risks.map((r, i) => (
                <div key={i} style={{ padding: '18px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#B45309', marginBottom: '6px' }}>Risk</p>
                  <p style={{ fontSize: '0.875rem', color: C.text, lineHeight: 1.6, marginBottom: '12px' }}>{r.risk}</p>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: accent, marginBottom: '6px' }}>Response</p>
                  <p style={{ fontSize: '0.875rem', color: C.muted, lineHeight: 1.6 }}>{r.response}</p>
                </div>
              ))}
            </div>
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
        {hasResults && (
        <motion.section {...up(0.12)} style={{ marginBottom: '48px' }}>
          <SLabel accent={accent} num={num.results} label="Results"/>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '20px' }}>{cs.results.heading}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {cs.results.items.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.6875rem', color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>{r.label}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '0.9375rem', color: C.subtle, textDecoration: 'line-through' }}>{r.before}</span>
                    <span style={{ fontSize: '0.75rem', color: C.subtle }}>→</span>
                    <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: accent }}>{r.after}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
        )}

        {/* Learnings */}
        <motion.section {...up(0.14)} style={{ marginBottom: '64px' }}>
          <SLabel accent={accent} num={num.learnings} label="What I Learned"/>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {cs.learnings.map((l, i) => (
              <div key={i} style={{ padding: '18px 20px', borderRadius: '14px', background: C.surface, border: `1px solid ${C.border}` }}>
                <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text, marginBottom: '6px' }}>{l.title}</p>
                <p style={{ fontSize: '0.9375rem', color: C.muted, lineHeight: 1.72 }}>{l.body}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Roadmap — scroll-triggered, staggered timeline */}
        {hasRoadmap && (
          <motion.section id="roadmap" {...up(0.105)} style={{ marginBottom: '48px', scrollMarginTop: '76px' }}>
            <SLabel accent={accent} num={num.roadmap} label="Roadmap"/>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: C.text, letterSpacing: '-0.015em', marginBottom: '24px' }}>Where it's headed</h2>
            <div style={{ position: 'relative', paddingLeft: '28px' }}>
              <div style={{ position: 'absolute', left: '7px', top: '6px', bottom: '6px', width: '2px', background: 'rgba(20,18,38,0.10)' }}/>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {cs.roadmap.map((r, i) => {
                  const meta = ROADMAP_STATUS[r.status];
                  return (
                    <motion.div key={i}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-28px', top: '2px', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {r.status === 'live' ? (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full rounded-full ping-slow" style={{ background: meta.color, opacity: 0.6 }}/>
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: meta.color }}/>
                          </span>
                        ) : (
                          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: r.status === 'planned' ? C.bg : meta.color, border: `2px solid ${meta.color}` }}/>
                        )}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: meta.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{r.stage}</span>
                        <span style={{ fontSize: '0.625rem', fontWeight: 700, color: meta.color, background: `${meta.color}14`, border: `1px solid ${meta.color}30`, borderRadius: '980px', padding: '2px 9px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{meta.label}</span>
                        <span style={{ fontSize: '0.75rem', color: C.subtle }}>{r.period}</span>
                      </div>
                      <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: C.text, marginBottom: '4px' }}>{r.title}</p>
                      <p style={{ fontSize: '0.875rem', color: C.muted, lineHeight: 1.65 }}>{r.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* Bottom nav */}
        <motion.div {...up(0.16)}>
          <div style={{ height: '1px', background: 'rgba(20,18,38,0.10)', marginBottom: '28px' }}/>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link to="/" className="nav-link inline-flex items-center gap-2" style={{ fontSize: '0.9375rem' }}>
              <ArrowLeft size={14}/> All projects
            </Link>
            {(() => {
              const idx = caseStudies.findIndex(c => c.slug === slug);
              const next = caseStudies[(idx + 1) % caseStudies.length];
              return (
                <Link to={`/case/${next.slug}`}
                  className="nav-link inline-flex items-center gap-2"
                  style={{ fontSize: '0.875rem', fontWeight: 500, padding: '7px 16px', borderRadius: '980px', background: C.surface, border: `1px solid ${C.border}` }}>
                  Next case study: {next.company} <ChevronRight size={14}/>
                </Link>
              );
            })()}
          </div>
        </motion.div>

      </main>
    </div>
  );
}

function SLabel({ accent, num, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
      <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: accent }}>{num}</span>
      <div style={{ flex: 1, height: '1px', background: 'rgba(20,18,38,0.10)' }}/>
      <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: C.subtle, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</span>
    </div>
  );
}
