import React, { lazy, Suspense } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem, RoleLens } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { ErrorBoundary } from './ErrorBoundary';
import { ProjectMedia } from './ProjectMedia';
import { ScrollReveal } from './ScrollReveal';

const BlochSphereWidget = lazy(() =>
  import('./BlochSphereWidget').then((mod) => ({ default: mod.BlochSphereWidget }))
);

interface ProjectsGridProps {
  theme: ThemeMode;
  activeLens: RoleLens;
  onResetLens: () => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const FLAGSHIP_PRIORITY = ['quantumviz', 'wiot', 'disaster-monitoring'];

const TierOneCard: React.FC<{
  project: ProjectItem;
  index: number;
  theme: ThemeMode;
  onOpenCaseStudy: (project: ProjectItem) => void;
}> = ({ project, index, theme, onOpenCaseStudy }) => {
  const previewSlide =
    project.screenshots[project.previewScreenshotIndex ?? 0] ?? project.screenshots[0];
  const isQuantumViz = project.id === 'quantumviz';
  const primaryMetric = project.badges[0]?.label ?? project.telemetryMetrics[0]?.value;
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);

  return (
    <article
      role="button"
      tabIndex={0}
      title={project.title}
      data-cursor-mode="project"
      onClick={() => onOpenCaseStudy(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenCaseStudy(project);
        }
      }}
      className="editorial-card group grid cursor-pointer grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl p-4 text-left transition-all duration-300 hover:-translate-y-0.5 sm:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
    >
      {/* Left 16:10 Device Frame */}
      <ProjectMedia
        src={previewSlide?.src}
        alt={project.title}
        frameLabel={previewSlide?.viewLabel ?? project.domainBadge}
        focalPoint={previewSlide?.focalPoint}
        inset={previewSlide?.inset}
        videoSrc={project.hoverVideo?.src ?? previewSlide?.videoSrc}
        posterSrc={project.hoverVideo?.poster ?? previewSlide?.posterSrc}
        statusText={hasLiveUrl ? 'LIVE PORTAL' : undefined}
        fallbackTitle={project.shortTitle}
        mediaSlot={
          isQuantumViz ? (
            <ErrorBoundary
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-[var(--bg-subtle)] font-mono text-xs text-[var(--text-muted)]">
                  3D Preview Standby
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center bg-[var(--bg-subtle)] font-mono text-xs text-[var(--text-muted)]">
                    3D Live Preview
                  </div>
                }
              >
                <BlochSphereWidget theme={theme} previewOnly />
              </Suspense>
            </ErrorBoundary>
          ) : undefined
        }
      />

      {/* Right Editorial Details */}
      <div className="flex h-full flex-col justify-center gap-5 py-1">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
              <Sparkles className="h-3 w-3" />
              <span>{String(index + 1).padStart(2, '0')} · Flagship Build</span>
            </span>

            {primaryMetric && (
              <span className="rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                {primaryMetric}
              </span>
            )}
          </div>

          <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-[1.75rem] sm:leading-tight">
            {project.shortTitle}
          </h3>

          <p className="mt-2 font-editorial text-xl italic tracking-[0.015em] leading-snug text-[var(--text-primary)] sm:text-[1.35rem]">
            {project.hookLine}
          </p>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {project.valueProp}
          </p>

          {/* Compact Telemetry Highlights Row */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {project.telemetryMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-2"
              >
                <div className="truncate font-mono text-[9px] uppercase tracking-wider text-[var(--text-faint)]">
                  {metric.label}
                </div>
                <div className="mt-0.5 truncate font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
          <span className="font-mono text-[11px] text-[var(--text-faint)]">
            {project.stack.join(' · ')}
          </span>

          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
            <span>Inspect Case Study</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
};

const TierTwoCard: React.FC<{
  project: ProjectItem;
  index: number;
  onOpenCaseStudy: (project: ProjectItem) => void;
}> = ({ project, index, onOpenCaseStudy }) => {
  const previewSlide =
    project.screenshots[project.previewScreenshotIndex ?? 0] ?? project.screenshots[0];

  return (
    <article
      role="button"
      tabIndex={0}
      title={project.title}
      data-cursor-mode="project"
      onClick={() => onOpenCaseStudy(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenCaseStudy(project);
        }
      }}
      className="editorial-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl p-3.5 text-left transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
    >
      <ProjectMedia
        src={previewSlide?.src}
        alt={project.title}
        focalPoint={previewSlide?.focalPoint}
        inset={previewSlide?.inset}
        videoSrc={project.hoverVideo?.src ?? previewSlide?.videoSrc}
        posterSrc={project.hoverVideo?.poster ?? previewSlide?.posterSrc ?? previewSlide?.src}
        playOnHover
        showFrameBar={false}
        fallbackTitle={project.shortTitle}
      />

      <div className="mt-3.5 flex flex-1 flex-col justify-between px-1 pb-0.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
              {String(index + 1).padStart(2, '0')} · {project.domainBadge.split('&')[0].trim()}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--text-faint)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]" />
          </div>

          <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
            {project.shortTitle.replace(' Fleet Control', '')}
          </h3>

          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {project.hookLine}
          </p>
        </div>

        <div className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[10px] text-[var(--text-faint)]">
          {project.stack.slice(0, 4).join(' · ')}
        </div>
      </div>
    </article>
  );
};

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({
  theme,
  activeLens,
  onResetLens,
  onOpenCaseStudy,
}) => {
  const visibleProjects =
    activeLens === 'All Systems'
      ? PROJECTS
      : PROJECTS.filter((p) => p.lenses.includes(activeLens));

  const tierOne = visibleProjects
    .filter((p) => p.featured)
    .sort((a, b) => {
      const ia = FLAGSHIP_PRIORITY.indexOf(a.id);
      const ib = FLAGSHIP_PRIORITY.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  const tierTwo = visibleProjects.filter((p) => !p.featured);
  const orderedAll = [...tierOne, ...tierTwo];

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
      <ScrollReveal>
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              01 · Selected Projects
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Flagship Builds &amp; Case Studies
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <p className="font-editorial text-xl italic tracking-[0.015em] text-[var(--text-muted)]">
              Three flagship systems plus three supporting builds — inspect any card for
              architecture &amp; live labs.
            </p>

            {activeLens !== 'All Systems' && (
              <button
                type="button"
                onClick={onResetLens}
                className="shrink-0 rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </ScrollReveal>

      {/* Tier 1: Flagship Featured Builds (QuantumViz, wIoT, Satellite Disaster AI) */}
      {tierOne.length > 0 && (
        <div className="space-y-6">
          {tierOne.map((project, idx) => (
            <ScrollReveal key={project.id} delayMs={idx * 45}>
              <TierOneCard
                project={project}
                index={idx}
                theme={theme}
                onOpenCaseStudy={onOpenCaseStudy}
              />
            </ScrollReveal>
          ))}
        </div>
      )}

      {/* Tier 2: Compact 3-Column Row */}
      {tierTwo.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {tierTwo.map((project, idx) => {
            const globalIndex = orderedAll.findIndex((p) => p.id === project.id);
            return (
              <ScrollReveal key={project.id} delayMs={idx * 45} className="h-full">
                <TierTwoCard
                  project={project}
                  index={globalIndex >= 0 ? globalIndex : idx}
                  onOpenCaseStudy={onOpenCaseStudy}
                />
              </ScrollReveal>
            );
          })}
        </div>
      )}
    </section>
  );
};
