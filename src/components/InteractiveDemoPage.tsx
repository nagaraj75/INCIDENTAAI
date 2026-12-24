import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldBan,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  AGENT_CATALOG,
  INVESTIGATION_PIPELINE,
  LIFECYCLE_DIAGRAM,
  REMEDIATION_PIPELINE,
  WORKFLOW_STEPS,
} from '../data/prdData';
import {
  type AgentStatus,
  DEMO_SCENARIOS,
  type DemoScenario,
} from '../data/demoScenarios';

const STATE_BADGE: Record<string, string> = {
  Investigating: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
  'Awaiting Approval': 'border-amber-400/50 bg-amber-500/20 text-amber-200',
  Validating: 'border-teal-400/45 bg-teal-500/15 text-teal-200',
  Executing: 'border-sky-400/45 bg-sky-500/15 text-sky-200',
  Verifying: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
  'Rolled Back': 'border-orange-400/50 bg-orange-500/20 text-orange-200',
  Escalated: 'border-rose-400/50 bg-rose-500/20 text-rose-200',
};

const AUDIT_BADGE: Record<string, string> = {
  PASS: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35',
  HOLD: 'bg-amber-500/20 text-amber-300 border-amber-400/35',
  WARN: 'bg-orange-500/20 text-orange-300 border-orange-400/35',
  BLOCK: 'bg-rose-500/20 text-rose-300 border-rose-400/35',
  ROLLBACK: 'bg-rose-500/20 text-rose-300 border-rose-400/35',
};

const AGENT_STATUS_STYLES: Record<AgentStatus, { pill: string; card: string; label: string }> = {
  standby: {
    pill: 'bg-slate-800 text-slate-400',
    card: 'border-slate-800/80 bg-slate-950/50',
    label: 'Standby',
  },
  active: {
    pill: 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/50',
    card: 'border-cyan-400 bg-cyan-500/12 shadow-[0_0_18px_-6px_rgba(34,211,238,0.5)]',
    label: 'Active',
  },
  done: {
    pill: 'bg-emerald-500/20 text-emerald-300',
    card: 'border-emerald-500/30 bg-emerald-500/5',
    label: 'Complete',
  },
  veto: {
    pill: 'bg-rose-500/25 text-rose-200 border border-rose-400/50',
    card: 'border-rose-400 bg-rose-500/12',
    label: 'Veto / Alert',
  },
  escalated: {
    pill: 'bg-amber-500/25 text-amber-200 border border-amber-400/50',
    card: 'border-amber-400 bg-amber-500/12',
    label: 'Escalated',
  },
  skipped: {
    pill: 'bg-slate-900 text-slate-500 border border-slate-800',
    card: 'border-slate-800/50 bg-slate-950/30 opacity-60',
    label: 'Skipped',
  },
};

export function InteractiveDemoPage() {
  const [scenarioId, setScenarioId] = useState<string>(DEMO_SCENARIOS[0].id);
  const [stepIdx, setStepIdx] = useState<number>(0); // 0..13
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [approvalDecision, setApprovalDecision] = useState<'none' | 'approved' | 'rejected'>('none');

  const scenario: DemoScenario = useMemo(
    () => DEMO_SCENARIOS.find((s) => s.id === scenarioId) ?? DEMO_SCENARIOS[0],
    [scenarioId]
  );

  const currentStep = scenario.steps[stepIdx] ?? scenario.steps[0];
  const workflowMeta = WORKFLOW_STEPS[stepIdx] ?? WORKFLOW_STEPS[0];
  const waitingForUserApproval =
    Boolean(currentStep.requiresApproval) && approvalDecision === 'none';

  // Reset when changing scenario
  const selectScenario = (id: string) => {
    setScenarioId(id);
    setStepIdx(0);
    setIsPlaying(false);
    setApprovalDecision('none');
  };

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    if (waitingForUserApproval) {
      setIsPlaying(false);
      return;
    }
    if (stepIdx >= scenario.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(
      () => setStepIdx((i) => Math.min(scenario.steps.length - 1, i + 1)),
      speed === 2 ? 1200 : 2200
    );
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, speed, scenario.steps.length, waitingForUserApproval]);

  // Compute live status for ALL 17 agents
  const agentStatuses = useMemo(() => {
    const map: Record<string, { status: AgentStatus; note: string }> = {};
    for (const entry of AGENT_CATALOG) {
      if (scenario.skippedAgents.includes(entry.agent)) {
        map[entry.agent] = { status: 'skipped', note: 'Not required for this incident context.' };
        continue;
      }
      let status: AgentStatus = 'standby';
      let note = 'Awaiting coordinator task assignment.';
      for (let i = 0; i <= stepIdx; i++) {
        const st = scenario.steps[i];
        if (st.agentNote?.[entry.agent]) note = st.agentNote[entry.agent];
        if (st.vetoAgents?.includes(entry.agent)) {
          status = i === stepIdx ? 'veto' : 'done';
        } else if (st.escalatedAgents?.includes(entry.agent)) {
          status = i === stepIdx ? 'escalated' : 'done';
        } else if (st.activeAgents.includes(entry.agent)) {
          status = i === stepIdx ? 'active' : 'done';
        }
      }
      map[entry.agent] = { status, note };
    }
    return map;
  }, [scenario, stepIdx]);

  const auditTrail = useMemo(
    () => scenario.steps.slice(0, stepIdx + 1).map((s) => ({ step: s.step, ...s.auditEvent })),
    [scenario, stepIdx]
  );

  const activeCount = Object.values(agentStatuses).filter((a) =>
    ['active', 'veto', 'escalated'].includes(a.status)
  ).length;
  const doneCount = Object.values(agentStatuses).filter((a) => a.status === 'done').length;

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/12 px-3 py-0.5 font-mono text-[11px] font-semibold text-cyan-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Concept Simulation
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
              Live Multi-Agent Flow &amp; Pipeline Demo
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-300">
              Play through 4 realistic incident scenarios mapped directly to PRD Acceptance Scenarios (#25, #26, #27/#28, #30/#32). Watch all <strong>14 workflow steps</strong>, <strong>3 pipelines</strong>, and <strong>all 17 agents</strong> coordinate in real time — including human approval gates, verifier vetoes, auto-rollback, and prompt-injection defense.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/75 px-3 py-2 text-center">
              <div className="font-mono text-lg font-bold text-cyan-300">{stepIdx + 1}/14</div>
              <div className="text-[10px] text-slate-400">Workflow Step</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/75 px-3 py-2 text-center">
              <div className="font-mono text-lg font-bold text-teal-300">{activeCount}</div>
              <div className="text-[10px] text-slate-400">Active Now</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/75 px-3 py-2 text-center">
              <div className="font-mono text-lg font-bold text-emerald-300">{doneCount}</div>
              <div className="text-[10px] text-slate-400">Completed</div>
            </div>
          </div>
        </div>

        {/* Scenario Switcher */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
          {DEMO_SCENARIOS.map((sc) => {
            const active = sc.id === scenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => selectScenario(sc.id)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]'
                    : 'border-slate-800 bg-slate-950/60 hover:border-cyan-500/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-cyan-300">
                    {sc.prdRef}
                  </span>
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      sc.autonomyClass === 'E'
                        ? 'border-rose-400/40 bg-rose-500/15 text-rose-200'
                        : sc.autonomyClass === 'D'
                          ? 'border-orange-400/40 bg-orange-500/15 text-orange-200'
                          : sc.autonomyClass === 'C'
                            ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                            : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                    }`}
                  >
                    Class {sc.autonomyClass}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-slate-100">{sc.shortTitle}</div>
                <div className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">{sc.service}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Incident Command Header + Playback Controls */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded bg-rose-500/20 px-2 py-0.5 font-mono font-bold text-rose-300 border border-rose-400/35">
              {scenario.severity}
            </span>
            <span className="font-mono font-semibold text-slate-100">{scenario.service}</span>
            <span className="text-slate-600">|</span>
            <span className="font-mono text-slate-400">{scenario.environment}</span>
            <span className="text-slate-600">|</span>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                STATE_BADGE[currentStep.autonomyState] ?? STATE_BADGE.Investigating
              }`}
            >
              {currentStep.autonomyState}
            </span>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setStepIdx(0);
                setIsPlaying(false);
                setApprovalDecision('none');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              disabled={stepIdx <= 0}
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((i) => Math.max(0, i - 1));
              }}
              className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-200 hover:border-cyan-400 disabled:opacity-40"
              aria-label="Previous step"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (waitingForUserApproval) return;
                if (stepIdx >= scenario.steps.length - 1) {
                  setStepIdx(0);
                  setApprovalDecision('none');
                  setIsPlaying(true);
                } else {
                  setIsPlaying((p) => !p);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause' : stepIdx >= 13 ? 'Replay' : 'Play Simulation'}
            </button>
            <button
              type="button"
              disabled={stepIdx >= 13 || waitingForUserApproval}
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((i) => Math.min(13, i + 1));
              }}
              className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-200 hover:border-cyan-400 disabled:opacity-40"
              aria-label="Next step"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
              className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/20"
            >
              {speed}x
            </button>
          </div>
        </div>

        {/* Step Scrubber (1–14) */}
        <div className="mt-4 grid grid-cols-7 gap-1.5 sm:grid-cols-14">
          {scenario.steps.map((s, idx) => {
            const isCurr = idx === stepIdx;
            const isPast = idx < stepIdx;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(idx);
                }}
                title={`Step ${s.step}: ${WORKFLOW_STEPS[idx].name}`}
                className={`flex flex-col items-center rounded-md border py-1.5 font-mono text-[10px] font-semibold transition ${
                  isCurr
                    ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                    : isPast
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                      : 'border-slate-800 bg-slate-950/70 text-slate-500 hover:border-cyan-500/40 hover:text-slate-200'
                }`}
              >
                {s.step}
              </button>
            );
          })}
        </div>

        {/* Current Step Narrative */}
        <div className="mt-4 rounded-xl border-l-4 border-l-cyan-400 bg-slate-950/80 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-cyan-300">
              Step {currentStep.step}: {workflowMeta.name}
            </span>
            <span className="text-slate-600">—</span>
            <span className="text-sm font-bold text-slate-50">{currentStep.headline}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {currentStep.summary}
          </p>

          {/* Interactive Human Approval Gate */}
          {waitingForUserApproval && (
            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-amber-400/50 bg-amber-500/12 p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5 text-xs text-amber-100">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div>
                  <div className="font-bold text-amber-200">
                    Human Approval Gate Required (Class C Policy)
                  </div>
                  <p className="mt-0.5 text-amber-100/90">
                    Simulation paused until you approve the bounded rollback or reject and escalate.
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setApprovalDecision('approved');
                    setStepIdx((i) => Math.min(13, i + 1));
                    setIsPlaying(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Approve Plan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setApprovalDecision('rejected');
                    setIsPlaying(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/50 bg-rose-500/20 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/30"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  Reject &amp; Escalate
                </button>
              </div>
            </div>
          )}

          {approvalDecision === 'rejected' && (
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-500/12 px-3 py-2 text-xs text-rose-200">
              <ShieldBan className="h-4 w-4 shrink-0" />
              <span>
                You rejected the action plan. Autonomous execution halted safely and escalated to Incident Commander. Click Reset to replay.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Synchronized 3 Pipelines */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">
            Pipeline 1 — Incident Lifecycle
          </div>
          <div className="space-y-1.5">
            {LIFECYCLE_DIAGRAM.map((st, idx) => {
              const active = idx === currentStep.activePipelineStage;
              const past = idx < currentStep.activePipelineStage;
              return (
                <div
                  key={st.id}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/18 font-semibold text-cyan-100'
                      : past
                        ? 'border-emerald-500/25 bg-emerald-500/8 text-emerald-200'
                        : 'border-slate-800 bg-slate-950/50 text-slate-500'
                  }`}
                >
                  <span>{st.label}</span>
                  {past ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  ) : active ? (
                    <Activity className="h-3.5 w-3.5 text-cyan-300" />
                  ) : (
                    <ArrowRight className="h-3 w-3 opacity-40" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-teal-300">
            Pipeline 2 — Investigation Team
          </div>
          <div className="space-y-1.5">
            {INVESTIGATION_PIPELINE.map((role, idx) => {
              const active = idx === currentStep.activeInvestigationIdx;
              const past =
                currentStep.activeInvestigationIdx === -1
                  ? stepIdx >= 9
                  : idx < currentStep.activeInvestigationIdx;
              return (
                <div
                  key={role}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition ${
                    active
                      ? 'border-teal-400 bg-teal-500/18 font-semibold text-teal-100'
                      : past
                        ? 'border-emerald-500/25 bg-emerald-500/8 text-emerald-200'
                        : 'border-slate-800 bg-slate-950/50 text-slate-500'
                  }`}
                >
                  <span>{role}</span>
                  {past ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  ) : active ? (
                    <Activity className="h-3.5 w-3.5 text-teal-300" />
                  ) : (
                    <ArrowRight className="h-3 w-3 opacity-40" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-300">
            Pipeline 3 — Safe Remediation
          </div>
          <div className="space-y-1.5">
            {REMEDIATION_PIPELINE.map((stage, idx) => {
              const active = idx === currentStep.activeRemediationIdx;
              const past =
                currentStep.activeRemediationIdx >= 0 && idx < currentStep.activeRemediationIdx;
              const isDanger = idx === 5 && active;
              return (
                <div
                  key={stage}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition ${
                    isDanger
                      ? 'border-rose-400 bg-rose-500/20 font-semibold text-rose-100'
                      : active
                        ? 'border-amber-400 bg-amber-500/18 font-semibold text-amber-100'
                        : past
                          ? 'border-emerald-500/25 bg-emerald-500/8 text-emerald-200'
                          : 'border-slate-800 bg-slate-950/50 text-slate-500'
                  }`}
                >
                  <span>{stage}</span>
                  {past ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  ) : isDanger ? (
                    <AlertTriangle className="h-3.5 w-3.5 text-rose-300" />
                  ) : active ? (
                    <Activity className="h-3.5 w-3.5 text-amber-300" />
                  ) : (
                    <ArrowRight className="h-3 w-3 opacity-40" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ALL 17 Agents Live Matrix */}
      <div className="glass-panel rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-cyan-400" />
            <h2 className="text-lg font-bold text-slate-50">
              All 17 Agents — Live Orchestration Matrix
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Not every incident runs every specialist (PRD §5.2)
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {AGENT_CATALOG.map((agent) => {
            const state = agentStatuses[agent.agent] ?? { status: 'standby', note: '' };
            const style = AGENT_STATUS_STYLES[state.status];
            return (
              <div
                key={agent.agent}
                className={`rounded-xl border p-3 transition ${style.card}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-slate-100">{agent.agent}</span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase ${style.pill}`}>
                    {style.label}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-slate-300">{state.note}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Evidence, Hypotheses, Plan & Audit Trail */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Evidence & Hypotheses */}
        <div className="space-y-5 lg:col-span-7">
          <div className="glass-panel rounded-2xl p-5">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-cyan-300">
              Observed Evidence &amp; Freshness
            </h3>
            <div className="space-y-2">
              {scenario.evidence.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/65 p-3 text-xs"
                >
                  <div>
                    <div className="font-mono text-[10px] text-slate-400">
                      {ev.id} • {ev.source}
                    </div>
                    <p className="mt-1 text-slate-200">{ev.summary}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      ev.freshness === 'Fresh'
                        ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300'
                        : ev.freshness === 'Stale'
                          ? 'border-amber-400/35 bg-amber-500/12 text-amber-300'
                          : 'border-rose-400/35 bg-rose-500/15 text-rose-200'
                    }`}
                  >
                    {ev.freshness}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-teal-300">
              Ranked Root-Cause Hypotheses
            </h3>
            <div className="space-y-3">
              {scenario.hypotheses.map((h) => (
                <div
                  key={h.rank}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-bold text-cyan-300">
                      H{h.rank} • {h.status}
                    </span>
                    <span className="font-mono font-bold text-slate-100">{h.confidence}% confidence</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-50">{h.statement}</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        h.confidence >= 80
                          ? 'bg-emerald-400'
                          : h.confidence >= 45
                            ? 'bg-amber-400'
                            : 'bg-slate-500'
                      }`}
                      style={{ width: `${h.confidence}%` }}
                    />
                  </div>
                  <p className="mt-2 text-slate-300">
                    <strong className="text-emerald-300">Supporting:</strong> {h.supporting}
                  </p>
                  <p className="mt-1 text-slate-400">
                    <strong className="text-amber-300">Counter:</strong> {h.counter}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Remediation Plan + Live Audit Trail */}
        <div className="space-y-5 lg:col-span-5">
          <div className="glass-panel rounded-2xl p-5">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-amber-300">
              Proposed Remediation Plan
            </h3>
            <dl className="space-y-2.5 text-xs">
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">Option</dt>
                <dd className="mt-0.5 font-semibold text-slate-100">{scenario.remediationPlan.option}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">Risk Class</dt>
                <dd className="mt-0.5 text-slate-200">{scenario.remediationPlan.riskScore}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">Blast Radius</dt>
                <dd className="mt-0.5 text-slate-200">{scenario.remediationPlan.blastRadius}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">Validation</dt>
                <dd className="mt-0.5 text-slate-200">{scenario.remediationPlan.validation}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase text-slate-400">Rollback Path</dt>
                <dd className="mt-0.5 text-emerald-200">{scenario.remediationPlan.rollback}</dd>
              </div>
            </dl>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-cyan-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                  Simulated Audit Trail
                </h3>
              </div>
              <span className="font-mono text-[10px] text-slate-400">
                {auditTrail.length} events
              </span>
            </div>
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {[...auditTrail].reverse().map((ev) => (
                <div
                  key={ev.step}
                  className="rounded-lg border border-slate-800 bg-slate-950/75 p-2.5 text-[11px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-cyan-300">
                      Step {ev.step} • {ev.actor}
                    </span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold ${AUDIT_BADGE[ev.result]}`}
                    >
                      {ev.result}
                    </span>
                  </div>
                  <div className="mt-1 text-slate-200">{ev.action}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-500">{ev.policy}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
