import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, FileDown, MapPin } from 'lucide-react';
import { assetUrl, PROFILE } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { PortraitImage } from './PortraitImage';
import { ThemeToggle } from './ThemeToggle';

interface EntryCoverGateProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onEnterWorkspace: (anchor?: string) => void;
}

export const EntryCoverGate: React.FC<EntryCoverGateProps> = ({
  theme,
  onToggleTheme,
  onEnterWorkspace,
}) => {
  const [exiting, setExiting] = useState(false);
  const exitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const handleEnter = (anchor?: string) => {
    if (exitTimerRef.current !== null) return;
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      onEnterWorkspace(anchor);
    }, 220);
  };

  return (
    <div
      className={`architectural-grid relative flex min-h-screen flex-col justify-between overflow-hidden px-4 py-6 transition-all duration-300 sm:px-8 sm:py-8 ${
        exiting ? 'pointer-events-none scale-[0.985] opacity-0' : 'animate-stage-enter opacity-100'
      }`}
    >
      {/* Atmospheric Layered Background Canvas (Radial Glow + Architectural Hairline Rings) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-[var(--accent-primary)]/14 blur-[120px]" />
        <div className="absolute -right-28 -bottom-36 h-[26rem] w-[26rem] rounded-full bg-[var(--accent-tertiary)]/14 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-secondary)]/6 blur-[140px]" />

        <svg
          className="absolute inset-0 h-full w-full opacity-55 dark:opacity-45"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="720"
            cy="450"
            r="320"
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle
            cx="720"
            cy="450"
            r="460"
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="450"
            x2="1440"
            y2="450"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
          <line
            x1="720"
            y1="0"
            x2="720"
            y2="900"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Top Bar: Location + Theme Toggle */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)] backdrop-blur-xs">
          <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>{PROFILE.location}</span>
        </div>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>

      {/* Centered Editorial Cover Sheet */}
      <main className="relative z-10 mx-auto my-8 w-full max-w-5xl">
        <div className="editorial-card relative overflow-hidden rounded-[4px] p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-10">
            {/* Left: 3:4 Portrait Frame */}
            <div className="md:col-span-5">
              <div className="mx-auto max-w-[310px] rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                  <PortraitImage objectPositionClass="object-[56%_50%]" />
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                    <span className="h-1.5 w-1.5 rounded-[2px] bg-[var(--accent-secondary)]" />
                    B.TECH CSE · 2027
                  </span>
                  <span className="text-[var(--text-faint)]">GVPCDPGC (A)</span>
                </div>
              </div>
            </div>

            {/* Right: Profile Summary & Workspace Entry */}
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                <span className="h-1.5 w-1.5 rounded-[2px] bg-[var(--accent-secondary)]" />
                <span>{PROFILE.statusPill}</span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {PROFILE.name}
              </h1>

              <p className="mt-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] sm:text-sm">
                AI-Enabled Full-Stack &amp; Cloud Software Engineer
              </p>

              <div className="mt-4 max-w-xl space-y-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                <p>
                  Final-year Computer Science undergraduate specializing in full-stack software
                  engineering, AWS cloud infrastructure, and applied AI systems.
                </p>
                <p>
                  I focus on taking complex engineering challenges from clean architecture to
                  reliable production—shipping resilient APIs, real-time interfaces, and automated
                  cloud workflows built to perform at scale.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                <button
                  type="button"
                  onClick={() => handleEnter()}
                  data-cursor-mode="magnetic"
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-[4px] bg-[var(--accent-primary)] px-5 py-3 font-display text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95 dark:text-[var(--bg-canvas)]"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <a
                  href={assetUrl(PROFILE.resumePdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
                >
                  <FileDown className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Footnote */}
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-faint)]">
        <span>{PROFILE.monogram} · CAREER &amp; SYSTEMS DOSSIER</span>
        <span>{PROFILE.cohortTag}</span>
      </footer>
    </div>
  );
};
