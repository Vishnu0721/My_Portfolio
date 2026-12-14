import React, { useState } from 'react';
import { DataFlowNode } from '../data/portfolio';

interface ArchitectureBlueprintProps {
  nodes: DataFlowNode[];
  title?: string;
  compact?: boolean;
}

export const ArchitectureBlueprint: React.FC<ArchitectureBlueprintProps> = ({
  nodes,
  title = 'LIVE SYSTEM PIPELINE',
  compact = false,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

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
      className={`rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] ${
        compact ? 'p-3.5' : 'p-4'
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent-secondary)]" />
          {title}
        </span>
        <span className="font-mono text-[10px] text-[var(--text-faint)]">
          Click stage to inspect
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] sm:items-center sm:gap-0">
        {nodes.map((node, index) => {
          const isSelected = selectedIdx === index;
          return (
            <React.Fragment key={node.stage}>
              <button
                type="button"
                onClick={() => setSelectedIdx(index)}
                className={`flex flex-col items-start rounded-lg border p-2.5 text-left transition-all ${
                  isSelected
                    ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)] shadow-xs'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono text-[9px] font-semibold ${accentBadge[node.accent]}`}
                >
                  0{index + 1}
                </span>
                <span className="mt-1.5 line-clamp-2 font-mono text-[11px] font-semibold leading-snug text-[var(--text-primary)]">
                  {node.stage}
                </span>
              </button>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden h-6 w-6 items-center justify-center sm:flex"
                >
                  <svg viewBox="0 0 24 12" className="h-3 w-6 overflow-visible">
                    <line
                      x1="0"
                      y1="6"
                      x2="22"
                      y2="6"
                      stroke="var(--accent-primary)"
                      strokeOpacity="0.55"
                      strokeWidth="1.5"
                      className="animate-data-flow"
                    />
                    <circle cx="19" cy="6" r="2" fill="var(--accent-secondary)" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-[11px]">
          <span className="text-[var(--text-primary)]">
            <span className="font-semibold text-[var(--accent-primary)]">[{activeNode.stage}]</span>{' '}
            <span className="text-[var(--text-muted)]">{activeNode.detail}</span>
          </span>
          <span className="hidden shrink-0 font-semibold text-[var(--accent-secondary)] sm:inline">
            ACTIVE
          </span>
        </div>
      )}
    </div>
  );
};
