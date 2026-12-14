import React, { useState } from 'react';
import {
  ArrowRight,
  Code2,
  Compass,
  FileDown,
  Github,
  GraduationCap,
  Linkedin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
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

  const handleEnter = (anchor?: string) => {
    setExiting(true);
    window.setTimeout(() => {
      onEnterWorkspace(anchor);
    }, 260);
  };

  return (
    <div
      className={`architectural-grid relative flex min-h-screen flex-col justify-between px-4 py-6 transition-all duration-300 sm:px-8 sm:py-8 ${
        exiting ? 'pointer-events-none scale-[0.985] opacity-0' : 'animate-stage-enter opacity-100'
      }`}
    >
      {/* Top Floating Coordinate Telemetry Bar */}
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)]">
          <Compass className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>{PROFILE.coordinates}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-muted)] sm:inline-flex">
            {PROFILE.cohortTag}
          </span>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </header>

      {/* Centered Asymmetric Editorial Split Card */}
      <main className="mx-auto my-8 w-full max-w-5xl">
        <div className="editorial-card relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          {/* Subtle architectural corner markers */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 font-mono text-[10px] text-[var(--text-faint)]"
          >
            + 00.1
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 font-mono text-[10px] text-[var(--text-faint)]"
          >
            FOLIO // 2027
          </span>

          <div className="grid grid-cols-1 items-center gap-8 pt-3 md:grid-cols-12 md:gap-10">
            {/* Left: Architectural Portrait Frame (5 cols) */}
            <div className="md:col-span-5">
              <div className="relative mx-auto max-w-[300px]">
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2.5 shadow-[var(--card-shadow)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    <PortraitImage />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-secondary)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
                      AVAILABLE 2027
                    </span>
                    <span>GVPCDPGC • 8.3 CGPA</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Editorial Bio & Workspace Entry Gate (7 cols) */}
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
                {PROFILE.statusPill}
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {PROFILE.name}
              </h1>

              <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] sm:text-sm">
                {PROFILE.rolePositioning}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)]">
                {PROFILE.coverBio}
              </p>

              {/* Quick Social Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-mode="magnetic"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-mode="magnetic"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.links.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-mode="magnetic"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary-border)] hover:text-[var(--accent-secondary)]"
                >
                  <Code2 className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span>CodeChef</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleEnter('#certifications')}
                  data-cursor-mode="magnetic"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-tertiary-border)] hover:text-[var(--accent-tertiary)]"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                  <span>Coursera</span>
                </button>
              </div>

              {/* Primary Magnetic Gate CTA + Secondary Resume Link */}
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-6">
                <button
                  type="button"
                  onClick={() => handleEnter()}
                  data-cursor-mode="magnetic"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 font-display text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg dark:text-[#090D16]"
                >
                  <span>Enter Portfolio Workspace</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-mode="magnetic"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
                >
                  <FileDown className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Editorial Coordinate Footnote */}
      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-faint)]">
        <span>{PROFILE.monogram} // ARCHITECTURAL ENGINEERING SHOWCASE</span>
        <span>06 FLAGSHIP SYSTEMS • 09 VERIFIED CREDENTIALS</span>
      </footer>
    </div>
  );
};
