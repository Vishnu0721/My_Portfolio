import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Cpu,
  Footprints,
  Radar,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';
import { BlochSphereWidget } from './BlochSphereWidget';

interface ProjectVisualLabProps {
  projectId: string;
  theme: ThemeMode;
}

const PhantomGuardLab: React.FC = () => {
  const [scenario, setScenario] = useState<'normal' | 'phantom' | 'fault'>('phantom');

  const scenarios = {
    normal: {
      label: 'Normal Shelf',
      expectedSales: 48,
      actualPos: 45,
      riskScore: 14,
      slaStatus: 'Healthy Shelf',
      action: 'No store action required',
      tone: 'secondary' as const,
    },
    phantom: {
      label: 'Zero-POS Phantom',
      expectedSales: 62,
      actualPos: 0,
      riskScore: 89,
      slaStatus: 'P1 Phantom Alert',
      action: 'Audit shelf & replenish SKU',
      tone: 'tertiary' as const,
    },
    fault: {
      label: 'Injected Fault',
      expectedSales: 54,
      actualPos: 3,
      riskScore: 94,
      slaStatus: 'Anomaly Flagged',
      action: 'Reconcile inventory lock',
      tone: 'primary' as const,
    },
  };

  const active = scenarios[scenario];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(scenarios) as Array<keyof typeof scenarios>).map((key) => {
          const isSelected = scenario === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setScenario(key)}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                isSelected
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {scenarios[key].label}
            </button>
          );
        })}
      </div>

      {/* Visual Demand Divergence Bars */}
      <div className="space-y-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
        <div>
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-[var(--text-muted)]">LightGBM Expected Demand</span>
            <span className="font-bold text-[var(--text-primary)]">
              {active.expectedSales} units/day
            </span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
            <div
              className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-500"
              style={{ width: `${Math.min(100, (active.expectedSales / 70) * 100)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-[var(--text-muted)]">Live POS Sales Observed</span>
            <span className="font-bold text-[var(--text-primary)]">
              {active.actualPos} units/day
            </span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
            <div
              className="h-full rounded-full bg-[var(--accent-secondary)] transition-all duration-500"
              style={{ width: `${Math.max(3, (active.actualPos / 70) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Output Summary Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
          <div className="font-mono text-[10px] uppercase text-[var(--text-faint)]">
            Phantom Risk Score
          </div>
          <div className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
            {active.riskScore}%
          </div>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
          <div className="font-mono text-[10px] uppercase text-[var(--text-faint)]">
            SLA Dispatch
          </div>
          <div className="mt-1 font-mono text-xs font-bold text-[var(--accent-primary)]">
            {active.slaStatus}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{active.action}</div>
        </div>
      </div>
    </div>
  );
};

const WiotLab: React.FC = () => {
  const [mode, setMode] = useState<'spike' | 'persistent'>('spike');
  const [cmdSent, setCmdSent] = useState<string | null>(null);

  const ticks =
    mode === 'spike'
      ? [
          { t: 't-4', cpu: 34 },
          { t: 't-3', cpu: 39 },
          { t: 't-2', cpu: 91 },
          { t: 't-1', cpu: 41 },
          { t: 'now', cpu: 37 },
        ]
      : [
          { t: 't-4', cpu: 44 },
          { t: 't-3', cpu: 88 },
          { t: 't-2', cpu: 93 },
          { t: 't-1', cpu: 95 },
          { t: 'now', cpu: 94 },
        ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setMode('spike');
            setCmdSent(null);
          }}
          className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
            mode === 'spike'
              ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
          }`}
        >
          Single CPU Spike
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('persistent');
            setCmdSent(null);
          }}
          className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
            mode === 'persistent'
              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
          }`}
        >
          Persistent Overload
        </button>
      </div>

      {/* Live 5-Tick CEP Bar Telemetry */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
          <span>EDGE TELEMETRY WINDOW (CEP THRESHOLD: 85%)</span>
          <span className="font-bold text-[var(--text-primary)]">Socket.IO</span>
        </div>

        <div className="grid h-24 grid-cols-5 items-end gap-2 pt-2">
          {ticks.map((tick) => {
            const over = tick.cpu >= 85;
            return (
              <div key={tick.t} className="flex h-full flex-col items-center justify-end gap-1">
                <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                  {tick.cpu}%
                </span>
                <div className="flex h-14 w-full items-end overflow-hidden rounded-md bg-[var(--border-hairline)]">
                  <div
                    className={`w-full rounded-t-md transition-all duration-500 ${
                      over ? 'bg-[var(--accent-tertiary)]' : 'bg-[var(--accent-secondary)]'
                    }`}
                    style={{ height: `${tick.cpu}%` }}
                  />
                </div>
                <span className="font-mono text-[9px] text-[var(--text-faint)]">{tick.t}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CEP Rule Outcome + Remote Webhook Dispatch */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs">
          {mode === 'spike' ? (
            <>
              <ShieldCheck className="h-4 w-4 text-[var(--accent-secondary)]" />
              <span className="font-semibold text-[var(--accent-secondary)]">
                False Alarm Suppressed (1/3 checks)
              </span>
            </>
          ) : (
            <>
              <ShieldAlert className="h-4 w-4 text-[var(--accent-primary)]" />
              <span className="font-semibold text-[var(--accent-primary)]">
                CEP Alert Fired (4/4 sustained)
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setCmdSent('Signed Restart Webhook Sent ✓')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)] hover:opacity-90"
        >
          <RefreshCw className="h-3 w-3" />
          <span>{cmdSent ?? 'Dispatch Restart'}</span>
        </button>
      </div>
    </div>
  );
};

const DisasterLab: React.FC = () => {
  const [eventType, setEventType] = useState<'cyclone' | 'flood' | 'fire'>('cyclone');

  const events = {
    cyclone: {
      label: 'Cyclone Tile',
      region: 'Coastal Bay Sector',
      scores: [
        { name: 'Cyclone', val: 96 },
        { name: 'Flood', val: 24 },
        { name: 'Fire', val: 3 },
        { name: 'Normal', val: 4 },
      ],
      snsTopic: 'ALERT: Severe Cyclone Signature → Coast Guard SNS',
    },
    flood: {
      label: 'Flood Tile',
      region: 'Godavari Basin Sector',
      scores: [
        { name: 'Flood', val: 91 },
        { name: 'Cyclone', val: 18 },
        { name: 'Fire', val: 2 },
        { name: 'Normal', val: 6 },
      ],
      snsTopic: 'ALERT: River Inundation Detected → District SNS',
    },
    fire: {
      label: 'Wildfire Tile',
      region: 'Eastern Forest Sector',
      scores: [
        { name: 'Fire', val: 89 },
        { name: 'Normal', val: 8 },
        { name: 'Flood', val: 1 },
        { name: 'Cyclone', val: 2 },
      ],
      snsTopic: 'ALERT: Thermal Hotspot Cluster → Forestry SNS',
    },
  };

  const active = events[eventType];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(events) as Array<keyof typeof events>).map((key) => {
          const isSelected = eventType === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setEventType(key)}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                isSelected
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
              }`}
            >
              {events[key].label}
            </button>
          );
        })}
      </div>

      {/* Ensemble Confidence Breakdown */}
      <div className="space-y-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
          <span>CLIP + MOBILENETV2 ENSEMBLE</span>
          <span className="font-semibold text-[var(--text-primary)]">{active.region}</span>
        </div>

        {active.scores.map((item, idx) => (
          <div key={item.name} className="grid grid-cols-[64px_1fr_36px] items-center gap-2">
            <span className="font-mono text-[11px] text-[var(--text-primary)]">{item.name}</span>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--border-hairline)]">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  idx === 0 ? 'bg-[var(--accent-secondary)]' : 'bg-[var(--accent-primary)]/45'
                }`}
                style={{ width: `${item.val}%` }}
              />
            </div>
            <span className="text-right font-mono text-[11px] font-bold text-[var(--text-primary)]">
              {item.val}%
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-3.5 py-2.5 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
        <Cloud className="h-4 w-4 shrink-0" />
        <span className="truncate">{active.snsTopic}</span>
      </div>
    </div>
  );
};

const PerformanceScaleLab: React.FC = () => {
  const [heightCm, setHeightCm] = useState(174);
  const [weightKg, setWeightKg] = useState(68);
  const [sport, setSport] = useState<'Running' | 'Court' | 'Walking'>('Running');

  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));
  const category =
    bmi < 18.5 ? 'Lean Frame' : bmi < 25 ? 'Balanced Load' : 'High Impact Support';
  const cushionScore = bmi >= 25 || sport === 'Running' ? 92 : 76;
  const stabilityScore = sport === 'Court' ? 95 : 82;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
        <label className="block">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-[var(--text-muted)]">Height</span>
            <span className="font-bold text-[var(--text-primary)]">{heightCm} cm</span>
          </div>
          <input
            type="range"
            min={150}
            max={198}
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value))}
            className="mt-1.5 w-full accent-[var(--accent-primary)]"
          />
        </label>

        <label className="block">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-[var(--text-muted)]">Weight</span>
            <span className="font-bold text-[var(--text-primary)]">{weightKg} kg</span>
          </div>
          <input
            type="range"
            min={45}
            max={105}
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value))}
            className="mt-1.5 w-full accent-[var(--accent-primary)]"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['Running', 'Court', 'Walking'] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setSport(item)}
            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
              sport === item
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2.5">
          <div className="font-mono text-[10px] text-[var(--text-faint)]">BMI</div>
          <div className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
            {bmi}
          </div>
          <div className="font-mono text-[10px] text-[var(--accent-primary)]">{category}</div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2.5">
          <div className="font-mono text-[10px] text-[var(--text-faint)]">Cushion</div>
          <div className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
            {cushionScore}%
          </div>
          <div className="font-mono text-[10px] text-[var(--accent-secondary)]">Flask Rank</div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2.5">
          <div className="font-mono text-[10px] text-[var(--text-faint)]">Stability</div>
          <div className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
            {stabilityScore}%
          </div>
          <div className="font-mono text-[10px] text-[var(--accent-tertiary)]">AR Ready</div>
        </div>
      </div>
    </div>
  );
};

const WinSparkLab: React.FC = () => {
  const [ocrMatch, setOcrMatch] = useState(true);

  const steps = [
    { label: '01 · Process Watch', ok: true, note: 'WhatsApp.exe handle active' },
    { label: '02 · Webhook Poll', ok: true, note: 'Payload verified & queued' },
    { label: '03 · UI Tree Focus', ok: true, note: 'Input field located cleanly' },
    {
      label: '04 · OCR Target Gate',
      ok: ocrMatch,
      note: ocrMatch ? 'Header text verified → Send' : 'Target mismatch → Send Blocked!',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setOcrMatch(true)}
          className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
            ocrMatch
              ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
          }`}
        >
          OCR Header Matches ✓
        </button>
        <button
          type="button"
          onClick={() => setOcrMatch(false)}
          className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
            !ocrMatch
              ? 'border-[var(--accent-tertiary)] bg-[var(--accent-tertiary-soft)] text-[var(--accent-tertiary)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
          }`}
        >
          Simulate Focus Shift ✕
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {steps.map((step) => (
          <div
            key={step.label}
            className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2.5"
          >
            {step.ok ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-tertiary)]" />
            )}
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-bold text-[var(--text-primary)]">
                {step.label}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">{step.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ProjectVisualLab: React.FC<ProjectVisualLabProps> = ({ projectId, theme }) => {
  if (projectId === 'quantumviz') {
    return (
      <div className="editorial-card mt-5 rounded-2xl p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-tertiary)]">
            <Cpu className="h-3.5 w-3.5" />
            Interactive Gate Simulation
          </span>
          <span className="font-mono text-[11px] text-[var(--text-faint)]">
            Click H, X, Z, or Reset
          </span>
        </div>
        <BlochSphereWidget theme={theme} />
      </div>
    );
  }

  const labMeta: Record<string, { title: string; subtitle: string; icon: React.ReactNode }> = {
    phantomguard: {
      title: 'Phantom Stock-Out Simulator',
      subtitle: 'Test POS divergence vs. LightGBM demand',
      icon: <Activity className="h-3.5 w-3.5" />,
    },
    wiot: {
      title: 'CEP Noise Filter & Webhook Lab',
      subtitle: 'Transient spike vs. sustained overload',
      icon: <Radar className="h-3.5 w-3.5" />,
    },
    'disaster-monitoring': {
      title: 'AWS Ensemble Event Simulator',
      subtitle: 'Preview S3 → CLIP + MobileNetV2 → SNS',
      icon: <Cloud className="h-3.5 w-3.5" />,
    },
    performancescale: {
      title: 'Biometric Footwear Match Lab',
      subtitle: 'Adjust height, weight & sport profile',
      icon: <Footprints className="h-3.5 w-3.5" />,
    },
    winspark: {
      title: 'UI Automation + OCR Safety Gate',
      subtitle: 'Verify dispatch protection on focus shift',
      icon: <ShieldCheck className="h-3.5 w-3.5" />,
    },
  };

  const meta = labMeta[projectId];
  if (!meta) return null;

  return (
    <div className="editorial-card mt-5 rounded-2xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          {meta.icon}
          {meta.title}
        </span>
        <span className="font-mono text-[11px] text-[var(--text-faint)]">{meta.subtitle}</span>
      </div>

      {projectId === 'phantomguard' && <PhantomGuardLab />}
      {projectId === 'wiot' && <WiotLab />}
      {projectId === 'disaster-monitoring' && <DisasterLab />}
      {projectId === 'performancescale' && <PerformanceScaleLab />}
      {projectId === 'winspark' && <WinSparkLab />}
    </div>
  );
};
