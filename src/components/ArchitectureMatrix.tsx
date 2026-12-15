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

  return (
    <section
      id="architecture"
      className="border-t border-[var(--border-hairline)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                02 // Technical Architecture
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                4-Layer Engineering Stack
              </h2>
            </div>
            {activeLens !== 'All Systems' && (
              <span className="self-start rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)] sm:self-auto">
                Highlighting: {activeLens}
              </span>
            )}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ARCHITECTURE_LAYERS.map((layer, idx) => {
            const isHighlighted =
              activeLens === 'All Systems' || layer.lenses.includes(activeLens);

            return (
              <ScrollReveal key={layer.code} delayMs={idx * 50}>
                <div
                  className={`editorial-card h-full rounded-2xl p-5 sm:p-6 ${
                    isHighlighted ? 'opacity-100' : 'opacity-40 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-xs font-bold ${accentText[layer.accent]}`}>
                      {layer.code}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-faint)]">
                      {layer.lenses.join(' • ')}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                    {layer.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {layer.items.map((item) => (
                      <div
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                      >
                        <span className="shrink-0">{renderTechGlyph(item)}</span>
                        <span>{item}</span>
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
