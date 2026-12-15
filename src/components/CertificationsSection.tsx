import React from 'react';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { CERTIFICATES, CertificateItem } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface CertificationsSectionProps {
  onSelectCertificate: (cert: CertificateItem) => void;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  onSelectCertificate,
}) => {
  return (
    <section
      id="certifications"
      className="border-t border-[var(--border-hairline)] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                05 // Verified Credentials
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Certifications &amp; Competitive Milestones
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                Click any row to inspect the certificate.
              </p>
            </div>

            <span className="self-start rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text-muted)] sm:self-auto">
              {String(CERTIFICATES.length).padStart(2, '0')} Verified Records
            </span>
          </div>
        </ScrollReveal>

        {/* Clean Architectural Ledger */}
        <ScrollReveal delayMs={60}>
          <div className="editorial-card overflow-hidden rounded-2xl">
            <div className="hidden grid-cols-12 gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-faint)] md:grid">
              <div className="col-span-2">Issuer</div>
              <div className="col-span-5">Credential</div>
              <div className="col-span-3">Achievement / Score</div>
              <div className="col-span-2 text-right">Inspect</div>
            </div>

            <div className="divide-y divide-[var(--border-hairline)]">
              {CERTIFICATES.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  data-cursor-mode="certificate"
                  onClick={() => onSelectCertificate(cert)}
                  className="group grid w-full grid-cols-1 items-center gap-2 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-subtle)]/75 focus:outline-none focus-visible:bg-[var(--bg-subtle)] md:grid-cols-12 md:gap-4 md:px-6"
                >
                  {/* Issuer */}
                  <div className="flex items-center gap-2.5 md:col-span-2">
                    <span className="font-mono text-[11px] text-[var(--text-faint)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
                      {cert.issuer}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="md:col-span-5">
                    <div className="font-display text-base font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                      {cert.title}
                    </div>
                  </div>

                  {/* Badge + Score */}
                  <div className="flex flex-wrap items-center gap-2 md:col-span-3">
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                      <BadgeCheck className="h-3 w-3" />
                      {cert.badge}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {cert.scoreOrMeta}
                    </span>
                  </div>

                  {/* Action */}
                  <div className="flex items-center justify-end md:col-span-2">
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      <span>View Certificate</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
