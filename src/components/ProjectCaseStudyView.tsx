import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Pause,
  Play,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { ArchitectureBlueprint } from './ArchitectureBlueprint';
import { ThemeToggle } from './ThemeToggle';

interface ProjectCaseStudyViewProps {
  project: ProjectItem;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBack: () => void;
}

export const ProjectCaseStudyView: React.FC<ProjectCaseStudyViewProps> = ({
  project,
  theme,
  onToggleTheme,
  onBack,
}) => {
  const [mediaMode, setMediaMode] = useState<'screenshots' | 'video'>('screenshots');
  const [slideIdx, setSlideIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  const slides = project.screenshots;
  const totalSlides = slides.length;
  const currentSlide = slides[slideIdx] ?? slides[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setSlideIdx(0);
    setFailedSlides({});
    setAutoPlay(false);
    setMediaMode('screenshots');
  }, [project.id]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBack();
      } else if (mediaMode === 'screenshots' && event.key === 'ArrowRight') {
        setSlideIdx((i) => (i + 1) % totalSlides);
      } else if (mediaMode === 'screenshots' && event.key === 'ArrowLeft') {
        setSlideIdx((i) => (i - 1 + totalSlides) % totalSlides);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack, totalSlides, mediaMode]);

  useEffect(() => {
    if (!autoPlay || mediaMode !== 'screenshots' || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((i) => (i + 1) % totalSlides);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoPlay, mediaMode, totalSlides]);

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const primaryHref = hasLiveUrl ? project.liveUrl! : project.githubUrl;
  const primaryLabel = hasLiveUrl ? 'Launch Live App ↗' : 'View Source on GitHub ↗';

  const badgeToneClasses: Record<'primary' | 'secondary' | 'tertiary', string> = {
    primary:
      'border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]',
    secondary:
      'border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]',
    tertiary:
      'border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] text-[var(--accent-tertiary)]',
  };

  const formattedIndex = String(slideIdx + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <div className="architectural-grid animate-stage-enter min-h-screen">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            data-cursor-mode="magnetic"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </button>

          <div className="hidden items-center gap-2 font-mono text-xs text-[var(--text-muted)] md:flex">
            <span>CASE STUDY //</span>
            <span className="font-semibold text-[var(--text-primary)]">{project.shortTitle}</span>
            <span>• ESC to return</span>
          </div>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </header>

      {/* Full-Page Split Layout (50% Left / 50% Right) */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Side (50% -> 6/12): Breakdown */}
          <div className="space-y-7 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                  {project.domainBadge}
                </span>
                {project.badges.map((badge) => (
                  <span
                    key={badge.label}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold ${badgeToneClasses[badge.tone]}`}
                  >
                    {badge.label}
                  </span>
                ))}
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-2 font-mono text-xs font-medium text-[var(--accent-primary)] sm:text-sm">
                {project.valueProp}
              </p>
            </div>

            {/* Verified Impact Metrics */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.telemetryMetrics.map((metric) => (
                <div key={metric.label} className="editorial-card rounded-xl px-4 py-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-faint)]">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-mono text-xs font-bold text-[var(--text-primary)]">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem Statement */}
            <section className="editorial-card rounded-2xl p-5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                01 // Problem Statement
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.problemStatement}
              </p>
            </section>

            {/* System Architecture & Pipeline */}
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                02 // System Architecture &amp; Pipeline
              </h2>
              <ArchitectureBlueprint
                nodes={project.architectureDiagram}
                title={`${project.shortTitle} // End-to-End Pipeline`}
              />
            </section>

            {/* Key Engineering Highlights */}
            <section className="editorial-card rounded-2xl p-5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                03 // Key Engineering Highlights
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.engineeringBreakdown.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Tech Stack Badges */}
            <section>
              <h2 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-faint)]">
                04 // Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Right Side (50% -> 6/12): Interactive Media Slideshow / Video + Single Conditional Primary CTA */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="editorial-card overflow-hidden rounded-2xl p-4 sm:p-5">
              {/* Top Media Switcher + Controls */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                {project.demoVideo ? (
                  <div
                    role="tablist"
                    aria-label="Project media switcher"
                    className="inline-flex gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mediaMode === 'screenshots'}
                      onClick={() => setMediaMode('screenshots')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                        mediaMode === 'screenshots'
                          ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Images className="h-3.5 w-3.5" />
                      <span>Screenshots ({totalSlides})</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mediaMode === 'video'}
                      onClick={() => setMediaMode('video')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                        mediaMode === 'video'
                          ? 'bg-[var(--bg-surface)] text-[var(--accent-secondary)] shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Film className="h-3.5 w-3.5" />
                      <span>Demo Video</span>
                    </button>
                  </div>
                ) : (
                  <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                    {currentSlide?.viewLabel}
                  </span>
                )}

                {mediaMode === 'screenshots' && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAutoPlay((prev) => !prev)}
                      aria-pressed={autoPlay}
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-1 font-mono text-[10px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      {autoPlay ? (
                        <>
                          <Pause className="h-3 w-3 text-[var(--accent-primary)]" />
                          <span>Auto</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" />
                          <span>Auto</span>
                        </>
                      )}
                    </button>

                    <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                      {formattedIndex} / {formattedTotal}
                    </span>
                  </div>
                )}
              </div>

              {mediaMode === 'video' && project.demoVideo ? (
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-black">
                    <iframe
                      src={project.demoVideo.embedUrl}
                      title={`${project.shortTitle} — ${project.demoVideo.label}`}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span>{project.demoVideo.label}</span>
                    <a
                      href={project.demoVideo.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      Open Video in Google Drive ↗
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  {/* Main Slide Viewport */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                    {currentSlide && !failedSlides[slideIdx] ? (
                      <img
                        src={encodeURI(currentSlide.src)}
                        alt={currentSlide.caption}
                        onError={() =>
                          setFailedSlides((prev) => ({ ...prev, [slideIdx]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between p-5 sm:p-6">
                        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-faint)]">
                          <span>SCREENSHOT SLOT // {currentSlide?.src}</span>
                          <span className="text-[var(--accent-primary)]">
                            SLIDE {formattedIndex}
                          </span>
                        </div>

                        <div className="my-auto rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 text-center">
                          <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                            {currentSlide?.viewLabel}
                          </div>
                          <div className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                            {project.shortTitle}
                          </div>
                          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
                            {currentSlide?.caption}
                          </p>
                        </div>

                        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                          <span>
                            {project.demoVideo
                              ? 'Switch to Demo Video tab above to watch walkthrough'
                              : 'Drop PNG into public/screenshots/ to display live image'}
                          </span>
                          <span className="text-[var(--accent-secondary)]">ARCHITECTURAL VIEW</span>
                        </div>
                      </div>
                    )}

                    {/* Prev / Next Arrows */}
                    <button
                      type="button"
                      onClick={() => setSlideIdx((i) => (i - 1 + totalSlides) % totalSlides)}
                      aria-label="Previous screenshot"
                      className="absolute top-1/2 left-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] shadow-md backdrop-blur-xs transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setSlideIdx((i) => (i + 1) % totalSlides)}
                      aria-label="Next screenshot"
                      className="absolute top-1/2 right-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] shadow-md backdrop-blur-xs transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Caption + Slide Indicators */}
                  <p className="mt-3 text-xs text-[var(--text-muted)]">{currentSlide?.caption}</p>

                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                    {slides.map((slide, idx) => {
                      const active = idx === slideIdx;
                      return (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          className={`rounded-lg border px-2 py-1.5 text-left font-mono text-[10px] transition-all ${
                            active
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] font-semibold text-[var(--accent-primary)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <div className="truncate">
                            {String(idx + 1).padStart(2, '0')} •{' '}
                            {slide.viewLabel.replace(/^0\d\s*\/\/\s*/, '')}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* SINGLE Conditional Primary CTA Directly Below the Slideshow */}
              <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-mode="magnetic"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3.5 font-display text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 dark:text-[#090D16]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
