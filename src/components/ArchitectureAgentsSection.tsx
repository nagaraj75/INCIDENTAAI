import { useMemo, useState } from 'react';
import { Bot, Layers, Search } from 'lucide-react';
import {
  AGENT_CATALOG,
  type AgentCategory,
  ARCHITECTURE_LAYERS,
  ARCHITECTURE_SUMMARY,
} from '../data/prdData';
import { SectionShell } from './SectionShell';

const AGENT_CATEGORIES: ('All' | AgentCategory)[] = [
  'All',
  'Orchestration',
  'Investigation',
  'Reasoning',
  'Safety & Action',
  'Recovery & Learning',
];

const CATEGORY_BADGE: Record<AgentCategory, string> = {
  Orchestration: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  Investigation: 'border-teal-400/35 bg-teal-500/15 text-teal-200',
  Reasoning: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
  'Safety & Action': 'border-amber-400/35 bg-amber-500/15 text-amber-200',
  'Recovery & Learning': 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
};

export function ArchitectureAgentsSection() {
  const [selectedLayerIdx, setSelectedLayerIdx] = useState<number>(0);
  const [agentCategory, setAgentCategory] = useState<'All' | AgentCategory>('All');
  const [agentQuery, setAgentQuery] = useState('');

  const filteredAgents = useMemo(() => {
    return AGENT_CATALOG.filter((a) => {
      const catOk = agentCategory === 'All' || a.category === agentCategory;
      const q = agentQuery.trim().toLowerCase();
      const qOk =
        !q ||
        a.agent.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q) ||
        a.outputs.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [agentCategory, agentQuery]);

  return (
    <>
      <SectionShell
        id="sec-6"
        number="06"
        title="Multi-Agent Architecture"
        subtitle="Eight logical layers separate signal ingestion, coherent incident context, orchestration, agent reasoning, policy enforcement, isolated execution, and governance."
      >
        <p className="glass-panel mb-6 rounded-xl p-5 text-sm leading-relaxed text-slate-300">
          {ARCHITECTURE_SUMMARY}
        </p>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Interactive Stack */}
          <div className="flex flex-col gap-2 lg:col-span-5">
            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const active = idx === selectedLayerIdx;
              return (
                <button
                  key={layer.layer}
                  type="button"
                  onClick={() => setSelectedLayerIdx(idx)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-100 shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]'
                      : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-cyan-500/35'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-cyan-400">L{idx + 1}</span>
                    <span className="text-sm font-semibold">{layer.layer}</span>
                  </div>
                  <Layers className="h-4 w-4 text-slate-500" />
                </button>
              );
            })}
          </div>

          {/* Complete Layer Table / Active Spotlight */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="glass-panel rounded-xl border-l-4 border-l-cyan-400 p-5">
              <div className="font-mono text-xs text-cyan-300 uppercase">
                Layer {selectedLayerIdx + 1} of {ARCHITECTURE_LAYERS.length}
              </div>
              <h3 className="mt-1 text-xl font-bold text-slate-50">
                {ARCHITECTURE_LAYERS[selectedLayerIdx].layer}
              </h3>
              <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
                  <dt className="font-mono text-[10px] uppercase text-slate-400">Components</dt>
                  <dd className="mt-1 text-sm text-slate-100">
                    {ARCHITECTURE_LAYERS[selectedLayerIdx].components}
                  </dd>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
                  <dt className="font-mono text-[10px] uppercase text-slate-400">Responsibility</dt>
                  <dd className="mt-1 text-sm text-slate-100">
                    {ARCHITECTURE_LAYERS[selectedLayerIdx].responsibility}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="glass-panel overflow-hidden rounded-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-800 bg-slate-950/80 text-slate-400 uppercase">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Layer</th>
                      <th className="px-4 py-2.5 font-medium">Components</th>
                      <th className="px-4 py-2.5 font-medium">Responsibility</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {ARCHITECTURE_LAYERS.map((layer, idx) => (
                      <tr
                        key={layer.layer}
                        onClick={() => setSelectedLayerIdx(idx)}
                        className={`cursor-pointer transition ${
                          idx === selectedLayerIdx ? 'bg-cyan-500/10' : 'hover:bg-slate-900/60'
                        }`}
                      >
                        <td className="px-4 py-2.5 font-semibold text-slate-100">{layer.layer}</td>
                        <td className="px-4 py-2.5 text-slate-300">{layer.components}</td>
                        <td className="px-4 py-2.5 text-slate-300">{layer.responsibility}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell
        id="sec-7"
        number="07"
        title="Agent Catalog and Responsibilities"
        subtitle="All 17 specialized agents defined in the PRD, with their primary roles, outputs, and explicit guardrails."
      >
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {AGENT_CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? AGENT_CATALOG.length
                  : AGENT_CATALOG.filter((a) => a.category === cat).length;
              const active = agentCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setAgentCategory(cat)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-500/40'
                  }`}
                >
                  {cat} <span className="ml-1 font-mono text-[10px] opacity-80">{count}</span>
                </button>
              );
            })}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={agentQuery}
              onChange={(e) => setAgentQuery(e.target.value)}
              placeholder="Filter agents..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950/80 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {filteredAgents.map((item) => (
            <div
              key={item.agent}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-xl p-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4 shrink-0 text-cyan-400" />
                    <h3 className="text-sm font-bold text-slate-50">{item.agent}</h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${CATEGORY_BADGE[item.category]}`}
                  >
                    {item.category}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  <span className="font-semibold text-slate-400">Primary Role: </span>
                  {item.role}
                </p>
              </div>
              <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/65 p-2.5 text-xs leading-relaxed text-cyan-100/90">
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                  Outputs / Guardrails
                </span>
                <p className="mt-1">{item.outputs}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-8 text-center text-sm text-slate-400">
            No agents match "{agentQuery}". Try clearing the search filter.
          </div>
        )}
      </SectionShell>
    </>
  );
}
