import React from 'react';
import {
  Check,
  Code2,
  Copy,
  FileDown,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface ActionFooterProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export const ActionFooter: React.FC<ActionFooterProps> = ({ onCopyEmail, emailCopied }) => {
  return (
    <footer
      id="contact"
      className="border-t border-[var(--border-hairline)] pt-16 pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="editorial-card rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
                  RECRUITER ACTION CONSOLE // B.TECH CSE 2027
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Let&apos;s build resilient, intelligent software together.
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  Open to Software Development Engineer (Full-Stack &amp; Cloud) and Applied AI
                  roles. Reach out directly for architecture walkthroughs, technical interviews, or
                  engineering collaborations.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:min-w-[310px]">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  data-cursor-mode="magnetic"
                  className="inline-flex items-center justify-between gap-3 rounded-xl bg-[var(--accent-primary)] px-4 py-3.5 font-mono text-xs font-semibold text-white shadow-sm transition-all hover:opacity-90 dark:text-[#090D16]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{PROFILE.email}</span>
                  </span>
                  {emailCopied ? (
                    <span className="inline-flex items-center gap-1 rounded bg-white/20 px-2 py-0.5 dark:bg-black/15">
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded bg-white/20 px-2 py-0.5 dark:bg-black/15">
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </span>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.phoneHref}
                    data-cursor-mode="magnetic"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    <span>{PROFILE.phone}</span>
                  </a>

                  <a
                    href={PROFILE.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-mode="magnetic"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3.5 py-2.5 font-mono text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:opacity-85"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--text-primary)]"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--text-primary)]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.links.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent-secondary-border)] hover:text-[var(--text-primary)]"
                >
                  <Code2 className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span>CodeChef ({PROFILE.links.codechefBadge})</span>
                </a>

                <a
                  href={PROFILE.links.coursera}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent-tertiary-border)] hover:text-[var(--text-primary)]"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                  <span>Coursera</span>
                </a>
              </div>

              <p className="font-mono text-xs text-[var(--text-faint)]">
                {PROFILE.monogram} • {PROFILE.name} • {PROFILE.location}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};
