import React from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroSystemConsole } from './HeroSystemConsole';

const INLINE_PROOF_ITEMS = [
  { metric: '8.3 CGPA', detail: "GVPCDPGC '27" },
  { metric: '2nd Prize', detail: 'AQVH Quantum' },
  { metric: "GSA '26", detail: 'Campus Lead' },
  { metric: '500+ Solved', detail: 'CodeChef DSA' },
];

const CORE_STACK = ['React', 'FastAPI', 'PyTorch', 'AWS', 'Three.js', 'Python'];

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] py-10 sm:py-12 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[var(--accent-primary)]/8 blur-[100px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.22fr_0.78fr] lg:gap-10 lg:px-8">
        {/* Left Column: Engineering Proof & Direct Profile Links */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
            <span>{PROFILE.statusPill}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            Systems Built to Observe &amp; Respond
          </h1>

          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--text-muted)] sm:text-xl">
            Software engineer building full-stack platforms, AWS pipelines, and applied AI that turn
            live signals into automated action.
          </p>

          {/* Compact Inline Telemetry Proof Row */}
          <div className="editorial-card mt-7 grid grid-cols-2 divide-y divide-[var(--border-hairline)] rounded-xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {INLINE_PROOF_ITEMS.map((item) => (
              <div key={item.metric} className="px-3.5 py-3">
                <div className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                  {item.metric}
                </div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-[var(--text-muted)]">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Core Stack Row */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              Core Stack
            </span>
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Primary Action CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              data-cursor-mode="magnetic"
              className="group inline-flex items-center gap-2 rounded-[4px] bg-[var(--accent-primary)] px-5 py-2.5 font-display text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95 dark:text-[var(--bg-canvas)]"
            >
              <span>Inspect Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              data-cursor-mode="magnetic"
              className="group inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Right Column: Clean Portrait & Social Dock */}
        <div className="min-w-0 w-full">
          <HeroSystemConsole />
        </div>
      </div>
    </section>
  );
};
