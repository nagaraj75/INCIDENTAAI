import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers,
  Menu,
  PlayCircle,
  Search,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import {
  AGENT_CATALOG,
  APPENDIX_B,
  AUTONOMY_CLASSES,
  CORE_ENTITIES,
  DOCUMENT_CONTROL,
  DOCUMENT_META,
  EXECUTIVE_SUMMARY,
  FUNCTIONAL_REQUIREMENTS,
  IN_SCOPE,
  METRICS,
  OBJECTIVES,
  OPEN_DECISIONS,
  OUT_OF_SCOPE,
  PERSONAS,
  PRINCIPLES,
  PROBLEMS,
  RISKS_AND_MITIGATIONS,
  ROADMAP_PHASES,
  SECURITY_NFRS,
  UX_SCREENS,
  WORKFLOW_STEPS,
} from './data/prdData';
import { SectionShell } from './components/SectionShell';
import { InteractiveDemoPage } from './components/InteractiveDemoPage';
import { PipelineSection } from './components/PipelineSection';
import { ArchitectureAgentsSection } from './components/ArchitectureAgentsSection';
import { SafetyGovernanceSection } from './components/SafetyGovernanceSection';
import { RequirementsUxSection } from './components/RequirementsUxSection';
import { DataSecurityMetricsRoadmap } from './components/DataSecurityMetricsRoadmap';

type ViewId = 'overview' | 'demo' | 'flows' | 'agents' | 'safety' | 'specs';

interface NavTab {
  id: ViewId;
  label: string;
  shortLabel: string;
  badge?: string;
}

const NAV_TABS: NavTab[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview' },
  { id: 'demo', label: 'Interactive Demo', shortLabel: 'Live Demo', badge: 'NEW' },
  { id: 'flows', label: 'Flows & Pipelines', shortLabel: 'Flows' },
  { id: 'agents', label: 'Architecture & Agents', shortLabel: 'Agents' },
  { id: 'safety', label: 'Safety & Governance', shortLabel: 'Safety' },
  { id: 'specs', label: 'Specs & Roadmap', shortLabel: 'Specs' },
];

const OVERVIEW_SUBNAV = [
  { id: 'overview-top', label: 'Summary' },
  { id: 'sec-1', label: '01 Vision' },
  { id: 'sec-2', label: '02 Problem' },
  { id: 'sec-3', label: '03 Personas & Scope' },
  { id: 'sec-4', label: '04 Principles' },
];

const SPECS_SUBNAV = [
  { id: 'sec-9', label: '09 FRs (01–20)' },
  { id: 'sec-10', label: '10 UX & Wireframe' },
  { id: 'sec-11', label: '11 Data & Integrations' },
  { id: 'sec-12', label: '12 Security & NFRs' },
  { id: 'sec-13', label: '13 Metrics & Tests' },
  { id: 'sec-14', label: '14 Roadmap & Risks' },
  { id: 'appendices', label: 'Appendices' },
];

interface SearchResult {
  view: ViewId;
  anchor?: string;
  sectionLabel: string;
  title: string;
  snippet: string;
}

function getInitialView(): ViewId {
  const hash = window.location.hash.replace('#', '');
  if (['overview', 'demo', 'flows', 'agents', 'safety', 'specs'].includes(hash)) {
    return hash as ViewId;
  }
  return 'overview';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');

  // Sync hash with view
  const navigateTo = (view: ViewId, anchor?: string) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
    if (anchor) {
      window.setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onHash = () => setActiveView(getInitialView());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Build global search index across every view and section
  const searchIndex = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [
      {
        view: 'demo',
        sectionLabel: 'Interactive Demo',
        title: 'Live Multi-Agent Flow & Pipeline Simulation',
        snippet: 'Play through 4 incident scenarios across all 14 steps, 3 pipelines, and 17 agents.',
      },
    ];
    PROBLEMS.forEach((p) =>
      items.push({ view: 'overview', anchor: 'sec-2', sectionLabel: 'Sec 02 Problem', title: p.pain, snippet: `${p.response} — ${p.impact}` })
    );
    PERSONAS.forEach((p) =>
      items.push({ view: 'overview', anchor: 'sec-3', sectionLabel: 'Sec 03 Persona', title: p.persona, snippet: `${p.needs} → ${p.value}` })
    );
    PRINCIPLES.forEach((p) =>
      items.push({ view: 'overview', anchor: 'sec-4', sectionLabel: 'Sec 04 Principle', title: p.principle, snippet: p.requirement })
    );
    WORKFLOW_STEPS.forEach((w) =>
      items.push({ view: 'flows', anchor: 'sec-5', sectionLabel: 'Sec 05 Workflow', title: `Step ${w.step}: ${w.name}`, snippet: w.detail })
    );
    AGENT_CATALOG.forEach((a) =>
      items.push({ view: 'agents', anchor: 'sec-7', sectionLabel: 'Sec 07 Agent', title: a.agent, snippet: `${a.role} | ${a.outputs}` })
    );
    AUTONOMY_CLASSES.forEach((c) =>
      items.push({ view: 'safety', anchor: 'sec-8', sectionLabel: 'Sec 08 Autonomy', title: c.name, snippet: `${c.examples} | ${c.mode}` })
    );
    FUNCTIONAL_REQUIREMENTS.forEach((fr) =>
      items.push({ view: 'specs', anchor: 'sec-9', sectionLabel: 'Sec 09 FR', title: `${fr.id} (${fr.priority})`, snippet: `${fr.requirement} — ${fr.evidence}` })
    );
    UX_SCREENS.forEach((s) =>
      items.push({ view: 'specs', anchor: 'sec-10', sectionLabel: 'Sec 10 Screen', title: s.screen, snippet: `${s.content} | ${s.actions}` })
    );
    CORE_ENTITIES.forEach((e) =>
      items.push({ view: 'specs', anchor: 'sec-11', sectionLabel: 'Sec 11 Entity', title: e.entity, snippet: e.fields })
    );
    SECURITY_NFRS.forEach((n) =>
      items.push({ view: 'specs', anchor: 'sec-12', sectionLabel: 'Sec 12 NFR', title: n.area, snippet: n.requirement })
    );
    METRICS.forEach((m) =>
      items.push({ view: 'specs', anchor: 'sec-13', sectionLabel: 'Sec 13 Metric', title: m.metric, snippet: `${m.definition} — Target: ${m.target}` })
    );
    ROADMAP_PHASES.forEach((r) =>
      items.push({ view: 'specs', anchor: 'sec-14', sectionLabel: 'Sec 14 Roadmap', title: r.phase, snippet: `${r.capability} | Exit: ${r.exitCriteria}` })
    );
    RISKS_AND_MITIGATIONS.forEach((r) =>
      items.push({ view: 'specs', anchor: 'sec-14', sectionLabel: 'Sec 14 Risk', title: r.risk, snippet: r.mitigation })
    );
    OPEN_DECISIONS.forEach((d, idx) =>
      items.push({ view: 'specs', anchor: 'sec-14', sectionLabel: 'Sec 14 Decision', title: `Open Decision ${idx + 1}`, snippet: d })
    );
    return items;
  }, []);

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 9);
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q) ||
          item.sectionLabel.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [globalQuery, searchIndex]);

  const currentTabIdx = NAV_TABS.findIndex((t) => t.id === activeView);
  const prevTab = currentTabIdx > 0 ? NAV_TABS[currentTabIdx - 1] : null;
  const nextTab = currentTabIdx < NAV_TABS.length - 1 ? NAV_TABS[currentTabIdx + 1] : null;

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen text-slate-200">
      {/* Redesigned Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-cyan-500/20 bg-[#040812]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigateTo('overview')}
            className="flex shrink-0 items-center gap-2.5 text-left"
          >
            <img
              src="/logo.png"
              alt="INCIDENTA AI"
              className="h-9 w-9 rounded-lg border border-cyan-500/35 object-cover"
            />
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-wide text-slate-50">
                INCIDENTA <span className="text-cyan-400">AI</span>
              </div>
              <div className="hidden font-mono text-[10px] text-slate-400 sm:block">
                PRD v1.0 Hub
              </div>
            </div>
          </button>

          {/* Desktop Primary Nav Pills */}
          <nav className="hidden items-center gap-1 rounded-xl border border-slate-800/90 bg-slate-950/75 p-1 lg:flex" aria-label="Primary navigation">
            {NAV_TABS.map((tab) => {
              const active = tab.id === activeView;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigateTo(tab.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                  }`}
                >
                  <span>{tab.shortLabel}</span>
                  {tab.badge && (
                    <span className="rounded bg-cyan-400 px-1 py-0.2 font-mono text-[9px] font-bold text-slate-950">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/60 hover:text-slate-100"
            >
              <Search className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden xl:inline">Search PRD...</span>
              <kbd className="hidden rounded border border-slate-700 bg-slate-950 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:border-cyan-400 hover:text-cyan-200 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-800 bg-[#07101f] px-4 py-3 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_TABS.map((tab) => {
                const active = tab.id === activeView;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigateTo(tab.id)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left text-xs font-semibold ${
                      active
                        ? 'border-cyan-400 bg-cyan-500/15 text-cyan-200'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className="rounded bg-cyan-400 px-1 py-0.2 font-mono text-[9px] font-bold text-slate-950">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="glass-panel w-full max-w-2xl overflow-hidden rounded-2xl border border-cyan-400/35 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
              <Search className="h-4 w-4 text-cyan-400" />
              <input
                autoFocus
                type="text"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Jump to any demo, agent, FR-01..20, pipeline, entity, risk..."
                className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400">
                  No matches for "{globalQuery}".
                </div>
              ) : (
                searchResults.map((res, idx) => (
                  <button
                    key={`${res.view}-${res.anchor ?? ''}-${idx}`}
                    type="button"
                    onClick={() => navigateTo(res.view, res.anchor)}
                    className="flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-cyan-500/12"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                          {res.sectionLabel}
                        </span>
                        <span className="text-xs font-semibold text-slate-100">{res.title}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">{res.snippet}</p>
                    </div>
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-600" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6">
        {/* VIEW 1: OVERVIEW */}
        {activeView === 'overview' && (
          <div id="overview-top">
            {/* Compact Sub-nav Pills */}
            <div className="mb-6 flex flex-wrap items-center gap-1.5">
              {OVERVIEW_SUBNAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToAnchor(item.id)}
                  className="rounded-full border border-slate-800 bg-slate-950/70 px-3 py-1 text-[11px] font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Hero */}
            <section className="pb-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                    <span className="signal-pulse h-2 w-2 rounded-full bg-cyan-400" />
                    <span>{DOCUMENT_META.version}</span>
                    <span className="text-slate-500">|</span>
                    <span>{DOCUMENT_META.edition}</span>
                    <span className="text-slate-500">|</span>
                    <span>{DOCUMENT_META.date}</span>
                  </div>

                  <h1 className="text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
                    INCIDENTA <span className="text-cyan-400">AI</span>
                  </h1>
                  <p className="mt-2 text-lg font-medium text-teal-300">
                    Detect. Diagnose. Resolve. Learn.
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    {DOCUMENT_META.title} —{' '}
                    <strong className="text-slate-100">{DOCUMENT_META.subtitle}</strong>.
                    Navigate smoothly across dedicated hubs for the live multi-agent simulation, workflows &amp; pipelines, all 17 agents, safety governance, functional requirements, and roadmap—preserving 100% of the PRD.
                  </p>

                  {/* Primary Action Cards */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('demo')}
                      className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                    >
                      <PlayCircle className="h-4 w-4" />
                      Launch Interactive Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('agents')}
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-cyan-100 transition hover:border-cyan-400 hover:bg-cyan-500/15"
                    >
                      <Layers className="h-4 w-4" />
                      Explore 17 Agents
                    </button>
                  </div>

                  {/* Quick Jump Hub Cards */}
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { val: '14', label: 'Workflow Steps', view: 'flows' as ViewId },
                      { val: '17', label: 'Specialist Agents', view: 'agents' as ViewId },
                      { val: '5', label: 'Autonomy Classes', view: 'safety' as ViewId },
                      { val: '20', label: 'Functional Reqs', view: 'specs' as ViewId },
                    ].map((card) => (
                      <button
                        key={card.label}
                        type="button"
                        onClick={() => navigateTo(card.view)}
                        className="glass-panel glass-panel-hover rounded-xl p-3.5 text-left"
                      >
                        <div className="font-mono text-2xl font-bold text-cyan-300">{card.val}</div>
                        <div className="mt-0.5 flex items-center justify-between text-[11px] text-slate-400">
                          <span>{card.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 text-cyan-500/70" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Concept Hub Card */}
                <div className="lg:col-span-5">
                  <div className="glass-panel overflow-hidden rounded-2xl border border-cyan-500/25 shadow-[0_0_40px_-14px_rgba(34,211,238,0.45)]">
                    <div className="relative">
                      <img
                        src="/hubimages.jpeg"
                        alt="INCIDENTA AI operational hub concept visualization"
                        className="h-64 w-full object-cover sm:h-72"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07101f] via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-lg border border-cyan-500/25 bg-[#040812]/85 px-3 py-2 backdrop-blur-sm">
                        <div className="flex items-center gap-2">
                          <img src="/logo.png" alt="" className="h-6 w-6 rounded object-cover" />
                          <span className="font-mono text-[11px] font-semibold text-cyan-200">
                            Concept Baseline Visualization
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateTo('demo')}
                          className="rounded bg-cyan-400 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950 hover:bg-cyan-300"
                        >
                          Try Demo
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Core Loop (Appendix B)
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {APPENDIX_B.coreLoop.map((step) => (
                          <span
                            key={step}
                            className="rounded border border-cyan-500/20 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-cyan-200"
                          >
                            {step}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Document Control Table */}
              <div className="glass-panel mt-8 overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
                  <span className="text-sm font-semibold text-slate-100">Document Control</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Zero-Data-Loss PRD
                  </span>
                </div>
                <div className="grid grid-cols-1 divide-y divide-slate-800/70 sm:grid-cols-2 sm:divide-y-0">
                  {DOCUMENT_CONTROL.map((row) => (
                    <div
                      key={row.field}
                      className="border-b border-slate-800/70 px-5 py-3 text-xs sm:odd:border-r"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                        {row.field}
                      </div>
                      <div className="mt-1 text-slate-100">{row.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 1 */}
            <SectionShell id="sec-1" number="01" title="Executive Summary & Product Vision">
              <div className="space-y-4 text-sm leading-relaxed text-slate-300">
                {EXECUTIVE_SUMMARY.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="glass-panel rounded-2xl border-l-4 border-l-cyan-400 p-5 lg:col-span-5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                    Product Vision
                  </div>
                  <p className="mt-2 text-base font-medium leading-relaxed text-slate-50">
                    {EXECUTIVE_SUMMARY.vision}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-5 lg:col-span-7">
                  <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                    Product Promise
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {EXECUTIVE_SUMMARY.promises.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionShell>

            {/* Section 2 */}
            <SectionShell id="sec-2" number="02" title="Problem Statement and Objectives">
              <div className="glass-panel mb-6 overflow-hidden rounded-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-800 bg-slate-950/80 text-slate-400 uppercase">
                      <tr>
                        <th className="px-4 py-3 font-medium">Current Pain</th>
                        <th className="px-4 py-3 font-medium">INCIDENTA AI Response</th>
                        <th className="px-4 py-3 font-medium">Business Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {PROBLEMS.map((p) => (
                        <tr key={p.pain} className="hover:bg-cyan-500/5">
                          <td className="px-4 py-3 font-semibold text-amber-200">{p.pain}</td>
                          <td className="px-4 py-3 text-slate-200">{p.response}</td>
                          <td className="px-4 py-3 font-medium text-emerald-300">{p.impact}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <h3 className="mb-3 text-lg font-semibold text-slate-100">Objectives</h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {OBJECTIVES.map((obj, idx) => (
                  <div
                    key={idx}
                    className="glass-panel flex items-start gap-3 rounded-xl p-4 text-xs leading-relaxed text-slate-200"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan-500/20 font-mono text-[11px] font-bold text-cyan-300">
                      {idx + 1}
                    </span>
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </SectionShell>

            {/* Section 3 */}
            <SectionShell id="sec-3" number="03" title="Personas, Use Cases & Scope">
              <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {PERSONAS.map((p) => (
                  <div key={p.persona} className="glass-panel glass-panel-hover rounded-xl p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-50">{p.persona}</h3>
                      <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                        {p.group}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs text-slate-300">
                      <span className="font-semibold text-slate-400">Needs: </span>
                      {p.needs}
                    </p>
                    <p className="mt-1.5 text-xs text-emerald-300">
                      <span className="font-semibold text-slate-400">Key Value: </span>
                      {p.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="glass-panel rounded-2xl border border-emerald-500/25 p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    In Scope
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-200">
                    {IN_SCOPE.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glass-panel rounded-2xl border border-rose-500/25 p-5">
                  <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-rose-200">
                    <XCircle className="h-4 w-4 text-rose-400" />
                    Out of Scope for Initial Release
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-200">
                    {OUT_OF_SCOPE.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionShell>

            {/* Section 4 */}
            <SectionShell id="sec-4" number="04" title="Product Principles and Requirements">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {PRINCIPLES.map((item, idx) => (
                  <div key={item.principle} className="glass-panel glass-panel-hover rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-cyan-400">
                        0{idx + 1}
                      </span>
                      <h3 className="text-sm font-bold text-slate-50">{item.principle}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {item.requirement}
                    </p>
                  </div>
                ))}
              </div>
            </SectionShell>
          </div>
        )}

        {/* VIEW 2: INTERACTIVE DEMO */}
        {activeView === 'demo' && <InteractiveDemoPage />}

        {/* VIEW 3: FLOWS & PIPELINES */}
        {activeView === 'flows' && <PipelineSection />}

        {/* VIEW 4: ARCHITECTURE & AGENTS */}
        {activeView === 'agents' && <ArchitectureAgentsSection />}

        {/* VIEW 5: SAFETY & GOVERNANCE */}
        {activeView === 'safety' && <SafetyGovernanceSection />}

        {/* VIEW 6: SPECS & ROADMAP */}
        {activeView === 'specs' && (
          <div>
            <div className="sticky top-16 z-30 -mx-4 mb-6 flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-[#040812]/90 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
              {SPECS_SUBNAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToAnchor(item.id)}
                  className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-[11px] font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <RequirementsUxSection />
            <DataSecurityMetricsRoadmap />
          </div>
        )}

        {/* Bottom Prev / Next Hub Navigation */}
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-cyan-500/15 pt-6 sm:flex-row sm:items-center">
          {prevTab ? (
            <button
              type="button"
              onClick={() => navigateTo(prevTab.id)}
              className="glass-panel glass-panel-hover inline-flex items-center gap-2 rounded-xl px-4 py-3 text-left text-xs font-semibold text-slate-200"
            >
              <ArrowLeft className="h-4 w-4 text-cyan-400" />
              <div>
                <div className="font-mono text-[10px] uppercase text-slate-400">Previous</div>
                <div>{prevTab.label}</div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextTab ? (
            <button
              type="button"
              onClick={() => navigateTo(nextTab.id)}
              className="glass-panel glass-panel-hover inline-flex items-center gap-2 rounded-xl px-4 py-3 text-right text-xs font-semibold text-cyan-100 sm:ml-auto"
            >
              <div>
                <div className="font-mono text-[10px] uppercase text-cyan-400">Next</div>
                <div>{nextTab.label}</div>
              </div>
              <ArrowRight className="h-4 w-4 text-cyan-400" />
            </button>
          ) : null}
        </div>

        {/* Footer */}
        <footer className="mt-8 border-t border-slate-800/80 pt-6 pb-8 text-xs text-slate-400">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="INCIDENTA AI" className="h-8 w-8 rounded-lg object-cover" />
              <div>
                <div className="font-semibold text-slate-200">
                  INCIDENTA AI — Interactive PRD Hub &amp; Live Demo
                </div>
                <div className="text-[11px] text-slate-500">
                  Source: INCIDENTA_AI_PRD.docx (Version 1.0 • 14 pages • 24 December 2026)
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="self-start rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200 sm:self-auto"
            >
              Back to top ↑
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
