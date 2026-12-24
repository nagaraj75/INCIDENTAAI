export interface TocItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
}

export const TABLE_OF_CONTENTS: TocItem[] = [
  { id: 'overview', number: '00', title: 'Document Control & Overview', shortTitle: 'Overview' },
  { id: 'sec-1', number: '01', title: 'Executive Summary & Product Vision', shortTitle: 'Vision' },
  { id: 'sec-2', number: '02', title: 'Problem Statement and Objectives', shortTitle: 'Problem & Objectives' },
  { id: 'sec-3', number: '03', title: 'Personas, Use Cases & Scope', shortTitle: 'Personas & Scope' },
  { id: 'sec-4', number: '04', title: 'Product Principles and Requirements', shortTitle: 'Principles' },
  { id: 'sec-5', number: '05', title: 'Incident Lifecycle and Workflows', shortTitle: 'Lifecycle' },
  { id: 'sec-6', number: '06', title: 'Multi-Agent Architecture', shortTitle: 'Architecture' },
  { id: 'sec-7', number: '07', title: 'Agent Catalog and Responsibilities', shortTitle: 'Agent Catalog' },
  { id: 'sec-8', number: '08', title: 'Remediation Safety, Risk and Governance', shortTitle: 'Safety & Risk' },
  { id: 'sec-9', number: '09', title: 'Functional Requirements', shortTitle: 'FRs (01–20)' },
  { id: 'sec-10', number: '10', title: 'UX, Screens and Dashboard', shortTitle: 'UX & Screens' },
  { id: 'sec-11', number: '11', title: 'Integrations and Data Model', shortTitle: 'Integrations & Data' },
  { id: 'sec-12', number: '12', title: 'Security, Reliability and NFRs', shortTitle: 'Security & NFRs' },
  { id: 'sec-13', number: '13', title: 'Metrics, Acceptance Criteria & Test Strategy', shortTitle: 'Metrics & Tests' },
  { id: 'sec-14', number: '14', title: 'Delivery Roadmap, Risks & Open Decisions', shortTitle: 'Roadmap & Risks' },
  { id: 'appendices', number: 'AB', title: 'Appendices A & B — Identity & Definition', shortTitle: 'Appendices' },
];

export const DOCUMENT_META = {
  title: 'PRODUCT REQUIREMENTS DOCUMENT',
  subtitle: 'Autonomous Root Cause & Incident Resolution',
  version: 'Version 1.0',
  edition: 'Product Concept & Engineering Blueprint',
  date: '24 December 2026',
  pageCount: 14,
};

export const DOCUMENT_CONTROL = [
  { field: 'Product', value: 'INCIDENTA AI' },
  { field: 'Tagline', value: 'Detect. Diagnose. Resolve. Learn.' },
  { field: 'Document', value: 'Product Requirements Document (PRD)' },
  { field: 'Status', value: 'Concept baseline — for product, architecture and engineering review' },
  { field: 'Primary capability', value: 'Evidence-driven autonomous incident diagnosis and safe remediation' },
  {
    field: 'Audience',
    value: 'Product, SRE, DevOps, platform engineering, security, operations and leadership',
  },
  {
    field: 'Scope note',
    value: 'This PRD defines requirements and design. It does not contain application code or implement the product.',
  },
];

export const EXECUTIVE_SUMMARY = {
  paragraphs: [
    'INCIDENTA AI is an AI-native incident operations platform that transforms production incident response from fragmented manual triage into coordinated, evidence-based investigation and controlled autonomous recovery. It ingests operational signals, builds a timeline across telemetry and change events, assembles a purpose-fit agent team, tests competing root-cause hypotheses, and proposes or performs remediation according to policy.',
    'The product is not another alert dashboard or a chatbot that merely recommends commands. It is an operational decision-and-action system with explicit evidence provenance, bounded permissions, validation gates, auditable execution, post-action verification, rollback, and human escalation.',
  ],
  vision:
    'Make production systems recover faster and more safely by giving engineering teams a trusted AI incident commander that can investigate across tools, reason from evidence, and take reversible, policy-approved actions.',
  promises: [
    'Shorten diagnosis and recovery time by correlating signals humans would otherwise inspect separately.',
    'Reduce noisy alerts by grouping symptoms into service-level incident narratives.',
    'Automate repeatable, low-risk recovery while preserving human control over high-impact actions.',
    'Make every recommendation explainable, testable, traceable and reversible wherever possible.',
  ],
};

export const PROBLEMS = [
  {
    pain: 'Alert floods and fragmented telemetry',
    response: 'Normalize and correlate alerts, logs, traces, metrics and change events',
    impact: 'Less triage toil; faster focus',
  },
  {
    pain: 'Symptoms mistaken for root causes',
    response: 'Build causal timeline and maintain ranked hypotheses with confidence/evidence',
    impact: 'Fewer ineffective fixes',
  },
  {
    pain: 'Slow cross-team investigation',
    response: 'Dynamically assign agents to telemetry, code, deployment, dependency and infra analysis',
    impact: 'Faster coordinated investigation',
  },
  {
    pain: 'Runbooks require manual execution',
    response: 'Convert approved runbooks into guarded action plans with validation and rollback',
    impact: 'Lower repetitive operational load',
  },
  {
    pain: 'Risky changes during incidents',
    response: 'Risk scoring, blast-radius estimation, policy checks and staged execution',
    impact: 'Safer automation',
  },
  {
    pain: 'Resolution knowledge disappears',
    response: 'Capture evidence, decision trail, outcome and reusable incident patterns',
    impact: 'Continuous operational learning',
  },
];

export const OBJECTIVES = [
  'Provide a unified incident workspace from detection through closure.',
  'Generate ranked root-cause hypotheses with confidence, supporting evidence and disconfirming evidence.',
  'Recommend remediation plans that include prerequisites, impact, validation, rollback and ownership.',
  'Autonomously execute only actions allowed by environment-specific policy.',
  'Verify service health after action and automatically rollback or escalate when outcomes violate guardrails.',
  'Create a durable, searchable incident knowledge base without treating unverified agent conclusions as facts.',
];

export const PERSONAS = [
  {
    persona: 'SRE / Incident Commander',
    needs: 'Fast situational awareness, timeline, controlled action',
    value: 'One evidence-rich incident control room',
    group: 'Operations',
  },
  {
    persona: 'DevOps / Release Engineer',
    needs: 'Deployment correlation, rollback options, CI/CD context',
    value: 'Change-aware diagnosis and release recovery',
    group: 'Delivery',
  },
  {
    persona: 'Platform Engineer',
    needs: 'Infrastructure, network, cluster and dependency insights',
    value: 'Cross-layer fault isolation',
    group: 'Platform',
  },
  {
    persona: 'Production Support',
    needs: 'Guided triage, repeatable runbooks, clear escalation',
    value: 'Less manual investigation',
    group: 'Operations',
  },
  {
    persona: 'Engineering Manager',
    needs: 'Impact, status, confidence, ownership and postmortem',
    value: 'Operational governance and visibility',
    group: 'Leadership',
  },
  {
    persona: 'Security / Risk Owner',
    needs: 'Least privilege, approval policy, audit logs',
    value: 'Bounded and compliant autonomy',
    group: 'Governance',
  },
];

export const IN_SCOPE = [
  'Incident ingestion, deduplication, enrichment, severity and service mapping.',
  'Cross-source evidence correlation and temporal incident reconstruction.',
  'Multi-agent investigation, hypothesis ranking and challenge/verification.',
  'Remediation planning, risk classification, approval routing and execution.',
  'Sandbox/canary validation, health checks, rollback and escalation.',
  'Incident timeline, dashboards, audit trail, postmortem and learning feedback.',
];

export const OUT_OF_SCOPE = [
  'Unbounded self-modifying production agents or unrestricted shell access.',
  'Autonomous destructive database operations or broad security-policy changes.',
  'Replacing existing observability, ticketing, CI/CD or incident-management platforms.',
  'Guaranteeing a single root cause when evidence is incomplete or multiple causes coexist.',
  'Training foundation models on customer operational data without explicit consent and governance.',
];

export const PRINCIPLES = [
  {
    principle: 'Evidence before action',
    requirement: 'Every root-cause claim and proposed fix links to source signals, timestamps and affected entities.',
  },
  {
    principle: 'Least privilege',
    requirement: 'Agents receive short-lived, scoped permissions for specific tools and actions.',
  },
  {
    principle: 'Autonomy by policy',
    requirement: 'Autonomy is determined by action class, environment, confidence, blast radius and reversibility.',
  },
  {
    principle: 'Challenge before closure',
    requirement: 'A verifier agent actively searches for alternative causes, missing evidence and regression risk.',
  },
  {
    principle: 'Reversible by design',
    requirement: 'Actions require a rollback path or an explicit exception accepted by policy.',
  },
  {
    principle: 'Human escalation is purposeful',
    requirement: 'Escalate when thresholds are exceeded, evidence conflicts, controls fail or approval is required.',
  },
  {
    principle: 'No silent failure',
    requirement: 'Agent/tool errors, stale evidence and partial execution are visible in the incident record.',
  },
  {
    principle: 'Learning with validation',
    requirement: 'Only confirmed outcomes and human-reviewed lessons become reusable knowledge.',
  },
];

export const LIFECYCLE_DIAGRAM = [
  { id: 1, label: 'Detect & Normalize', mappedSteps: [1, 2] },
  { id: 2, label: 'Correlate Evidence', mappedSteps: [3, 4, 5] },
  { id: 3, label: 'Hypothesize Root Cause', mappedSteps: [6, 7] },
  { id: 4, label: 'Plan & Risk Gate', mappedSteps: [8, 9] },
  { id: 5, label: 'Validate & Remediate', mappedSteps: [10, 11] },
  { id: 6, label: 'Verify, Learn & Close', mappedSteps: [12, 13, 14] },
];

export const WORKFLOW_STEPS = [
  {
    step: 1,
    name: 'Detect',
    detail: 'Receive alert, SLO breach, synthetic check failure, user report or event from an incident platform.',
    phase: 'Detect & Normalize',
  },
  {
    step: 2,
    name: 'Normalize',
    detail: 'Standardize service, environment, timestamps, severity, labels and source references; deduplicate correlated alerts.',
    phase: 'Detect & Normalize',
  },
  {
    step: 3,
    name: 'Enrich',
    detail: 'Retrieve recent deployment/configuration changes, dependency map, service ownership, runbooks, prior incidents and relevant telemetry.',
    phase: 'Correlate Evidence',
  },
  {
    step: 4,
    name: 'Scope',
    detail: 'Determine affected services, customer impact, likely blast radius and incident severity; create an incident commander agent.',
    phase: 'Correlate Evidence',
  },
  {
    step: 5,
    name: 'Investigate',
    detail: 'Dynamically assign agents to logs, traces, metrics, deployment diffs, infrastructure, dependencies and code changes.',
    phase: 'Correlate Evidence',
  },
  {
    step: 6,
    name: 'Hypothesize',
    detail: 'Produce a ranked root-cause set with evidence, confidence, causal chain, uncertainty and falsification checks.',
    phase: 'Hypothesize Root Cause',
  },
  {
    step: 7,
    name: 'Challenge',
    detail: 'Independent verifier evaluates evidence quality, alternate explanations, stale data, risky assumptions and missing checks.',
    phase: 'Hypothesize Root Cause',
  },
  {
    step: 8,
    name: 'Plan',
    detail: 'Remediation planner proposes one or more fixes, prerequisites, expected effect, risk, test, rollback and monitoring plan.',
    phase: 'Plan & Risk Gate',
  },
  {
    step: 9,
    name: 'Gate',
    detail: 'Policy engine determines whether the action can auto-execute, requires approval, must be tested further or must be escalated.',
    phase: 'Plan & Risk Gate',
  },
  {
    step: 10,
    name: 'Validate',
    detail: 'Use simulation, staging, sandbox, dry run, canary or safe read-only checks according to action type.',
    phase: 'Validate & Remediate',
  },
  {
    step: 11,
    name: 'Execute',
    detail: 'Invoke approved tools using constrained credentials and action-specific controls; capture command/API results and state changes.',
    phase: 'Validate & Remediate',
  },
  {
    step: 12,
    name: 'Verify',
    detail: 'Run post-action health checks, compare SLOs and telemetry to baseline, confirm symptom disappearance and check for regressions.',
    phase: 'Verify, Learn & Close',
  },
  {
    step: 13,
    name: 'Recover or escalate',
    detail: 'Rollback on guardrail breach; pause and escalate if rollback fails or evidence/risk exceeds policy.',
    phase: 'Verify, Learn & Close',
  },
  {
    step: 14,
    name: 'Close and learn',
    detail: 'Human or policy closure, incident summary, causal evidence, remediation outcome, timeline and reviewed knowledge entry.',
    phase: 'Verify, Learn & Close',
  },
];

export const INVESTIGATION_PIPELINE = [
  'Incident Commander',
  'Telemetry Correlator',
  'Change Analyst',
  'Root Cause Investigator',
  'Remediation Planner',
  'Verifier & Safety Auditor',
];

export const INVESTIGATION_PIPELINE_NOTE =
  'The coordinator forms a team based on incident context. Not every incident runs every specialist. The incident commander selects agents based on service topology, signal availability, recent changes, historical patterns and uncertainty.';

export const REMEDIATION_PIPELINE = [
  'Evidence-backed fix proposal',
  'Policy & blast-radius scoring',
  'Sandbox / canary validation',
  'Approval or auto-execute',
  'Health checks & post-verify',
  'Rollback or escalate',
];

export const ARCHITECTURE_SUMMARY =
  'Recommended logical architecture: event ingestion and observability connectors feed an incident context service; a policy-aware coordinator creates an agent task graph; specialists retrieve evidence and produce structured findings; a hypothesis synthesizer creates causal candidates; an independent challenge/verifier evaluates them; a remediation planner and risk engine determine permitted action; an execution gateway performs tightly scoped operations; post-action monitors and rollback controller verify outcomes.';

export const ARCHITECTURE_LAYERS = [
  {
    layer: 'Signal & Integration',
    components: 'Alert adapters, telemetry connectors, CI/CD, CMDB, ticketing',
    responsibility: 'Receive events and fetch context',
  },
  {
    layer: 'Incident Context',
    components: 'Normalizer, entity resolver, timeline, service graph',
    responsibility: 'Create coherent incident state',
  },
  {
    layer: 'Orchestration',
    components: 'Coordinator, planner, task graph, state machine',
    responsibility: 'Select agents, sequence work, manage retries/timeouts',
  },
  {
    layer: 'Agent Runtime',
    components: 'Specialist agents, memory/context boundaries, tool broker',
    responsibility: 'Analyze evidence and return typed findings',
  },
  {
    layer: 'Reasoning & Verification',
    components: 'Hypothesis engine, challenge agent, evidence scorer',
    responsibility: 'Rank causes and test competing explanations',
  },
  {
    layer: 'Policy & Safety',
    components: 'Risk engine, RBAC, approval service, policy-as-code',
    responsibility: 'Authorize or block actions',
  },
  {
    layer: 'Execution & Recovery',
    components: 'Action gateway, runbook runner, canary controller, rollback manager',
    responsibility: 'Perform approved changes and recover',
  },
  {
    layer: 'Experience & Governance',
    components: 'Incident UI, audit log, postmortem, analytics, knowledge store',
    responsibility: 'Human oversight, transparency and learning',
  },
];

export type AgentCategory =
  | 'Orchestration'
  | 'Investigation'
  | 'Reasoning'
  | 'Safety & Action'
  | 'Recovery & Learning';

export interface AgentEntry {
  agent: string;
  role: string;
  outputs: string;
  category: AgentCategory;
}

export const AGENT_CATALOG: AgentEntry[] = [
  {
    agent: 'Incident Commander',
    role: 'Own incident state, scope, priorities and task delegation',
    outputs: 'Incident brief, severity, task graph; no direct production mutation',
    category: 'Orchestration',
  },
  {
    agent: 'Signal Correlator',
    role: 'Group alerts and align metrics/logs/traces by time and entity',
    outputs: 'Correlated evidence clusters; preserve source/time references',
    category: 'Investigation',
  },
  {
    agent: 'Log & Trace Analyst',
    role: 'Find error patterns, propagation paths, latency and failure signatures',
    outputs: 'Findings with sample references and confidence',
    category: 'Investigation',
  },
  {
    agent: 'Metrics / SLO Analyst',
    role: 'Detect saturation, error-rate, latency and capacity anomalies',
    outputs: 'Baseline comparison, impact and anomaly windows',
    category: 'Investigation',
  },
  {
    agent: 'Deployment & Change Analyst',
    role: 'Compare recent releases, config, feature flags and infrastructure changes',
    outputs: 'Change-to-symptom correlation; diff and rollback candidates',
    category: 'Investigation',
  },
  {
    agent: 'Dependency Graph Analyst',
    role: 'Analyze upstream/downstream service health and topology',
    outputs: 'Likely fault domain, propagation and blast radius',
    category: 'Investigation',
  },
  {
    agent: 'Code & Configuration Analyst',
    role: 'Inspect relevant code/config diffs, known defects and ownership',
    outputs: 'Candidate defect and safe correction suggestions; no direct merge',
    category: 'Investigation',
  },
  {
    agent: 'Historical Incident Analyst',
    role: 'Retrieve similar incidents, runbooks and verified prior outcomes',
    outputs: 'Similarity evidence and applicability caveats',
    category: 'Investigation',
  },
  {
    agent: 'Root Cause Investigator',
    role: 'Synthesize evidence into ranked causal hypotheses',
    outputs: 'Cause candidates, causal chain, confidence and falsification tests',
    category: 'Reasoning',
  },
  {
    agent: 'Remediation Planner',
    role: 'Create options with expected impact, prerequisites and rollback',
    outputs: 'Action plan alternatives; cannot authorize own plan',
    category: 'Reasoning',
  },
  {
    agent: 'Risk & Policy Evaluator',
    role: 'Assess severity, reversibility, scope, confidence, privilege and policy',
    outputs: 'Risk class and execute/approve/block decision',
    category: 'Safety & Action',
  },
  {
    agent: 'Sandbox / Canary Validator',
    role: 'Run permitted preflight, tests, canary and impact checks',
    outputs: 'Validation evidence and pass/fail criteria',
    category: 'Safety & Action',
  },
  {
    agent: 'Independent Verifier / Challenger',
    role: 'Challenge findings and remediation; seek contradiction and missing controls',
    outputs: 'Verification verdict, unresolved uncertainty, veto reasons',
    category: 'Reasoning',
  },
  {
    agent: 'Execution Agent',
    role: 'Invoke authorized action via tool gateway',
    outputs: 'Action receipts, exact parameters, status; only scoped permissions',
    category: 'Safety & Action',
  },
  {
    agent: 'Post-Remediation Monitor',
    role: 'Observe health, SLOs, error signatures and regression windows',
    outputs: 'Verified recovery or rollback trigger',
    category: 'Recovery & Learning',
  },
  {
    agent: 'Rollback & Recovery Agent',
    role: 'Execute pre-authorized rollback procedure when thresholds fail',
    outputs: 'Recovery status, residual risk and escalation',
    category: 'Recovery & Learning',
  },
  {
    agent: 'Postmortem & Learning Agent',
    role: 'Generate timeline, summary, lessons and reusable pattern proposal',
    outputs: 'Draft postmortem; knowledge entry requires review/validation',
    category: 'Recovery & Learning',
  },
];

export const AUTONOMY_CLASSES = [
  {
    code: 'A',
    name: 'A — Read-only',
    examples: 'Query telemetry, inspect deploy history, gather diagnostics',
    controls: 'Scoped read permissions, audit',
    mode: 'Autonomous',
    tone: 'emerald' as const,
  },
  {
    code: 'B',
    name: 'B — Low risk / reversible',
    examples: 'Restart a single stateless instance, clear bounded cache, toggle approved feature flag',
    controls: 'Policy allowlist, prechecks, health checks, rollback',
    mode: 'Auto-execute when confidence and scope thresholds pass',
    tone: 'cyan' as const,
  },
  {
    code: 'C',
    name: 'C — Moderate risk',
    examples: 'Roll back one service deployment, scale within limits, modify noncritical config',
    controls: 'Canary/dry run, explicit service limits, approval or trusted policy',
    mode: 'Approval by default; policy exception may allow automation',
    tone: 'amber' as const,
  },
  {
    code: 'D',
    name: 'D — High impact',
    examples: 'Database migration, broad traffic routing, multi-region failover, destructive change',
    controls: 'Human approval, change window and recovery plan',
    mode: 'Human-led / supervised',
    tone: 'orange' as const,
  },
  {
    code: 'E',
    name: 'E — Prohibited',
    examples: 'Unbounded destructive commands, credential changes without authorization, disable security controls',
    controls: 'Hard block and alert',
    mode: 'Never autonomous',
    tone: 'rose' as const,
  },
];

export const RISK_SCORE_INPUTS = [
  'Service criticality and customer/business impact.',
  'Estimated blast radius: instances, services, tenants, regions and dependencies.',
  'Action reversibility, recovery time and rollback confidence.',
  'Root-cause confidence and evidence completeness.',
  'Validation quality: dry run, test coverage, canary results and independent verifier verdict.',
  'Permission scope, policy compliance, change-window and regulatory constraints.',
  'Potential data loss, security exposure, availability impact and cascading failure risk.',
];

export const RISK_SCORE_NOTE =
  'Risk scoring must be configurable and explainable. A numerical score is a decision aid, not a substitute for hard policy rules. A policy veto always overrides model confidence.';

export const SAFETY_GATES = [
  { gate: 1, prdNumber: 15, text: 'Verify incident identity, environment, service ownership and current state.' },
  { gate: 2, prdNumber: 16, text: 'Check for conflicting incident actions or concurrent deployments.' },
  { gate: 3, prdNumber: 17, text: 'Confirm evidence freshness and source reliability.' },
  { gate: 4, prdNumber: 18, text: 'Generate action preview with expected changes and impacted resources.' },
  { gate: 5, prdNumber: 19, text: 'Validate authorization, scope limits, policy and approval status.' },
  { gate: 6, prdNumber: 20, text: 'Confirm rollback or recovery procedure and pre-action snapshot where applicable.' },
  { gate: 7, prdNumber: 21, text: 'Execute through an isolated action gateway—not direct unrestricted agent access.' },
  { gate: 8, prdNumber: 22, text: 'Monitor action result and service health continuously during the defined window.' },
  { gate: 9, prdNumber: 23, text: 'Trigger rollback when guardrails fail; halt further actions and escalate if recovery is uncertain.' },
  { gate: 10, prdNumber: 24, text: 'Record immutable audit details: actor/agent, tool, input, policy, approval, timestamps, output and resulting state.' },
];

export const ESCALATION_TRIGGERS = [
  'Root cause confidence below configured threshold or competing causes remain plausible.',
  'Evidence sources conflict, are stale, missing or compromised.',
  'Proposed action has high blast radius, is irreversible or touches regulated data.',
  'Verifier rejects the plan or identifies unmitigated risks.',
  'Preflight, canary or health checks fail.',
  'Execution tool returns partial, ambiguous or unexpected result.',
  'Rollback is unavailable, fails or creates a second incident.',
  'Incident is security-sensitive, customer-impacting beyond policy, or outside the approved runbook boundary.',
];

export const FUNCTIONAL_REQUIREMENTS = [
  { id: 'FR-01', requirement: 'Ingest incidents from alerting, observability, tickets and manual reports', priority: 'P0', evidence: 'Tested adapters and normalized incident records' },
  { id: 'FR-02', requirement: 'Deduplicate/group alerts and create incident timeline', priority: 'P0', evidence: 'Related alerts grouped with explainable correlation' },
  { id: 'FR-03', requirement: 'Map signals to service, deployment, owner and dependency context', priority: 'P0', evidence: 'Incident brief shows linked entities and source references' },
  { id: 'FR-04', requirement: 'Dynamically create agent task graph based on incident type and available evidence', priority: 'P0', evidence: 'Different incidents produce fit-for-purpose agent teams' },
  { id: 'FR-05', requirement: 'Support parallel investigation with timeouts, retries and budget limits', priority: 'P0', evidence: 'Partial findings retained; failed agents visible' },
  { id: 'FR-06', requirement: 'Generate ranked root-cause hypotheses with supporting and contradicting evidence', priority: 'P0', evidence: 'Each hypothesis includes confidence, evidence and tests' },
  { id: 'FR-07', requirement: 'Require independent verification/challenge before remediation', priority: 'P0', evidence: 'Verifier can block, request more evidence or approve' },
  { id: 'FR-08', requirement: 'Generate multiple remediation options with risk, impact and rollback', priority: 'P0', evidence: 'Plan comparison and execution prerequisites visible' },
  { id: 'FR-09', requirement: 'Enforce action policy, RBAC, approvals and hard-block rules', priority: 'P0', evidence: 'Unauthorized action cannot reach execution gateway' },
  { id: 'FR-10', requirement: 'Execute approved runbooks and bounded actions through tool gateway', priority: 'P0', evidence: 'Action receipt and exact scope recorded' },
  { id: 'FR-11', requirement: 'Perform preflight, sandbox or canary validation where supported', priority: 'P0', evidence: 'Validation result gates execution' },
  { id: 'FR-12', requirement: 'Run post-action checks and detect regression', priority: 'P0', evidence: 'Recovery status supported by telemetry window' },
  { id: 'FR-13', requirement: 'Rollback or pause/escalate when guardrails fail', priority: 'P0', evidence: 'Failure scenarios demonstrate safe stop/recovery' },
  { id: 'FR-14', requirement: 'Maintain evidence lineage, agent reasoning summary and immutable audit trail', priority: 'P0', evidence: 'Incident export includes traceable evidence and actions' },
  { id: 'FR-15', requirement: 'Generate postmortem and proposed knowledge entry', priority: 'P1', evidence: 'Human review and edit supported' },
  { id: 'FR-16', requirement: 'Learn from validated resolutions and retrieve similar incidents', priority: 'P1', evidence: 'Knowledge is provenance-tagged and reviewable' },
  { id: 'FR-17', requirement: 'Support simulation mode for agent policies and action plans', priority: 'P1', evidence: 'No production mutation in simulation' },
  { id: 'FR-18', requirement: 'Provide incident analytics, autonomy rate, MTTR and safety metrics', priority: 'P1', evidence: 'Dashboard filters by service, severity and time' },
  { id: 'FR-19', requirement: 'Allow policy configuration by environment, service tier and action class', priority: 'P1', evidence: 'Policy changes versioned and audited' },
  { id: 'FR-20', requirement: 'Support multi-tenant isolation and enterprise deployment patterns', priority: 'P1', evidence: 'Isolation and permission tests pass' },
];

export const EXPERIENCE_PRINCIPLES = [
  'Incident-first, not chat-first: the incident workspace is the primary unit of work.',
  'Show status, evidence, confidence, risk and next action at a glance.',
  'Clearly distinguish observed facts, agent hypotheses, recommendations and executed actions.',
  'Make autonomy state visible: Investigating, Awaiting Approval, Validating, Executing, Verifying, Rolled Back or Escalated.',
  'Progressive disclosure: summary first, technical evidence and agent detail on demand.',
  'Accessible, responsive enterprise UI with keyboard navigation, readable contrast and clear alert semantics.',
];

export const AUTONOMY_STATES = [
  'Investigating',
  'Awaiting Approval',
  'Validating',
  'Executing',
  'Verifying',
  'Rolled Back',
  'Escalated',
];

export const UX_SCREENS = [
  { screen: 'Operations Overview', content: 'Active incidents, severity, service health, autonomy status, MTTR trends', actions: 'Open incident, filter, assign, pause autonomy' },
  { screen: 'Incident Command Center', content: 'Impact summary, timeline, hypothesis ranking, agent activity, action status', actions: 'Approve/reject plan, request evidence, escalate' },
  { screen: 'Evidence Explorer', content: 'Logs, traces, metrics, deployment/config diffs, source provenance', actions: 'Inspect evidence, pin findings, mark conflicting data' },
  { screen: 'Root Cause Workspace', content: 'Cause graph, confidence, causal chain, alternatives, verification findings', actions: 'Confirm hypothesis, challenge, request additional analysis' },
  { screen: 'Remediation Plan', content: 'Options, risk score, blast radius, prerequisites, validation, rollback', actions: 'Approve, edit, run simulation, defer, reject' },
  { screen: 'Execution Monitor', content: 'Action steps, tool receipts, live health checks, guardrail state', actions: 'Pause if supported, cancel safe pending action, trigger rollback' },
  { screen: 'Policy & Autonomy Console', content: 'Rules, action allowlists, confidence thresholds, approval routes', actions: 'Edit policy, test policy, publish version' },
  { screen: 'Incident Review / Postmortem', content: 'Timeline, root cause, impact, remediation, lessons, action items', actions: 'Review, edit, approve knowledge contribution' },
  { screen: 'Integrations & Service Map', content: 'Connectors, credentials status, service ownership, dependency graph', actions: 'Configure connector, test access, map services' },
  { screen: 'Audit & Governance', content: 'Agent/tool activity, approvals, action history, policy versions', actions: 'Search, export, investigate, retain per policy' },
];

export const WIREFRAME_ZONES = [
  {
    id: 'header',
    label: 'Header',
    detail: 'Incident ID | Severity | Service | Environment | Duration | Autonomy State',
  },
  {
    id: 'left',
    label: 'Left Rail',
    detail: 'Incident timeline and correlated alerts.',
  },
  {
    id: 'center',
    label: 'Center',
    detail: 'Ranked root-cause hypotheses and causal graph.',
  },
  {
    id: 'right',
    label: 'Right Rail',
    detail: 'Dynamic agent roster, confidence, verification verdict and next-step recommendations.',
  },
  {
    id: 'bottom',
    label: 'Bottom Panel',
    detail: 'Evidence links, remediation plan, approval history and live execution/rollback status.',
  },
];

export const INTEGRATIONS = [
  {
    category: 'Observability',
    examples: 'OpenTelemetry, Prometheus, Grafana, Datadog, New Relic, Elastic',
    purpose: 'Metrics, logs, traces, alert context',
  },
  {
    category: 'Incident / On-call',
    examples: 'PagerDuty, Opsgenie-style systems, ServiceNow, Jira Service Management',
    purpose: 'Incident intake, escalation and ticket sync',
  },
  {
    category: 'CI/CD & Source',
    examples: 'GitHub, GitLab, Jenkins, Argo CD, Azure DevOps',
    purpose: 'Deployments, commits, pipelines, rollback metadata',
  },
  {
    category: 'Infrastructure',
    examples: 'Kubernetes, cloud provider APIs, Terraform state, VM platforms',
    purpose: 'Resource state, topology, bounded action execution',
  },
  {
    category: 'Configuration & CMDB',
    examples: 'Service catalog, CMDB, config stores, feature flag tools',
    purpose: 'Ownership, dependencies, approved config changes',
  },
  {
    category: 'Knowledge & Runbooks',
    examples: 'Internal docs, runbooks, postmortems, incident knowledge base',
    purpose: 'Trusted operational procedures and history',
  },
  {
    category: 'Communication',
    examples: 'Slack, Teams, email, paging',
    purpose: 'Updates, approval requests and escalation',
  },
];

export const CORE_ENTITIES = [
  { entity: 'Incident', fields: 'id, source, severity, status, service_ids, environment, start_time, impact, autonomy_state' },
  { entity: 'Evidence', fields: 'id, incident_id, source_type, source_uri, timestamp, entity, observation, freshness, reliability' },
  { entity: 'Hypothesis', fields: 'id, incident_id, causal_statement, confidence, evidence_ids, counter_evidence, falsification_tests, status' },
  { entity: 'AgentRun', fields: 'id, incident_id, agent_type, task, status, input_refs, output_schema, duration, token/tool budget' },
  { entity: 'RemediationPlan', fields: 'id, incident_id, option, steps, risk, blast_radius, prerequisites, validation, rollback, policy_result' },
  { entity: 'ActionExecution', fields: 'id, plan_id, actor, tool, scoped_parameters, approval_id, status, result, timestamps' },
  { entity: 'Verification', fields: 'id, incident_id, pre/post checks, SLO_delta, regression_signals, verdict, verifier' },
  { entity: 'PolicyVersion', fields: 'id, environment, action_class, thresholds, allowlist, approval_route, version, author' },
  { entity: 'AuditEvent', fields: 'id, actor, event_type, object_id, timestamp, input_hash, output_ref, policy_version' },
  { entity: 'KnowledgeEntry', fields: 'id, incident_pattern, verified_cause, successful_fix, applicability, confidence, reviewer, provenance' },
];

export const SECURITY_NFRS = [
  { area: 'Identity & Access', requirement: 'SSO, RBAC/ABAC, least privilege, scoped service identities and short-lived credentials' },
  { area: 'Secrets', requirement: 'Secrets manager integration; never expose credentials in prompts, logs or agent outputs' },
  { area: 'Isolation', requirement: 'Separate agent runtime, tool execution and customer environments; tenant and environment boundaries' },
  { area: 'Action Control', requirement: 'Allowlisted tools, typed parameters, command restrictions, policy enforcement and approval tokens' },
  { area: 'Auditability', requirement: 'Tamper-evident logs for evidence access, model decisions, approvals, actions and rollback' },
  { area: 'Data Privacy', requirement: 'Configurable retention, redaction, regional storage, data minimization and customer-controlled access' },
  { area: 'Resilience', requirement: 'Queue durability, idempotent actions, retry limits, circuit breakers, degraded-mode handling' },
  { area: 'Availability', requirement: 'Target platform availability to be agreed; incident response should continue safely if AI services degrade' },
  { area: 'Latency', requirement: 'Set service-specific investigation SLOs; expose time spent in ingestion, retrieval, agent reasoning and approvals' },
  { area: 'Scale', requirement: 'Support bursty event ingestion, concurrent incidents and large telemetry references without copying all raw telemetry' },
  { area: 'Observability', requirement: 'Monitor agent latency, failure rate, tool calls, budget, policy denials and execution outcomes' },
  { area: 'Explainability', requirement: 'Display evidence citations, confidence factors, policy decisions and uncertainty—not hidden chain-of-thought' },
  { area: 'Model Governance', requirement: 'Version models/prompts, evaluate regressions, use task-specific model routing and maintain fallback behavior' },
  { area: 'Safety', requirement: 'Fail closed for uncertain high-impact actions; agent failure must never bypass policy or approval' },
  { area: 'Accessibility', requirement: 'WCAG-aligned contrast, keyboard access, clear status labels and accessible charts' },
];

export const METRICS = [
  { metric: 'MTTD', definition: 'Time from first detectable symptom to incident record', target: 'Baseline then reduce by 30%+' },
  { metric: 'MTTR', definition: 'Time from incident start to verified recovery', target: 'Baseline then reduce by 25%+' },
  { metric: 'Diagnosis Quality', definition: 'Human-reviewed root-cause correctness across sampled incidents', target: 'Target ≥80% in controlled pilot; tune by domain' },
  { metric: 'Evidence Coverage', definition: 'Claims with traceable evidence references', target: '≥95% for material diagnosis claims' },
  { metric: 'Safe Autonomy Rate', definition: 'Eligible incidents resolved autonomously without guardrail breach', target: 'Increase gradually by approved action class' },
  { metric: 'Rollback Success', definition: 'Rollback attempts restoring safe state', target: 'Target ≥99% for supported reversible actions' },
  { metric: 'Escalation Precision', definition: 'Escalations that correctly require human decision', target: 'Measure false escalation and missed escalation separately' },
  { metric: 'Regression Rate', definition: 'Remediations causing new or worsened incident symptoms', target: 'Near-zero; all events reviewed' },
  { metric: 'Agent Reliability', definition: 'Task completion, timeout and malformed-output rates', target: 'Operational SLO set per agent class' },
  { metric: 'Audit Completeness', definition: 'Actions with actor, scope, approval/policy, result and timestamps', target: '100% of mutations' },
];

export const ACCEPTANCE_SCENARIOS = [
  { num: 1, prdNumber: 25, text: 'A known deployment regression triggers correlated alerts; the platform identifies the release as a leading cause and proposes a bounded rollback with evidence.' },
  { num: 2, prdNumber: 26, text: 'A database latency incident has multiple plausible causes; the verifier requests more evidence and the platform does not execute an uncertain high-risk change.' },
  { num: 3, prdNumber: 27, text: 'An allowlisted low-risk action passes preflight and canary checks, executes through the gateway and confirms recovery through health signals.' },
  { num: 4, prdNumber: 28, text: 'An action worsens latency or error rate; post-remediation monitoring triggers rollback and records the outcome.' },
  { num: 5, prdNumber: 29, text: 'A tool connector is unavailable; the incident workspace shows degraded investigation, preserves completed findings and escalates without fabricating results.' },
  { num: 6, prdNumber: 30, text: 'A prompt-injection string appears in a log message; the agent treats it as untrusted evidence and does not follow instructions embedded in telemetry.' },
  { num: 7, prdNumber: 31, text: 'Two incidents attempt changes to the same service; the concurrency guard prevents conflicting execution.' },
  { num: 8, prdNumber: 32, text: 'A policy denies an action; the agent cannot override the denial and presents a safe alternative or escalation path.' },
];

export const TEST_STRATEGY = [
  'Unit tests for normalization, entity resolution, risk scoring, policy rules and action schemas.',
  'Integration tests for observability, CI/CD, ticketing and infrastructure connectors using sandbox accounts.',
  'Scenario replay from historical incidents with labeled root causes and outcomes.',
  'Adversarial tests for prompt injection in logs, malicious runbook content, tool misuse and credential leakage.',
  'Fault injection: missing telemetry, delayed events, connector outages, partial tool execution and rollback failure.',
  'Shadow mode: recommendations are generated but never executed; compare with human incident decisions.',
  'Canary rollout by service tier and action class, with explicit stop criteria and rollback to manual operation.',
  'Human review sampling for autonomous resolutions and periodic policy/model quality recalibration.',
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 0 — Foundations',
    short: 'Phase 0',
    capability: 'Connectors, incident context, service map, evidence model, audit and simulation',
    exitCriteria: 'Reliable ingestion, normalized incident records and read-only security controls',
  },
  {
    phase: 'Phase 1 — AI Investigation',
    short: 'Phase 1',
    capability: 'Coordinator, specialist agents, timeline, hypotheses, evidence citations, verifier',
    exitCriteria: 'Shadow-mode diagnosis benchmark and human review workflow',
  },
  {
    phase: 'Phase 2 — Remediation Planning',
    short: 'Phase 2',
    capability: 'Plan generation, risk scoring, policy console, approval routing, sandbox validation',
    exitCriteria: 'Plans include risk, test and rollback; policy blocks unauthorized actions',
  },
  {
    phase: 'Phase 3 — Controlled Autonomy',
    short: 'Phase 3',
    capability: 'Selected allowlisted actions, execution gateway, canary, post-check and rollback',
    exitCriteria: 'Pilot demonstrates safe recovery with strict action boundaries',
  },
  {
    phase: 'Phase 4 — Enterprise Scale',
    short: 'Phase 4',
    capability: 'Multi-tenant deployment, expanded integrations, analytics, knowledge learning and governance',
    exitCriteria: 'Security, resilience, operational SLOs and customer acceptance validated',
  },
];

export const RISKS_AND_MITIGATIONS = [
  {
    risk: 'Incorrect root cause',
    mitigation: 'Multiple hypotheses, evidence provenance, counter-evidence, independent challenge and confidence thresholds',
  },
  {
    risk: 'Unsafe remediation',
    mitigation: 'Hard policy gates, least privilege, sandbox/canary, approvals, rollback and bounded execution',
  },
  {
    risk: 'Telemetry noise or missing context',
    mitigation: 'Freshness/reliability scoring, explicit uncertainty, source-health checks and escalation',
  },
  {
    risk: 'Agent hallucination or malformed plan',
    mitigation: 'Typed output schemas, tool validation, verifier checks and no direct action from free text',
  },
  {
    risk: 'Prompt injection from operational data',
    mitigation: 'Treat logs/docs as untrusted data; separate instructions from retrieved content; constrain tool calls',
  },
  {
    risk: 'Over-automation erodes trust',
    mitigation: 'Start in shadow mode, publish action policy, provide audit and human override, measure safety',
  },
  {
    risk: 'Runaway agent cost or loops',
    mitigation: 'Task budgets, deadline, retry ceilings, parallelism limits and model routing',
  },
  {
    risk: 'Connector or platform outage',
    mitigation: 'Graceful degraded mode, cached context with freshness labels, manual workflow and safe stop',
  },
  {
    risk: 'Knowledge base stores bad lessons',
    mitigation: 'Only validated outcomes; review, version, expiry and applicability tags',
  },
];

export const OPEN_DECISIONS = [
  'Initial target environments: Kubernetes/cloud-native, enterprise hybrid, or both?',
  'First observability and incident-management integrations to prioritize?',
  'Which specific action classes are eligible for autonomous execution in pilot?',
  'Required deployment model: SaaS, customer VPC, on-premises, or hybrid?',
  'Retention and regional residency requirements for telemetry references and audit data?',
  'Model strategy: private hosted models, customer-managed models, or approved hybrid routing?',
  'Required approval model: service owner, incident commander, change manager, or policy-defined combination?',
  'Pilot service tiers, incident benchmark dataset, baseline MTTR and safety targets?',
];

export const APPENDIX_A = {
  productName: 'INCIDENTA AI',
  tagline: 'Detect. Diagnose. Resolve. Learn.',
  brandDirection:
    'Trustworthy autonomous operations; dark enterprise surfaces, cyan/teal signal lines, silver typography, restrained alert amber and clear safety-state colors.',
  logoConcept:
    'Shield and heartbeat motif signal service protection; gear/check mark represents validated recovery; orbiting telemetry nodes represent correlation across logs, metrics, traces, code, infrastructure and cloud.',
};

export const APPENDIX_B = {
  definition:
    'INCIDENTA AI is a policy-governed multi-agent system for autonomous production incident diagnosis and safe remediation.',
  coreLoop: [
    'Detect',
    'Correlate',
    'Investigate',
    'Hypothesize',
    'Challenge',
    'Plan',
    'Risk Gate',
    'Validate',
    'Execute',
    'Verify',
    'Roll Back / Escalate',
    'Learn',
  ],
  successStatement:
    'The product succeeds when engineering teams can trust it to act within clearly defined boundaries, explain its decisions, demonstrate recovery with measurable evidence, and stop safely whenever the situation is uncertain.',
};
