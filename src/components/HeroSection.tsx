import React, { useEffect, useState } from 'react';
import { ArrowDownRight, Check, Compass, Copy } from 'lucide-react';
import { PROFILE, ROLE_LENSES, RoleLens } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { BlochSphereWidget } from './BlochSphereWidget';
import { PortraitImage } from './PortraitImage';

interface HeroSectionProps {
  theme: ThemeMode;
  activeLens: RoleLens;
  onSelectLens: (lens: RoleLens) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  activeLens,
  onSelectLens,
  onCopyEmail,
  emailCopied,
}) => {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onScroll = () => {
      setParallaxY(Math.min(40, window.scrollY * 0.08));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const chipToneClasses: Record<'primary' | 'secondary' | 'tertiary' | 'neutral', string> = {
    primary:
      'border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]',
    secondary:
      'border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]',
    tertiary:
      'border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] text-[var(--accent-tertiary)]',
    neutral:
      'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]',
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] pt-10 pb-14 sm:pt-14 sm:pb-18"
    >
      {/* Parallax Decorative Architectural Coordinates */}
      <div
        aria-hidden="true"
        style={{ transform: `translateY(${parallaxY}px)` }}
        className="pointer-events-none mx-auto mb-5 flex max-w-7xl items-center justify-between px-4 font-mono text-[11px] text-[var(--text-faint)] sm:px-6 lg:px-8"
      >
        <span className="inline-flex items-center gap-1.5">
          <Compass className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          {PROFILE.coordinates}
        </span>
        <span className="hidden sm:inline">{PROFILE.cohortTag}</span>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column (7/12) */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-secondary)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
            </span>
            {PROFILE.statusPill}
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
            {PROFILE.headline}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            <strong className="font-semibold text-[var(--text-primary)]">{PROFILE.name}</strong> —{' '}
            {PROFILE.subtitle}
          </p>

          {/* Interactive Role Lens Switcher */}
          <div className="mt-7">
            <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              <span>Interactive Role Lens Filter</span>
            </div>
            <div
              role="group"
              aria-label="Filter projects and architecture by engineering lens"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 shadow-xs"
            >
              {ROLE_LENSES.map((lens) => {
                const active = activeLens === lens;
                return (
                  <button
                    key={lens}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectLens(lens)}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[var(--accent-primary)] text-white shadow-xs dark:text-[#090D16]'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lens}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              data-cursor-mode="magnetic"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 font-display text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 dark:text-[#090D16]"
            >
              <span>Inspect Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              data-cursor-mode="magnetic"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
            >
              {emailCopied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--accent-secondary)]" />
                  <span className="text-[var(--accent-secondary)]">Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column (5/12): Compact Architectural Card + 3D Bloch Sphere */}
        <div className="lg:col-span-5">
          <div className="editorial-card rounded-2xl p-4 sm:p-5">
            <div className="mb-3.5 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
                WORKSPACE // {PROFILE.shortName.toUpperCase()}
              </span>
              <span className="font-semibold text-[var(--accent-primary)]">CGPA 8.3</span>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="mx-auto h-28 w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] sm:mx-0">
                <PortraitImage />
              </div>

              <div className="flex flex-1 flex-wrap gap-1.5">
                {PROFILE.telemetryChips.map((chip) => (
                  <span
                    key={chip.label}
                    className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium leading-tight ${chipToneClasses[chip.tone]}`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <BlochSphereWidget theme={theme} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
