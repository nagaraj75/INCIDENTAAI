import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import {
  INVESTIGATION_PIPELINE,
  INVESTIGATION_PIPELINE_NOTE,
  LIFECYCLE_DIAGRAM,
  REMEDIATION_PIPELINE,
  WORKFLOW_STEPS,
} from '../data/prdData';
import { SectionShell } from './SectionShell';

export function PipelineSection() {
  const [activePhaseId, setActivePhaseId] = useState<number>(1);
  const [activeStep, setActiveStep] = useState<number>(1);

  const selectedPhase =
    LIFECYCLE_DIAGRAM.find((p) => p.id === activePhaseId) ?? LIFECYCLE_DIAGRAM[0];
  const selectedStepObj =
    WORKFLOW_STEPS.find((s) => s.step === activeStep) ?? WORKFLOW_STEPS[0];

  const handlePhaseClick = (phaseId: number, mappedSteps: number[]) => {
    setActivePhaseId(phaseId);
    if (mappedSteps.length > 0) {
      setActiveStep(mappedSteps[0]);
    }
  };

  return (
    <SectionShell
      id="sec-5"
      number="05"
      title="Incident Lifecycle and Workflows"
      subtitle="Explore the 6-stage lifecycle diagram, all 14 end-to-end workflow steps, the dynamic multi-agent investigation team, and the safe autonomous remediation pipeline."
    >
      {/* Diagram 5.0: Incident Lifecycle */}
      <div className="glass-panel mb-8 rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="font-mono text-xs font-semibold tracking-widest text-cyan-300 uppercase">
            Incident Lifecycle (PRD Diagram)
          </div>
          <span className="text-xs text-slate-400">Click a stage to highlight its steps</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {LIFECYCLE_DIAGRAM.map((stage, idx) => {
            const isActive = stage.id === activePhaseId;
            return (
              <div key={stage.id} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => handlePhaseClick(stage.id, stage.mappedSteps)}
                  className={`flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                    isActive
                      ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]'
                      : 'border-cyan-500/20 bg-slate-950/60 hover:border-cyan-400/50 hover:bg-slate-900/70'
                  }`}
                >
                  <span className="font-mono text-[10px] text-cyan-400">
                    Steps {stage.mappedSteps[0]}–{stage.mappedSteps[stage.mappedSteps.length - 1]}
                  </span>
                  <span className="mt-1.5 text-sm font-semibold leading-snug text-slate-100">
                    {stage.label}
                  </span>
                </button>
                {idx < LIFECYCLE_DIAGRAM.length - 1 && (
                  <ArrowRight className="absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-cyan-400/80 lg:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5.1 End-to-End Workflow (all 14 steps) */}
      <div className="mb-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-slate-100">5.1 End-to-End Workflow (14 Steps)</h3>
          <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-200">
            Active Stage: {selectedPhase.label}
          </span>
        </div>

        {/* Highlighted Step Detail Banner */}
        <div className="glass-panel mb-5 flex flex-col gap-3 rounded-xl border-l-4 border-l-cyan-400 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-cyan-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-300">
                Step {selectedStepObj.step} / 14
              </span>
              <span className="text-base font-bold text-slate-50">{selectedStepObj.name}</span>
              <span className="text-xs text-slate-400">• {selectedStepObj.phase}</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-200">{selectedStepObj.detail}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              disabled={activeStep <= 1}
              onClick={() => {
                const next = Math.max(1, activeStep - 1);
                setActiveStep(next);
                const p = LIFECYCLE_DIAGRAM.find((l) => l.mappedSteps.includes(next));
                if (p) setActivePhaseId(p.id);
              }}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeStep >= 14}
              onClick={() => {
                const next = Math.min(14, activeStep + 1);
                setActiveStep(next);
                const p = LIFECYCLE_DIAGRAM.find((l) => l.mappedSteps.includes(next));
                if (p) setActivePhaseId(p.id);
              }}
              className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/25 disabled:opacity-40"
            >
              Next Step
            </button>
          </div>
        </div>

        {/* All 14 Steps Grid (zero data hidden) */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {WORKFLOW_STEPS.map((item) => {
            const isSelected = item.step === activeStep;
            const inActivePhase = selectedPhase.mappedSteps.includes(item.step);
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => {
                  setActiveStep(item.step);
                  const p = LIFECYCLE_DIAGRAM.find((l) => l.mappedSteps.includes(item.step));
                  if (p) setActivePhaseId(p.id);
                }}
                className={`rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-cyan-400 bg-cyan-500/12'
                    : inActivePhase
                      ? 'border-cyan-500/35 bg-slate-900/80'
                      : 'border-slate-800 bg-slate-950/55 hover:border-cyan-500/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${
                      isSelected
                        ? 'bg-cyan-400 text-slate-950'
                        : inActivePhase
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {item.step}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-100">{item.name}</span>
                      <span className="font-mono text-[10px] text-slate-500">{item.phase}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5.2 Investigation Pipeline */}
      <div className="glass-panel mb-6 rounded-2xl p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-teal-300" />
          <h3 className="text-lg font-semibold text-slate-100">5.2 Investigation Pipeline</h3>
        </div>
        <div className="mb-3 font-mono text-[11px] font-semibold tracking-widest text-teal-300 uppercase">
          Dynamic Multi-Agent Investigation Team
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {INVESTIGATION_PIPELINE.map((role, idx) => (
            <div
              key={role}
              className="relative flex items-center justify-center rounded-xl border border-teal-400/35 bg-teal-500/8 px-3 py-4 text-center text-xs font-semibold text-slate-100"
            >
              {role}
              {idx < INVESTIGATION_PIPELINE.length - 1 && (
                <ArrowRight className="absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-teal-400/80 lg:block" />
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{INVESTIGATION_PIPELINE_NOTE}</p>
      </div>

      {/* 5.3 Remediation Pipeline */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-amber-300" />
          <h3 className="text-lg font-semibold text-slate-100">5.3 Remediation Pipeline</h3>
        </div>
        <div className="mb-3 font-mono text-[11px] font-semibold tracking-widest text-amber-300 uppercase">
          Safe Autonomous Remediation
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {REMEDIATION_PIPELINE.map((step, idx) => {
            const isLast = idx === REMEDIATION_PIPELINE.length - 1;
            const isVerify = idx === REMEDIATION_PIPELINE.length - 2;
            return (
              <div
                key={step}
                className={`relative flex items-center justify-center rounded-xl border px-3 py-4 text-center text-xs font-semibold ${
                  isLast
                    ? 'border-rose-400/45 bg-rose-500/12 text-rose-100'
                    : isVerify
                      ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100'
                      : 'border-cyan-400/35 bg-cyan-500/8 text-slate-100'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {isVerify && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />}
                  {step}
                </span>
                {idx < REMEDIATION_PIPELINE.length - 1 && (
                  <ArrowRight className="absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-slate-400 lg:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
