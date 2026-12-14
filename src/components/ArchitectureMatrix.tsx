import React from 'react';
import { Atom, Cloud, Cpu, Database, Globe, Server, Terminal } from 'lucide-react';
import { ARCHITECTURE_LAYERS, RoleLens } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface ArchitectureMatrixProps {
  activeLens: RoleLens;
}

function renderTechGlyph(tech: string): React.ReactNode {
  const lower = tech.toLowerCase();
  if (lower.includes('react') || lower.includes('three') || lower.includes('html')) {
    return <Globe className="h-3.5 w-3.5 text-[var(--accent-primary)]" />;
  }
  if (lower.includes('aws') || lower.includes('ci/cd') || lower.includes('container')) {
    return <Cloud className="h-3.5 w-3.5 text-[var(--accent-primary)]" />;
  }
  if (lower.includes('mongo') || lower.includes('sqlite')) {
    return <Database className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />;
  }
  if (lower.includes('qiskit') || lower.includes('cirq')) {
    return <Atom className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />;
  }
  if (
    lower.includes('pytorch') ||
    lower.includes('clip') ||
    lower.includes('mobilenet') ||
    lower.includes('lightgbm') ||
    lower.includes('mediapipe') ||
    lower.includes('ocr')
  ) {
    return <Cpu className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />;
  }
  if (
    lower.includes('fastapi') ||
    lower.includes('flask') ||
    lower.includes('node') ||
    lower.includes('socket')
  ) {
    return <Server className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />;
  }
  return <Terminal className="h-3.5 w-3.5 text-[var(--text-faint)]" />;
}

export const ArchitectureMatrix: React.FC<ArchitectureMatrixProps> = ({ activeLens }) => {
  const accentText: Record<'primary' | 'secondary' | 'tertiary', string> = {
    primary: 'text-[var(--accent-primary)]',
    secondary: 'text-[var(--accent-secondary)]',
    tertiary: 'text-[var(--accent-tertiary)]',
  };

  const accentBadge: Record<'primary' | 'secondary' | 'tertiary', string> = {
    primary:
      'border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]',
    secondary:
      'border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]',
    tertiary:
      'border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] text-[var(--accent-tertiary)]',
  };

  return (
    <section
      id="architecture"
      className="border-t border-[var(--border-hairline)] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                02 // Technical Architecture Matrix
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                4-Layer Engineering Stack
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
                Interactive capability layers connecting frontend simulation interfaces down to AWS
                event-driven cloud infrastructure.
              </p>
            </div>
            {activeLens !== 'All Systems' && (
              <span className="self-start rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)] sm:self-auto">
                Highlighting: {activeLens}
              </span>
            )}
          </div>
        </ScrollReveal>

        {/* Inter-layer Data Bus */}
        <ScrollReveal delayMs={60}>
          <div className="mb-6 hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3.5 shadow-xs lg:block">
            <div className="grid grid-cols-[1fr_44px_1fr_44px_1fr_44px_1fr] items-center">
              {[
                { label: '01 // Frontend & 3D', cls: 'text-[var(--accent-primary)]' },
                { label: '02 // Backend & APIs', cls: 'text-[var(--accent-secondary)]' },
                { label: '03 // AI/ML & Quantum', cls: 'text-[var(--accent-tertiary)]' },
                { label: '04 // AWS Cloud & Data', cls: 'text-[var(--accent-primary)]' },
              ].map((step, idx) => (
                <React.Fragment key={step.label}>
                  <div className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
                    <span className={step.cls}>{step.label}</span>
                  </div>
                  {idx < 3 && (
                    <svg viewBox="0 0 44 12" className="h-3 w-11">
                      <line
                        x1="2"
                        y1="6"
                        x2="42"
                        y2="6"
                        stroke="var(--accent-primary)"
                        strokeOpacity="0.55"
                        strokeWidth="1.5"
                        className="animate-data-flow"
                      />
                      <circle cx="38" cy="6" r="2.2" fill="var(--accent-secondary)" />
                    </svg>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ARCHITECTURE_LAYERS.map((layer, idx) => {
            const isHighlighted =
              activeLens === 'All Systems' || layer.lenses.includes(activeLens);

            return (
              <ScrollReveal key={layer.code} delayMs={idx * 75}>
                <div
                  className={`editorial-card h-full rounded-2xl p-6 ${
                    isHighlighted ? 'opacity-100' : 'opacity-45 hover:opacity-85'
                  } ${
                    activeLens !== 'All Systems' && isHighlighted
                      ? 'border-[var(--accent-primary-border)]'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-xs font-bold ${accentText[layer.accent]}`}>
                      {layer.code}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${accentBadge[layer.accent]}`}
                    >
                      {layer.lenses.join(' • ')}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold text-[var(--text-primary)]">
                    {layer.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{layer.subtitle}</p>

                  <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {layer.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-2 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
                      >
                        <span className="shrink-0">{renderTechGlyph(item)}</span>
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
