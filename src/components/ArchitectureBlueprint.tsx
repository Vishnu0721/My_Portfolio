import React, { useEffect, useState } from 'react';
import {
  Activity,
  Cloud,
  Cpu,
  Database,
  Layers,
  Play,
  Radio,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { DataFlowNode } from '../data/portfolio';

interface ArchitectureBlueprintProps {
  nodes: DataFlowNode[];
  title?: string;
  compact?: boolean;
}

function getStageIcon(stage: string, index: number) {
  const lower = stage.toLowerCase();
  if (lower.includes('s3') || lower.includes('sqlite') || lower.includes('dynamo')) {
    return Database;
  }
  if (lower.includes('lambda') || lower.includes('sns') || lower.includes('cloud')) {
    return Cloud;
  }
  if (
    lower.includes('model') ||
    lower.includes('ai') ||
    lower.includes('qiskit') ||
    lower.includes('ocr') ||
    lower.includes('anomaly')
  ) {
    return Cpu;
  }
  if (lower.includes('stream') || lower.includes('sensor') || lower.includes('socket')) {
    return Radio;
  }
  if (lower.includes('triage') || lower.includes('cep') || lower.includes('engine')) {
    return ShieldCheck;
  }
  if (lower.includes('console') || lower.includes('renderer') || lower.includes('display')) {
    return Layers;
  }
  if (index === 0) return Activity;
  if (index === 1) return Cpu;
  if (index === 2) return ShieldCheck;
  return Terminal;
}

export const ArchitectureBlueprint: React.FC<ArchitectureBlueprintProps> = ({
  nodes,
  title = 'LIVE SYSTEM PIPELINE',
  compact = false,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [tracing, setTracing] = useState<boolean>(false);

  useEffect(() => {
    setSelectedIdx(0);
    setTracing(false);
  }, [title, nodes]);

  useEffect(() => {
    if (!tracing || nodes.length <= 1) return;
    const timer = window.setTimeout(() => {
      setSelectedIdx((prev) => {
        if (prev >= nodes.length - 1) {
          setTracing(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [tracing, selectedIdx, nodes.length]);

  const handleTrace = () => {
    setSelectedIdx(0);
    setTracing(true);
  };

  const accentBadge: Record<'primary' | 'secondary' | 'tertiary', string> = {
    primary:
      'border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]',
    secondary:
      'border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]',
    tertiary:
      'border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] text-[var(--accent-tertiary)]',
  };

  const activeNode = nodes[selectedIdx] ?? nodes[0];

  return (
    <div
      className={`editorial-card rounded-2xl ${compact ? 'p-4' : 'p-5'}`}
    >
      {/* Header Row with Interactive Trace Flow Button */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent-secondary)]" />
          <span>{title}</span>
        </span>

        <button
          type="button"
          onClick={handleTrace}
          disabled={tracing}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent-primary)] transition-colors hover:opacity-90 disabled:opacity-70"
        >
          <Play className={`h-3 w-3 ${tracing ? 'animate-pulse' : ''}`} />
          <span>{tracing ? `Tracing 0${selectedIdx + 1}/0${nodes.length}` : 'Trace Data Flow'}</span>
        </button>
      </div>

      {/* Connected Node Graph */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_28px_1fr_28px_1fr_28px_1fr] sm:items-stretch sm:gap-0">
        {nodes.map((node, index) => {
          const isSelected = selectedIdx === index;
          const isVisited = tracing && index <= selectedIdx;
          const Icon = getStageIcon(node.stage, index);

          return (
            <React.Fragment key={node.stage}>
              <button
                type="button"
                onClick={() => {
                  setTracing(false);
                  setSelectedIdx(index);
                }}
                className={`group relative flex flex-col justify-between rounded-xl border p-3 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-[var(--accent-primary)] bg-[var(--bg-subtle)] ring-2 ring-[var(--accent-primary)]/15'
                    : isVisited
                      ? 'border-[var(--accent-secondary-border)] bg-[var(--bg-surface)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-1.5 py-0.5 font-mono text-[9px] font-bold ${accentBadge[node.accent]}`}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? 'border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                </div>

                <span className="mt-2.5 font-display text-xs font-bold leading-snug text-[var(--text-primary)]">
                  {node.stage}
                </span>

                <span className="mt-1 font-mono text-[10px] text-[var(--text-faint)]">
                  {index === 0
                    ? 'Input'
                    : index === nodes.length - 1
                      ? 'Output'
                      : 'Process'}
                </span>
              </button>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center sm:flex"
                >
                  <svg viewBox="0 0 28 16" className="h-4 w-7 overflow-visible">
                    <line
                      x1="0"
                      y1="8"
                      x2="26"
                      y2="8"
                      stroke={
                        selectedIdx > index
                          ? 'var(--accent-secondary)'
                          : 'var(--accent-primary)'
                      }
                      strokeOpacity={selectedIdx >= index ? '0.85' : '0.35'}
                      strokeWidth="1.75"
                      className="animate-data-flow"
                    />
                    <circle
                      cx="22"
                      cy="8"
                      r="2.5"
                      fill={
                        selectedIdx > index
                          ? 'var(--accent-secondary)'
                          : 'var(--accent-primary)'
                      }
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Stage Telemetry Readout */}
      {activeNode && (
        <div className="mt-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${accentBadge[activeNode.accent]}`}
              >
                STAGE 0{selectedIdx + 1}
              </span>
              <span className="font-display text-xs font-bold text-[var(--text-primary)]">
                {activeNode.stage}
              </span>
            </div>

            <div className="flex items-center gap-1" aria-hidden="true">
              {nodes.map((node, idx) => (
                <span
                  key={node.stage}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === selectedIdx
                      ? 'w-5 bg-[var(--accent-primary)]'
                      : idx < selectedIdx
                        ? 'w-2 bg-[var(--accent-secondary)]'
                        : 'w-2 bg-[var(--border-strong)]'
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {activeNode.detail}
          </p>
        </div>
      )}
    </div>
  );
};
