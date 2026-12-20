import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Link2,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { assetUrl, ProjectItem } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { ArchitectureBlueprint } from './ArchitectureBlueprint';
import { ErrorBoundary } from './ErrorBoundary';
import { ProjectMedia } from './ProjectMedia';
import { ProjectVisualLab } from './ProjectVisualLab';
import { ThemeToggle } from './ThemeToggle';

interface ProjectCaseStudyViewProps {
  project: ProjectItem;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBack: () => void;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export const ProjectCaseStudyView: React.FC<ProjectCaseStudyViewProps> = ({
  project,
  theme,
  onToggleTheme,
  onBack,
}) => {
  const [mediaMode, setMediaMode] = useState<'screenshots' | 'video'>('screenshots');
  const [slideIdx, setSlideIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(() => !prefersReducedMotion());
  const [isHoveringMedia, setIsHoveringMedia] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );

  const slides = project.screenshots;
  const totalSlides = slides.length;
  const currentSlide = slides[slideIdx] ?? slides[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setSlideIdx(0);
    setFailedSlides({});
    setIsHoveringMedia(false);
    setLinkCopied(false);
    setAutoPlay(!prefersReducedMotion());
    setMediaMode('screenshots');
  }, [project.id]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBack();
      } else if (mediaMode === 'screenshots' && totalSlides > 1 && event.key === 'ArrowRight') {
        setSlideIdx((i) => (i + 1) % totalSlides);
      } else if (mediaMode === 'screenshots' && totalSlides > 1 && event.key === 'ArrowLeft') {
        setSlideIdx((i) => (i - 1 + totalSlides) % totalSlides);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack, totalSlides, mediaMode]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibilityChange = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    if (
      !autoPlay ||
      !tabVisible ||
      isHoveringMedia ||
      mediaMode !== 'screenshots' ||
      totalSlides <= 1
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      setSlideIdx((i) => (i + 1) % totalSlides);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [autoPlay, tabVisible, isHoveringMedia, mediaMode, slideIdx, totalSlides]);

  useEffect(() => {
    if (!linkCopied) return;
    const timer = window.setTimeout(() => setLinkCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [linkCopied]);

  const handleCopyShareLink = useCallback(async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setLinkCopied(true);
    }
  }, []);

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
            <span>CASE STUDY ·</span>
            <span className="font-semibold text-[var(--text-primary)]">{project.shortTitle}</span>
            <span>• ESC to return</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShareLink}
              data-cursor-mode="magnetic"
              aria-label="Copy direct link to this case study"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] shadow-xs transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
            >
              {linkCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span className="text-[var(--accent-secondary)]">Copied Link</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span className="hidden sm:inline">Share Case</span>
                </>
              )}
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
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

            {/* Visual Challenge -> Engineered Solution Split */}
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                01 · Challenge &amp; Engineered Solution
              </h2>

              <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_24px_1fr]">
                {/* Problem Card */}
                <div className="editorial-card flex flex-col justify-between rounded-2xl p-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-tertiary)]">
                      <AlertCircle className="h-3 w-3" />
                      <span>Gap Identified</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {project.problemStatement}
                    </p>
                  </div>
                </div>

                {/* Flow Connector */}
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center text-[var(--accent-primary)] sm:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>

                {/* Solution Card */}
                <div className="editorial-card flex flex-col justify-between rounded-2xl border-[var(--accent-secondary-border)] p-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                      <Sparkles className="h-3 w-3" />
                      <span>Engineered Fix</span>
                    </div>
                    <p className="mt-2.5 text-xs font-medium leading-relaxed text-[var(--text-primary)]">
                      {project.valueProp}
                    </p>
                  </div>

                  {project.telemetryMetrics[0] && (
                    <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 font-mono text-[10px]">
                      <span className="text-[var(--text-faint)]">
                        {project.telemetryMetrics[0].label}
                      </span>
                      <span className="font-bold text-[var(--accent-secondary)]">
                        {project.telemetryMetrics[0].value}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* System Architecture & Pipeline */}
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                02 · System Architecture &amp; Pipeline
              </h2>
              <ArchitectureBlueprint
                nodes={project.architectureDiagram}
                title={`${project.shortTitle} · End-to-End Pipeline`}
              />
            </section>

            {/* Key Engineering Highlights */}
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                03 · Key Engineering Highlights
              </h2>
              <div className="grid grid-cols-1 gap-2.5">
                {project.engineeringBreakdown.map((point, idx) => (
                  <div
                    key={point}
                    className="editorial-card flex items-start gap-3.5 rounded-2xl p-4"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] font-mono text-[11px] font-bold text-[var(--accent-secondary)]">
                      0{idx + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                        {point}
                      </p>
                    </div>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]/75" />
                  </div>
                ))}
              </div>
            </section>

            {/* Tech Stack Badges */}
            <section>
              <h2 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-faint)]">
                04 · Tech Stack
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
                          <span>{isHoveringMedia ? 'Paused (Hover)' : 'Auto'}</span>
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
                <div
                  onMouseEnter={() => setIsHoveringMedia(true)}
                  onMouseLeave={() => setIsHoveringMedia(false)}
                >
                  {/* Main Slide Viewport */}
                  <div className="relative">
                    <ProjectMedia
                      src={currentSlide && !failedSlides[slideIdx] ? currentSlide.src : undefined}
                      alt={currentSlide?.caption || project.shortTitle}
                      focalPoint={currentSlide?.focalPoint}
                      inset={currentSlide?.inset}
                      videoSrc={currentSlide?.videoSrc}
                      posterSrc={currentSlide?.posterSrc}
                      showFrameBar={false}
                      fallbackTitle={`${project.shortTitle} · ${currentSlide?.viewLabel ?? ''}`}
                    />

                    {totalSlides > 1 && (
                      <>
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
                      </>
                    )}
                  </div>

                  {/* Active Slide Info + Visual Thumbnail Strip */}
                  <div className="mt-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
                    <div className="font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                      {currentSlide?.viewLabel}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {currentSlide?.caption}
                    </p>
                  </div>

                  <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
                    {slides.map((slide, idx) => {
                      const active = idx === slideIdx;
                      const thumbFailed = Boolean(failedSlides[idx]);
                      return (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          title={slide.viewLabel}
                          aria-label={`View ${slide.viewLabel}`}
                          aria-pressed={active}
                          className={`group relative aspect-[16/10] overflow-hidden rounded-lg border bg-[var(--bg-subtle)] transition-all ${
                            active
                              ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/30'
                              : 'border-[var(--border-hairline)] opacity-75 hover:opacity-100'
                          }`}
                        >
                          {!thumbFailed ? (
                            <img
                              src={assetUrl(slide.src)}
                              alt={slide.viewLabel}
                              loading="lazy"
                              onError={() =>
                                setFailedSlides((prev) => ({ ...prev, [idx]: true }))
                              }
                              className="h-full w-full object-cover object-top"
                            />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center font-mono text-[10px] text-[var(--text-muted)]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          )}
                          <span
                            className={`absolute right-1 bottom-1 rounded px-1 py-0.5 font-mono text-[9px] font-bold ${
                              active
                                ? 'bg-[var(--accent-primary)] text-white dark:text-[#090D16]'
                                : 'bg-slate-950/70 text-white'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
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

            {/* Interactive Per-Project Visual Lab */}
            <ErrorBoundary
              key={project.id}
              title="Interactive Lab Standby"
              fallback={
                <div className="editorial-card rounded-2xl p-6 font-mono text-xs text-[var(--text-muted)]">
                  Interactive simulator fallback active — architecture and screenshots remain
                  available above.
                </div>
              }
            >
              <ProjectVisualLab projectId={project.id} theme={theme} />
            </ErrorBoundary>
          </div>
        </div>
      </main>
    </div>
  );
};
