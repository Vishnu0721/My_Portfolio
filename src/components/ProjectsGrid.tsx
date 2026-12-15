import React, { useState } from 'react';
import { ArrowUpRight, Film, Globe } from 'lucide-react';
import { PROJECTS, ProjectItem, RoleLens } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface ProjectsGridProps {
  activeLens: RoleLens;
  onResetLens: () => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const ProjectThumbnail: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [imgError, setImgError] = useState(false);
  const firstSlide = project.screenshots[0];

  if (firstSlide && !imgError) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
        <img
          src={encodeURI(firstSlide.src)}
          alt={`${project.shortTitle} preview`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-faint)]">
        <span>{project.domainBadge.toUpperCase()}</span>
        <span className="text-[var(--accent-secondary)]">● ARCHITECTURE</span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-2 py-2 sm:grid-cols-4">
        {project.architectureDiagram.map((node, i) => (
          <div
            key={node.stage}
            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-2"
          >
            <div className="font-mono text-[9px] text-[var(--accent-primary)]">0{i + 1}</div>
            <div className="mt-0.5 truncate font-mono text-[10px] font-semibold text-[var(--text-primary)]">
              {node.stage}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
        <span>{project.telemetryMetrics[0]?.value}</span>
        <span>{project.demoVideo ? 'Demo Video Ready' : `${project.screenshots.length} Slides`}</span>
      </div>
    </div>
  );
};

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({
  activeLens,
  onResetLens,
  onOpenCaseStudy,
}) => {
  const visibleProjects =
    activeLens === 'All Systems'
      ? PROJECTS
      : PROJECTS.filter((p) => p.lenses.includes(activeLens));

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
      <ScrollReveal>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              01 // Selected Projects
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Flagship Builds &amp; Case Studies
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="font-mono text-xs text-[var(--text-muted)]">
              <strong className="text-[var(--text-primary)]">{visibleProjects.length}</strong> /{' '}
              {PROJECTS.length} systems
            </span>
            {activeLens !== 'All Systems' && (
              <button
                type="button"
                onClick={onResetLens}
                className="rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project, idx) => {
          const shownStack = project.stack.slice(0, 4);
          const extraCount = project.stack.length - shownStack.length;

          return (
            <ScrollReveal
              key={project.id}
              delayMs={idx * 40}
              className={project.featured ? 'md:col-span-2' : 'col-span-1'}
            >
              <article
                role="button"
                tabIndex={0}
                data-cursor-mode="project"
                onClick={() => onOpenCaseStudy(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenCaseStudy(project);
                  }
                }}
                className="editorial-card group flex h-full cursor-pointer flex-col justify-between rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                      {project.badges[0]?.label}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-faint)]">
                      {project.domainBadge}
                    </span>
                  </div>

                  <div
                    className={`mt-4 grid gap-6 ${
                      project.featured ? 'items-center lg:grid-cols-12' : 'grid-cols-1'
                    }`}
                  >
                    <div className={project.featured ? 'lg:col-span-6' : ''}>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {project.valueProp}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {shownStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1"
                          >
                            {tech}
                          </span>
                        ))}
                        {extraCount > 0 && (
                          <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-1 text-[var(--text-faint)]">
                            +{extraCount}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={project.featured ? 'lg:col-span-6' : ''}>
                      <ProjectThumbnail project={project} />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3.5 font-mono text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-[var(--text-muted)]">
                    {project.liveUrl && (
                      <span className="inline-flex items-center gap-1 text-[var(--accent-secondary)] font-semibold">
                        <Globe className="h-3.5 w-3.5" />
                        Live App
                      </span>
                    )}
                    {project.demoVideo && (
                      <span className="inline-flex items-center gap-1 text-[var(--accent-primary)] font-semibold">
                        <Film className="h-3.5 w-3.5" />
                        Demo Video
                      </span>
                    )}
                    {!project.liveUrl && !project.demoVideo && (
                      <span>{project.screenshots.length} Screenshots</span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)]">
                    <span>Open Case Study</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};
