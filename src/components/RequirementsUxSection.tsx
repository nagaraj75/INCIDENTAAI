import { useMemo, useState } from 'react';
import { LayoutDashboard, Search } from 'lucide-react';
import {
  AUTONOMY_STATES,
  EXPERIENCE_PRINCIPLES,
  FUNCTIONAL_REQUIREMENTS,
  UX_SCREENS,
  WIREFRAME_ZONES,
} from '../data/prdData';
import { SectionShell } from './SectionShell';

export function RequirementsUxSection() {
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | 'P0' | 'P1'>('ALL');
  const [frQuery, setFrQuery] = useState('');
  const [activeZone, setActiveZone] = useState<string>('center');

  const filteredFrs = useMemo(() => {
    return FUNCTIONAL_REQUIREMENTS.filter((fr) => {
      const pOk = priorityFilter === 'ALL' || fr.priority === priorityFilter;
      const q = frQuery.trim().toLowerCase();
      const qOk =
        !q ||
        fr.id.toLowerCase().includes(q) ||
        fr.requirement.toLowerCase().includes(q) ||
        fr.evidence.toLowerCase().includes(q);
      return pOk && qOk;
    });
  }, [priorityFilter, frQuery]);

  const p0Count = FUNCTIONAL_REQUIREMENTS.filter((f) => f.priority === 'P0').length;
  const p1Count = FUNCTIONAL_REQUIREMENTS.filter((f) => f.priority === 'P1').length;
  const selectedZone = WIREFRAME_ZONES.find((z) => z.id === activeZone) ?? WIREFRAME_ZONES[0];

  return (
    <>
      <SectionShell
        id="sec-9"
        number="09"
        title="Functional Requirements"
        subtitle="Complete registry of all 20 functional requirements (FR-01 to FR-20) with priority tier and acceptance evidence."
      >
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['ALL', `All (${FUNCTIONAL_REQUIREMENTS.length})`],
                ['P0', `P0 Core (${p0Count})`],
                ['P1', `P1 Enterprise (${p1Count})`],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setPriorityFilter(val)}
                className={`rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                  priorityFilter === val
                    ? val === 'P0'
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      : val === 'P1'
                        ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                        : 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                    : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-500/40'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={frQuery}
              onChange={(e) => setFrQuery(e.target.value)}
              placeholder="Search FR ID, requirement..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950/80 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="glass-panel overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 bg-slate-950/80 text-slate-400 uppercase">
                <tr>
                  <th className="w-24 px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Requirement</th>
                  <th className="w-20 px-4 py-3 font-medium">Priority</th>
                  <th className="px-4 py-3 font-medium">Acceptance Evidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filteredFrs.map((fr) => (
                  <tr key={fr.id} className="transition hover:bg-cyan-500/5">
                    <td className="px-4 py-3 font-mono font-semibold text-cyan-300">{fr.id}</td>
                    <td className="px-4 py-3 text-slate-100">{fr.requirement}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold ${
                          fr.priority === 'P0'
                            ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                            : 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                        }`}
                      >
                        {fr.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{fr.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        id="sec-10"
        number="10"
        title="UX, Screens and Dashboard"
        subtitle="Incident-first experience principles, visible autonomy states, all 10 application screens, and the interactive Incident Command Center wireframe concept."
      >
        {/* 10.1 Experience Principles & Autonomy States */}
        <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-5 lg:col-span-8">
            <h3 className="mb-3 text-lg font-semibold text-slate-100">10.1 Experience Principles</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {EXPERIENCE_PRINCIPLES.map((p, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-panel rounded-2xl p-5 lg:col-span-4">
            <h4 className="mb-3 text-sm font-semibold text-slate-100">
              Visible Autonomy States
            </h4>
            <div className="flex flex-wrap gap-2">
              {AUTONOMY_STATES.map((state) => (
                <span
                  key={state}
                  className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${
                    state === 'Rolled Back' || state === 'Escalated'
                      ? 'border-rose-400/35 bg-rose-500/12 text-rose-200'
                      : state === 'Awaiting Approval'
                        ? 'border-amber-400/35 bg-amber-500/12 text-amber-200'
                        : state === 'Verifying'
                          ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200'
                          : 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200'
                  }`}
                >
                  {state}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 10 Screens Table */}
        <div className="glass-panel mb-8 overflow-hidden rounded-2xl">
          <div className="border-b border-slate-800 px-5 py-3 text-sm font-semibold text-slate-100">
            Core Product Screens ({UX_SCREENS.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 bg-slate-950/80 text-slate-400 uppercase">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Screen</th>
                  <th className="px-4 py-2.5 font-medium">Core Content</th>
                  <th className="px-4 py-2.5 font-medium">Key Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {UX_SCREENS.map((s) => (
                  <tr key={s.screen} className="hover:bg-cyan-500/5">
                    <td className="px-4 py-3 font-semibold text-cyan-200">{s.screen}</td>
                    <td className="px-4 py-3 text-slate-200">{s.content}</td>
                    <td className="px-4 py-3 text-slate-300">{s.actions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 10.2 Interactive Incident Command Center Wireframe Concept */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4 text-cyan-400" />
              <h3 className="text-lg font-semibold text-slate-100">
                10.2 Incident Command Center Wireframe Concept
              </h3>
            </div>
            <span className="text-xs text-slate-400">Click any wireframe zone to inspect</span>
          </div>

          <div className="space-y-3 rounded-xl border border-slate-800 bg-[#030712] p-3.5">
            {/* Header Zone */}
            <button
              type="button"
              onClick={() => setActiveZone('header')}
              className={`w-full rounded-lg border px-4 py-3 text-left transition ${
                activeZone === 'header'
                  ? 'border-cyan-400 bg-cyan-500/15'
                  : 'border-slate-700 bg-slate-900/70 hover:border-cyan-500/40'
              }`}
            >
              <div className="font-mono text-[10px] uppercase text-cyan-400">Header</div>
              <div className="mt-1 font-mono text-xs text-slate-200">
                Incident ID | Severity | Service | Environment | Duration | Autonomy State
              </div>
            </button>

            {/* 3-Column Body */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <button
                type="button"
                onClick={() => setActiveZone('left')}
                className={`rounded-lg border p-4 text-left transition md:col-span-3 ${
                  activeZone === 'left'
                    ? 'border-cyan-400 bg-cyan-500/15'
                    : 'border-slate-700 bg-slate-900/60 hover:border-cyan-500/40'
                }`}
              >
                <div className="font-mono text-[10px] uppercase text-teal-400">Left Rail</div>
                <p className="mt-2 text-xs text-slate-200">
                  Incident timeline and correlated alerts.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveZone('center')}
                className={`min-h-[120px] rounded-lg border p-4 text-left transition md:col-span-6 ${
                  activeZone === 'center'
                    ? 'border-cyan-400 bg-cyan-500/15'
                    : 'border-slate-700 bg-slate-900/60 hover:border-cyan-500/40'
                }`}
              >
                <div className="font-mono text-[10px] uppercase text-cyan-300">Center</div>
                <p className="mt-2 text-xs text-slate-200">
                  Ranked root-cause hypotheses and causal graph.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveZone('right')}
                className={`rounded-lg border p-4 text-left transition md:col-span-3 ${
                  activeZone === 'right'
                    ? 'border-cyan-400 bg-cyan-500/15'
                    : 'border-slate-700 bg-slate-900/60 hover:border-cyan-500/40'
                }`}
              >
                <div className="font-mono text-[10px] uppercase text-amber-300">Right Rail</div>
                <p className="mt-2 text-xs text-slate-200">
                  Dynamic agent roster, confidence, verification verdict and next-step recommendations.
                </p>
              </button>
            </div>

            {/* Bottom Panel */}
            <button
              type="button"
              onClick={() => setActiveZone('bottom')}
              className={`w-full rounded-lg border px-4 py-3 text-left transition ${
                activeZone === 'bottom'
                  ? 'border-cyan-400 bg-cyan-500/15'
                  : 'border-slate-700 bg-slate-900/70 hover:border-cyan-500/40'
              }`}
            >
              <div className="font-mono text-[10px] uppercase text-emerald-400">Bottom Panel</div>
              <p className="mt-1 text-xs text-slate-200">
                Evidence links, remediation plan, approval history and live execution/rollback status.
              </p>
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
            <span className="rounded bg-cyan-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
              {selectedZone.label}
            </span>
            <span>{selectedZone.detail}</span>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
