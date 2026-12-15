import React from 'react';
import { Atom, GraduationCap, Sparkles, Trophy } from 'lucide-react';
import { EDUCATION, LEADERSHIP_ITEMS } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export const LeadershipSection: React.FC = () => {
  const toneClasses: Record<'primary' | 'secondary' | 'tertiary', string> = {
    primary:
      'border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]',
    secondary:
      'border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]',
    tertiary:
      'border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] text-[var(--accent-tertiary)]',
  };

  return (
    <section
      id="leadership"
      className="border-t border-[var(--border-hairline)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                04 // Leadership, Hackathons &amp; Education
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Community Impact &amp; National Recognition
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 shadow-xs">
              <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" />
              <div className="font-mono text-xs">
                <span className="font-semibold text-[var(--text-primary)]">
                  {EDUCATION.degree}
                </span>{' '}
                <span className="text-[var(--text-muted)]">• {EDUCATION.institution}</span>{' '}
                <span className="font-bold text-[var(--accent-secondary)]">
                  ({EDUCATION.cgpa} CGPA)
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {LEADERSHIP_ITEMS.map((item, idx) => {
            const isGoogle = item.title.includes('Google Student Ambassador');
            const isAqvh = item.title.includes('AQVH');

            return (
              <ScrollReveal key={item.title} delayMs={idx * 75}>
                <article className="editorial-card h-full overflow-hidden rounded-2xl">
                  {isGoogle && <div className="google-top-stripe h-1 w-full" />}
                  {isAqvh && (
                    <div
                      className="h-1 w-full"
                      style={{
                        background:
                          'linear-gradient(90deg, var(--accent-tertiary), var(--accent-primary), var(--accent-secondary))',
                      }}
                    />
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {isGoogle ? (
                        <span className="inline-flex items-center gap-2 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                          <span className="flex items-center gap-0.5" aria-hidden="true">
                            <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
                            <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
                            <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
                            <span className="h-2 w-2 rounded-full bg-[#34A853]" />
                          </span>
                          <span>{item.badge}</span>
                        </span>
                      ) : isAqvh ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-tertiary)]">
                          <Atom className="h-3.5 w-3.5" />
                          <span>{item.badge}</span>
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold ${toneClasses[item.tone]}`}
                        >
                          <Trophy className="h-3 w-3" />
                          <span>{item.badge}</span>
                        </span>
                      )}

                      <span className="font-mono text-xs text-[var(--text-faint)]">
                        {item.organization}
                      </span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      {isGoogle && <Sparkles className="mt-1 h-5 w-5 shrink-0 text-amber-500" />}
                      {isAqvh && (
                        <Trophy className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-tertiary)]" />
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
