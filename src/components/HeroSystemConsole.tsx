import React from 'react';
import { Code2, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { PortraitImage } from './PortraitImage';

export const HeroSystemConsole: React.FC = () => {
  return (
    <div
      className="editorial-card mx-auto w-full max-w-[308px] rounded-[4px] p-3.5 lg:ml-auto lg:mr-0"
      aria-label="Bathakari Vishnu profile card and verified links"
    >
      {/* Portrait Frame (compact chest-up editorial crop) */}
      <div className="relative aspect-[6/5] w-full overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
        <PortraitImage objectPositionClass="object-center" />
      </div>

      {/* Concise Identity Line */}
      <div className="mt-3 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
        <div className="min-w-0 truncate font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
          {PROFILE.name}
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
          <span className="h-1.5 w-1.5 rounded-[2px] bg-[var(--accent-secondary)]" />
          ONLINE
        </span>
      </div>

      {/* Verified Social Dock: LinkedIn, GitHub, CodeChef */}
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        <a
          href={PROFILE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bathakari Vishnu LinkedIn profile"
          className="group inline-flex items-center justify-center gap-1 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-2 font-mono text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
        >
          <Linkedin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
          <span>LinkedIn</span>
        </a>

        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bathakari Vishnu GitHub profile"
          className="group inline-flex items-center justify-center gap-1 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-2 font-mono text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
        >
          <Github className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
          <span>GitHub</span>
        </a>

        <a
          href={PROFILE.links.codechef}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bathakari Vishnu CodeChef profile"
          className="group inline-flex items-center justify-center gap-1 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-2 font-mono text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary-border)] hover:text-[var(--accent-secondary)]"
        >
          <Code2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
          <span>CodeChef</span>
        </a>
      </div>
    </div>
  );
};
