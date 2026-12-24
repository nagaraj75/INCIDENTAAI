import { useState } from 'react';
import { AlertTriangle, CheckSquare, ShieldCheck, Square } from 'lucide-react';
import {
  AUTONOMY_CLASSES,
  ESCALATION_TRIGGERS,
  RISK_SCORE_INPUTS,
  RISK_SCORE_NOTE,
  SAFETY_GATES,
} from '../data/prdData';
import { SectionShell } from './SectionShell';

const TONE_CLASSES = {
  emerald: {
    border: 'border-emerald-400/45',
    bg: 'bg-emerald-500/12',
    badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
    dot: 'bg-emerald-400',
  },
  cyan: {
    border: 'border-cyan-400/45',
    bg: 'bg-cyan-500/12',
    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
    dot: 'bg-cyan-400',
  },
  amber: {
    border: 'border-amber-400/45',
    bg: 'bg-amber-500/12',
    badge: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
    dot: 'bg-amber-400',
  },
  orange: {
    border: 'border-orange-400/45',
    bg: 'bg-orange-500/12',
    badge: 'bg-orange-500/20 text-orange-200 border-orange-400/40',
    dot: 'bg-orange-400',
  },
  rose: {
    border: 'border-rose-400/45',
    bg: 'bg-rose-500/12',
    badge: 'bg-rose-500/20 text-rose-200 border-rose-400/40',
    dot: 'bg-rose-400',
  },
};

export function SafetyGovernanceSection() {
  const [selectedClass, setSelectedClass] = useState<string>('B');
  const [checkedGates, setCheckedGates] = useState<number[]>([]);
  const [policyVeto, setPolicyVeto] = useState<boolean>(false);
  const [confidence, setConfidence] = useState<number>(85);
  const [blastRadius, setBlastRadius] = useState<'low' | 'moderate' | 'high'>('low');

  const toggleGate = (gate: number) => {
    setCheckedGates((prev) =>
      prev.includes(gate) ? prev.filter((g) => g !== gate) : [...prev, gate]
    );
  };

  const illustrativeOutcome = (() => {
    if (policyVeto) return { label: 'BLOCKED — Policy Veto Overrides Model Confidence', tone: 'rose' as const };
    if (blastRadius === 'high') return { label: 'HUMAN-LED / SUPERVISED (Class D)', tone: 'orange' as const };
    if (blastRadius === 'moderate' || confidence < 75)
      return { label: 'APPROVAL REQUIRED (Class C / Escalate)', tone: 'amber' as const };
    return { label: 'ELIGIBLE FOR POLICY-APPROVED AUTO-EXECUTION (Class B)', tone: 'emerald' as const };
  })();

  const activeAutonomy =
    AUTONOMY_CLASSES.find((c) => c.code === selectedClass) ?? AUTONOMY_CLASSES[0];

  return (
    <SectionShell
      id="sec-8"
      number="08"
      title="Remediation Safety, Risk and Governance"
      subtitle="Bounded autonomy governed by action classes (A–E), explainable risk scoring, 10 mandatory safety gates, and 8 explicit escalation triggers."
    >
      {/* 8.1 Autonomy Classes */}
      <h3 className="mb-3 text-lg font-semibold text-slate-100">8.1 Autonomy Classes</h3>
      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {AUTONOMY_CLASSES.map((c) => {
          const tone = TONE_CLASSES[c.tone];
          const isSelected = c.code === selectedClass;
          return (
            <button
              key={c.code}
              type="button"
              onClick={() => setSelectedClass(c.code)}
              className={`rounded-xl border p-4 text-left transition ${
                isSelected
                  ? `${tone.border} ${tone.bg} shadow-lg`
                  : 'border-slate-800 bg-slate-950/60 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`inline-block h-2.5 w-2.5 rounded-full ${tone.dot}`} />
                <span className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${tone.badge}`}>
                  Class {c.code}
                </span>
              </div>
              <div className="mt-2.5 text-sm font-bold text-slate-50">{c.name.slice(4)}</div>
              <p className="mt-1 text-[11px] leading-snug text-slate-300">{c.mode}</p>
            </button>
          );
        })}
      </div>

      <div className={`glass-panel mb-8 rounded-xl border ${TONE_CLASSES[activeAutonomy.tone].border} p-5`}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <div className="font-mono text-[10px] uppercase text-slate-400">Examples</div>
            <p className="mt-1 text-sm text-slate-100">{activeAutonomy.examples}</p>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase text-slate-400">Required Controls</div>
            <p className="mt-1 text-sm text-slate-100">{activeAutonomy.controls}</p>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase text-slate-400">Execution Mode</div>
            <p className="mt-1 text-sm font-semibold text-slate-50">{activeAutonomy.mode}</p>
          </div>
        </div>
      </div>

      {/* 8.2 Risk Score Inputs + Illustrative Interactive Gate Demo */}
      <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="glass-panel rounded-2xl p-5 lg:col-span-7">
          <h3 className="text-lg font-semibold text-slate-100">8.2 Risk Score Inputs</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {RISK_SCORE_INPUTS.map((input, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{input}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100">
            {RISK_SCORE_NOTE}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 lg:col-span-5">
          <div className="mb-1 flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-100">Conceptual Policy Gate Sandbox</h4>
            <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400">
              Illustrative
            </span>
          </div>
          <p className="mb-4 text-xs text-slate-400">
            Demonstrates the PRD rule that a policy veto always overrides model confidence.
          </p>

          <div className="space-y-4 text-xs">
            <div>
              <div className="mb-1 flex justify-between text-slate-300">
                <span>Root-cause confidence</span>
                <span className="font-mono text-cyan-300">{confidence}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={confidence}
                onChange={(e) => setConfidence(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="mb-1.5 text-slate-300">Estimated blast radius</div>
              <div className="grid grid-cols-3 gap-2">
                {(['low', 'moderate', 'high'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setBlastRadius(level)}
                    className={`rounded-lg border py-1.5 font-medium capitalize transition ${
                      blastRadius === level
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                        : 'border-slate-700 bg-slate-900/70 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-rose-500/30 bg-rose-500/8 px-3 py-2.5">
              <span className="font-medium text-rose-200">Simulate hard policy veto</span>
              <input
                type="checkbox"
                checked={policyVeto}
                onChange={(e) => setPolicyVeto(e.target.checked)}
                className="h-4 w-4 accent-rose-500"
              />
            </label>

            <div
              className={`rounded-xl border p-3 font-mono text-xs font-semibold ${
                TONE_CLASSES[illustrativeOutcome.tone].border
              } ${TONE_CLASSES[illustrativeOutcome.tone].bg} text-slate-50`}
            >
              {illustrativeOutcome.label}
            </div>
          </div>
        </div>
      </div>

      {/* 8.3 Mandatory Safety Gates & 8.4 Escalation Triggers */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <h3 className="text-lg font-semibold text-slate-100">8.3 Mandatory Safety Gates</h3>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              {checkedGates.length}/{SAFETY_GATES.length} reviewed
            </span>
          </div>
          <div className="space-y-2">
            {SAFETY_GATES.map((g) => {
              const checked = checkedGates.includes(g.gate);
              return (
                <button
                  key={g.gate}
                  type="button"
                  onClick={() => toggleGate(g.gate)}
                  className={`flex w-full items-start gap-2.5 rounded-lg border p-2.5 text-left text-xs transition ${
                    checked
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
                      : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-cyan-500/30'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  )}
                  <span>
                    <strong className="font-mono text-cyan-300">Gate {g.gate}</strong>{' '}
                    <span className="text-[10px] text-slate-500">(PRD #{g.prdNumber})</span>:{' '}
                    {g.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            <h3 className="text-lg font-semibold text-slate-100">8.4 Escalation Triggers</h3>
          </div>
          <div className="space-y-2.5">
            {ESCALATION_TRIGGERS.map((trigger, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-lg border border-amber-500/20 bg-amber-500/6 p-3 text-xs leading-relaxed text-slate-200"
              >
                <span className="font-mono text-[10px] font-bold text-amber-400">
                  E{idx + 1}
                </span>
                <span>{trigger}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
