import { useState } from 'react';
import {
  CheckSquare,
  Database,
  GitBranch,
  Lock,
  Search,
  ShieldAlert,
  Square,
  Target,
} from 'lucide-react';
import {
  ACCEPTANCE_SCENARIOS,
  APPENDIX_A,
  APPENDIX_B,
  CORE_ENTITIES,
  INTEGRATIONS,
  METRICS,
  OPEN_DECISIONS,
  RISKS_AND_MITIGATIONS,
  ROADMAP_PHASES,
  SECURITY_NFRS,
  TEST_STRATEGY,
} from '../data/prdData';
import { SectionShell } from './SectionShell';

export function DataSecurityMetricsRoadmap() {
  const [selectedEntity, setSelectedEntity] = useState<string>(CORE_ENTITIES[0].entity);
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState<number>(0);
  const [riskQuery, setRiskQuery] = useState('');
  const [reviewedDecisions, setReviewedDecisions] = useState<number[]>([]);

  const activeEntityObj =
    CORE_ENTITIES.find((e) => e.entity === selectedEntity) ?? CORE_ENTITIES[0];

  const filteredRisks = RISKS_AND_MITIGATIONS.filter((r) => {
    const q = riskQuery.trim().toLowerCase();
    return !q || r.risk.toLowerCase().includes(q) || r.mitigation.toLowerCase().includes(q);
  });

  const toggleDecision = (idx: number) => {
    setReviewedDecisions((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <>
      {/* Section 11: Integrations & Data Model */}
      <SectionShell
        id="sec-11"
        number="11"
        title="Integrations and Data Model"
        subtitle="Seven integration categories connect INCIDENTA AI to existing stacks; ten core entities capture traceable incident state, evidence, decisions, and learning."
      >
        <div className="mb-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {INTEGRATIONS.map((item) => (
            <div key={item.category} className="glass-panel glass-panel-hover rounded-xl p-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                {item.category}
              </div>
              <p className="mt-2 text-xs font-medium leading-relaxed text-slate-100">
                {item.examples}
              </p>
              <p className="mt-2 border-t border-slate-800 pt-2 text-[11px] text-slate-400">
                {item.purpose}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-slate-100">
          <Database className="h-4 w-4 text-teal-400" />
          11.1 Core Entities ({CORE_ENTITIES.length})
        </h3>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:flex-col">
            {CORE_ENTITIES.map((ent) => (
              <button
                key={ent.entity}
                type="button"
                onClick={() => setSelectedEntity(ent.entity)}
                className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left font-mono text-xs transition ${
                  selectedEntity === ent.entity
                    ? 'border-teal-400 bg-teal-500/15 text-teal-100'
                    : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-teal-500/40'
                }`}
              >
                <span className="font-semibold">{ent.entity}</span>
                <span className="text-[10px] text-slate-500">
                  {ent.fields.split(',').length} fields
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="glass-panel rounded-xl border-l-4 border-l-teal-400 p-5">
              <div className="font-mono text-xs text-teal-300">Entity Schema</div>
              <h4 className="mt-1 font-mono text-xl font-bold text-slate-50">
                {activeEntityObj.entity}
              </h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeEntityObj.fields.split(',').map((f) => (
                  <span
                    key={f.trim()}
                    className="rounded-md border border-teal-500/30 bg-slate-950 px-2.5 py-1 font-mono text-xs text-teal-200"
                  >
                    {f.trim()}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-panel overflow-hidden rounded-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-800 bg-slate-950/80 text-slate-400 uppercase">
                    <tr>
                      <th className="px-4 py-2 font-medium">Entity</th>
                      <th className="px-4 py-2 font-medium">Key Fields</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {CORE_ENTITIES.map((ent) => (
                      <tr
                        key={ent.entity}
                        onClick={() => setSelectedEntity(ent.entity)}
                        className={`cursor-pointer transition ${
                          selectedEntity === ent.entity ? 'bg-teal-500/10' : 'hover:bg-slate-900/60'
                        }`}
                      >
                        <td className="px-4 py-2 font-mono font-semibold text-teal-200">
                          {ent.entity}
                        </td>
                        <td className="px-4 py-2 font-mono text-[11px] text-slate-300">
                          {ent.fields}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Section 12: Security, Reliability & NFRs */}
      <SectionShell
        id="sec-12"
        number="12"
        title="Security, Reliability and Non-Functional Requirements"
        subtitle="All 15 enterprise security, privacy, resilience, explainability, safety, and accessibility requirements."
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SECURITY_NFRS.map((item) => (
            <div key={item.area} className="glass-panel rounded-xl p-4">
              <div className="flex items-center gap-2 text-cyan-300">
                <Lock className="h-3.5 w-3.5 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wide">{item.area}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-200">{item.requirement}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* Section 13: Metrics, Acceptance Criteria & Test Strategy */}
      <SectionShell
        id="sec-13"
        number="13"
        title="Metrics, Acceptance Criteria and Test Strategy"
        subtitle="Target operational KPIs, 8 mandatory acceptance scenarios, and an 8-part verification and rollout test strategy."
      >
        <div className="glass-panel mb-8 overflow-hidden rounded-2xl">
          <div className="flex items-center gap-2 border-b border-slate-800 px-5 py-3 text-sm font-semibold text-slate-100">
            <Target className="h-4 w-4 text-cyan-400" />
            KPIs & Initial Targets ({METRICS.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 bg-slate-950/80 text-slate-400 uppercase">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Metric</th>
                  <th className="px-4 py-2.5 font-medium">Definition / Measurement</th>
                  <th className="px-4 py-2.5 font-medium">Initial Target to Validate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {METRICS.map((m) => (
                  <tr key={m.metric} className="hover:bg-cyan-500/5">
                    <td className="px-4 py-3 font-semibold text-cyan-200">{m.metric}</td>
                    <td className="px-4 py-3 text-slate-200">{m.definition}</td>
                    <td className="px-4 py-3 font-mono text-[11px] text-emerald-300">{m.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-5">
            <h3 className="mb-3 text-lg font-semibold text-slate-100">
              13.1 Acceptance Scenarios ({ACCEPTANCE_SCENARIOS.length})
            </h3>
            <div className="space-y-2.5">
              {ACCEPTANCE_SCENARIOS.map((sc) => (
                <div
                  key={sc.num}
                  className="rounded-lg border border-slate-800 bg-slate-950/65 p-3 text-xs leading-relaxed text-slate-200"
                >
                  <span className="mr-2 font-mono font-semibold text-cyan-300">
                    S{sc.num} <span className="text-[10px] text-slate-500">(PRD #{sc.prdNumber})</span>
                  </span>
                  {sc.text}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <h3 className="mb-3 text-lg font-semibold text-slate-100">
              13.2 Test Strategy ({TEST_STRATEGY.length})
            </h3>
            <ul className="space-y-2.5">
              {TEST_STRATEGY.map((t, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-slate-950/65 p-3 text-xs leading-relaxed text-slate-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-teal-500/20 font-mono text-[10px] font-bold text-teal-300">
                    {idx + 1}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionShell>

      {/* Section 14: Delivery Roadmap, Risks & Open Decisions */}
      <SectionShell
        id="sec-14"
        number="14"
        title="Delivery Roadmap, Risks and Open Decisions"
        subtitle="Five phased milestones from foundations to enterprise scale, 9 key risks with mitigations, and 8 open decisions for product and architecture review."
      >
        {/* Interactive Roadmap Timeline */}
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {ROADMAP_PHASES.map((rp, idx) => {
            const active = idx === selectedPhaseIdx;
            return (
              <button
                key={rp.phase}
                type="button"
                onClick={() => setSelectedPhaseIdx(idx)}
                className={`rounded-xl border p-4 text-left transition ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]'
                    : 'border-slate-800 bg-slate-950/60 hover:border-cyan-500/40'
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-300">
                  <GitBranch className="h-3.5 w-3.5" />
                  {rp.short}
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-50">
                  {rp.phase.split('—')[1]?.trim() ?? rp.phase}
                </div>
              </button>
            );
          })}
        </div>

        <div className="glass-panel mb-8 rounded-xl border-l-4 border-l-cyan-400 p-5">
          <div className="text-lg font-bold text-slate-50">
            {ROADMAP_PHASES[selectedPhaseIdx].phase}
          </div>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="font-mono text-[10px] uppercase text-slate-400">Capability</div>
              <p className="mt-1 text-sm text-slate-200">
                {ROADMAP_PHASES[selectedPhaseIdx].capability}
              </p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase text-emerald-400">Exit Criteria</div>
              <p className="mt-1 text-sm text-emerald-100">
                {ROADMAP_PHASES[selectedPhaseIdx].exitCriteria}
              </p>
            </div>
          </div>
        </div>

        {/* 14.1 Risks & 14.2 Open Decisions */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-5 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-amber-400" />
                <h3 className="text-lg font-semibold text-slate-100">
                  14.1 Key Risks and Mitigations
                </h3>
              </div>
              <div className="relative w-full sm:w-52">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={riskQuery}
                  onChange={(e) => setRiskQuery(e.target.value)}
                  placeholder="Filter risks..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/80 py-1 pl-8 pr-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
            <div className="space-y-2.5">
              {filteredRisks.map((item) => (
                <div
                  key={item.risk}
                  className="rounded-lg border border-slate-800 bg-slate-950/65 p-3 text-xs"
                >
                  <div className="font-semibold text-amber-200">{item.risk}</div>
                  <p className="mt-1 leading-relaxed text-slate-300">{item.mitigation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-slate-100">
                14.2 Open Decisions
              </h3>
              <span className="font-mono text-[11px] text-slate-400">
                {reviewedDecisions.length}/{OPEN_DECISIONS.length} noted
              </span>
            </div>
            <p className="mb-3 text-xs text-slate-400">
              For product / architecture review. Click to mark as reviewed during your walkthrough.
            </p>
            <div className="space-y-2">
              {OPEN_DECISIONS.map((d, idx) => {
                const checked = reviewedDecisions.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleDecision(idx)}
                    className={`flex w-full items-start gap-2.5 rounded-lg border p-2.5 text-left text-xs transition ${
                      checked
                        ? 'border-cyan-400/45 bg-cyan-500/12 text-cyan-100'
                        : 'border-slate-800 bg-slate-950/65 text-slate-200 hover:border-cyan-500/35'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    )}
                    <span>{d}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Appendices A & B */}
      <SectionShell
        id="appendices"
        number="AB"
        title="Appendices A & B — Product Identity & Definition"
        subtitle="Brand direction, logo symbolism, canonical product definition, core operational loop, and success statement."
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6">
            <div className="font-mono text-xs uppercase text-cyan-300">Appendix A</div>
            <h3 className="mt-1 text-xl font-bold text-slate-50">Product Identity</h3>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
              <img
                src="/logo.png"
                alt="INCIDENTA AI logo"
                className="h-28 w-28 shrink-0 rounded-2xl border border-cyan-500/30 bg-slate-950 object-cover shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]"
              />
              <dl className="space-y-2 text-xs">
                <div>
                  <dt className="font-mono uppercase text-slate-400">Product name</dt>
                  <dd className="text-sm font-bold text-slate-50">{APPENDIX_A.productName}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase text-slate-400">Tagline</dt>
                  <dd className="font-medium text-cyan-300">{APPENDIX_A.tagline}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-5 space-y-3 text-xs leading-relaxed text-slate-300">
              <div>
                <span className="font-semibold text-slate-100">Brand direction: </span>
                {APPENDIX_A.brandDirection}
              </div>
              <div>
                <span className="font-semibold text-slate-100">Logo concept: </span>
                {APPENDIX_A.logoConcept}
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <div className="font-mono text-xs uppercase text-teal-300">Appendix B</div>
            <h3 className="mt-1 text-xl font-bold text-slate-50">Product Definition</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">{APPENDIX_B.definition}</p>

            <div className="mt-4">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Core Loop (12 Stages)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {APPENDIX_B.coreLoop.map((step, i) => (
                  <span
                    key={step}
                    className="inline-flex items-center gap-1 rounded-md border border-cyan-500/25 bg-slate-950/80 px-2 py-1 font-mono text-[11px] text-cyan-200"
                  >
                    <span className="text-slate-500">{i + 1}.</span>
                    {step}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-4 text-xs leading-relaxed text-emerald-100">
              {APPENDIX_B.successStatement}
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
