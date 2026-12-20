import React from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  FolderGit2,
  MapPin,
} from 'lucide-react';
import {
  EXPERIENCES,
  ExperienceItem,
  PROJECTS,
  ProjectItem,
} from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface ExperienceTimelineProps {
  onSelectExperience: (experience: ExperienceItem) => void;
  onOpenCaseStudy?: (project: ProjectItem) => void;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
  onSelectExperience,
  onOpenCaseStudy,
}) => {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border-hairline)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                03 · Engineering Experience
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Shipping Software Across Industry Teams
              </h2>
            </div>

            <p className="font-mono text-xs text-[var(--text-faint)]">
              Chronological record · click any role to inspect deliverables or certificate
            </p>
          </div>
        </ScrollReveal>

        {/* Left-Spined Vertical Chronological Timeline (contrasts against 2x2 grid above & spotlight below) */}
        <div className="relative space-y-8 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-[1px] before:bg-[var(--border-strong)] md:before:left-[215px]">
          {EXPERIENCES.map((exp, idx) => {
            const linkedProjects = (exp.linkedProjectIds ?? [])
              .map((id) => PROJECTS.find((p) => p.id === id))
              .filter((p): p is ProjectItem => Boolean(p));
            const hasCert = Boolean(exp.certificatePath && exp.certificatePath.trim().length > 0);

            return (
              <ScrollReveal key={exp.id} delayMs={idx * 55}>
                <article className="relative grid grid-cols-1 gap-4 pl-9 md:grid-cols-[196px_1fr] md:gap-12 md:pl-0">
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 left-[5px] h-3.5 w-3.5 rounded-full border-2 bg-[var(--bg-canvas)] md:left-[209px] ${
                      exp.featured
                        ? 'border-[var(--accent-secondary)] shadow-[0_0_0_4px_var(--accent-secondary-soft)]'
                        : 'border-[var(--accent-primary)]'
                    }`}
                  />

                  {/* Left Chronological Gutter */}
                  <div className="md:pr-4 md:text-right">
                    <div className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                      {exp.period}
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] md:justify-end">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="mt-2">
                      <span className="inline-block rounded border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Right Editorial Content Block */}
                  <div
                    className={
                      idx < EXPERIENCES.length - 1
                        ? 'border-b border-[var(--border-hairline)] pb-8'
                        : 'pb-2'
                    }
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {exp.role}{' '}
                        <span className="text-[var(--accent-primary)]">— {exp.company}</span>
                      </h3>

                      <button
                        type="button"
                        data-cursor-mode="inspect"
                        onClick={() => onSelectExperience(exp)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white dark:hover:text-[#090D16]"
                      >
                        {hasCert ? (
                          <>
                            <Award className="h-3.5 w-3.5" />
                            <span>View Certificate</span>
                          </>
                        ) : (
                          <>
                            <FolderGit2 className="h-3.5 w-3.5" />
                            <span>Inspect Role</span>
                          </>
                        )}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {(exp.timelineHighlights ?? exp.highlights).map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Linked Production Systems (BrainyMed) + Stack Line */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {linkedProjects.length > 0 && onOpenCaseStudy && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-faint)]">
                            Shipped:
                          </span>
                          {linkedProjects.map((proj) => (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() => onOpenCaseStudy(proj)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-secondary)] transition-opacity hover:opacity-85"
                            >
                              <span>{proj.shortTitle.replace(' Fleet Control', '')}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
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
