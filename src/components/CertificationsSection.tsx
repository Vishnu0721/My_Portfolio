import React from 'react';
import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react';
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
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
                Click any credential row below to open the full-screen certificate lightbox.
              </p>
            </div>

            <span className="self-start rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text-muted)] sm:self-auto">
              0{CERTIFICATES.length} Verified Records
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, idx) => (
            <ScrollReveal key={cert.id} delayMs={idx * 45}>
              <button
                type="button"
                data-cursor-mode="certificate"
                onClick={() => onSelectCertificate(cert)}
                className="editorial-card group flex h-full w-full flex-col justify-between rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      <Award className="h-3.5 w-3.5" />
                      {cert.issuer}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                      <BadgeCheck className="h-3 w-3" />
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {cert.scoreOrMeta}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 font-mono text-xs">
                  <span className="text-[var(--text-faint)]">{cert.category}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)]">
                    <span>View Certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
