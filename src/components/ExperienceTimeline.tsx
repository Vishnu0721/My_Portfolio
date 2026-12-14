import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border-hairline)] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              03 // Engineering Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Cloud DevOps &amp; Full-Stack Internships
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-[var(--border-strong)] sm:left-3.5"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <ScrollReveal key={`${exp.company}-${exp.role}`} delayMs={idx * 90}>
                <article className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-surface)] sm:-left-[26px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                  </span>

                  <div className="editorial-card rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                          <Briefcase className="h-3 w-3" />
                          <span>{exp.type}</span>
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                          {exp.role}{' '}
                          <span className="text-[var(--accent-primary)]">— {exp.company}</span>
                        </h3>
                      </div>

                      <div className="flex flex-col gap-1 font-mono text-xs text-[var(--text-muted)] sm:items-end">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                          <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
