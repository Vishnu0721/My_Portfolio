import React, { useState } from 'react';
import { ArrowUpRight, Award, BadgeCheck, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { assetUrl, CERTIFICATES, CertificateItem } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface CertificationsSectionProps {
  onSelectCertificate: (cert: CertificateItem) => void;
}

type CertCategoryFilter =
  | 'All'
  | 'Academic & NPTEL'
  | 'Hackathon & Leadership'
  | 'Industry & Coding';

const FILTER_TABS: Array<{ id: CertCategoryFilter; label: string }> = [
  { id: 'All', label: 'All' },
  { id: 'Academic & NPTEL', label: 'NPTEL' },
  { id: 'Hackathon & Leadership', label: 'Leadership & Awards' },
  { id: 'Industry & Coding', label: 'Industry & Coding' },
];

const RowHoverPreview: React.FC<{ cert: CertificateItem; flipBelow?: boolean }> = ({
  cert,
  flipBelow = false,
}) => {
  const [failed, setFailed] = useState(false);

  const verticalPos = flipBelow ? 'top-full mt-2' : 'bottom-full mb-2';

  if (cert.comingSoon || !cert.imagePath) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-6 ${verticalPos} z-30 hidden w-[180px] scale-95 overflow-hidden rounded-xl border border-[var(--accent-tertiary-border)] bg-[var(--bg-surface)] p-1.5 opacity-0 shadow-xl transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:block`}
      >
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-lg bg-[var(--bg-subtle)] p-3 text-center">
          <Clock className="h-5 w-5 text-[var(--accent-tertiary)]" />
          <span className="mt-1.5 font-mono text-[10px] font-bold text-[var(--text-primary)]">
            Awaiting Official Issue
          </span>
          <span className="mt-0.5 font-mono text-[9px] text-[var(--text-muted)]">
            {cert.issuer} Cohort &apos;26
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute right-6 ${verticalPos} z-30 hidden w-[180px] scale-95 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 opacity-0 shadow-xl transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:block`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--bg-subtle)]">
        {!failed ? (
          <img
            src={assetUrl(cert.imagePath)}
            alt=""
            onError={() => setFailed(true)}
            className="h-full w-full bg-white object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center">
            <Award className="h-5 w-5 text-[var(--accent-primary)]" />
            <span className="mt-1 font-mono text-[9px] font-semibold text-[var(--text-muted)]">
              {cert.issuer}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  onSelectCertificate,
}) => {
  const [filter, setFilter] = useState<CertCategoryFilter>('All');
  const [showAll, setShowAll] = useState(false);

  const highlightCertificates = CERTIFICATES.filter((c) => c.highlight);
  const filteredCertificates =
    filter === 'All'
      ? showAll
        ? CERTIFICATES
        : highlightCertificates.length >= 4
          ? highlightCertificates.slice(0, 4)
          : CERTIFICATES.slice(0, 4)
      : CERTIFICATES.filter((c) => c.category === filter);

  return (
    <section
      id="certifications"
      className="border-t border-[var(--border-hairline)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                05 · Verified Credentials
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Certifications &amp; Competitive Milestones
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                Hover to preview or click any credential row to open the full certificate lightbox.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter certifications by category"
              className="inline-flex flex-wrap gap-1.5 self-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 shadow-xs lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[var(--accent-primary)] text-white shadow-xs dark:text-[#090D16]'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={40}>
          <div className="editorial-card overflow-visible rounded-2xl">
            <div className="hidden grid-cols-12 gap-4 rounded-t-2xl border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-faint)] md:grid">
              <div className="col-span-2">Issuer</div>
              <div className="col-span-5">Credential</div>
              <div className="col-span-3">Achievement / Score</div>
              <div className="col-span-2 text-right">Inspect</div>
            </div>

            <div className="divide-y divide-[var(--border-hairline)]">
              {filteredCertificates.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  data-cursor-mode="inspect"
                  onClick={() => onSelectCertificate(cert)}
                  className="group relative grid w-full grid-cols-1 items-center gap-2 px-5 py-3.5 text-left transition-colors hover:bg-[var(--bg-subtle)]/80 focus:outline-none focus-visible:bg-[var(--bg-subtle)] md:grid-cols-12 md:gap-4 md:px-6"
                >
                  <div className="flex items-center gap-2.5 md:col-span-2">
                    <span className="font-mono text-[11px] text-[var(--text-faint)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
                      {cert.issuer}
                    </span>
                  </div>

                  <div className="md:col-span-5">
                    <div className="font-display text-base font-bold text-[var(--text-primary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]">
                      {cert.title}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:col-span-3">
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                      <BadgeCheck className="h-3 w-3" />
                      {cert.badge}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {cert.scoreOrMeta}
                    </span>
                  </div>

                  <div className="flex items-center justify-end md:col-span-2">
                    {cert.comingSoon ? (
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-tertiary)]">
                        <Clock className="h-3.5 w-3.5" />
                        <span>Coming Soon!</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                        <span>View Certificate</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    )}
                  </div>

                  {/* Positioned Hover Preview Thumbnail (above or below row, never covering row text) */}
                  <RowHoverPreview cert={cert} flipBelow={idx < 2} />
                </button>
              ))}
            </div>

            {filter === 'All' && CERTIFICATES.length > 4 && (
              <div className="flex items-center justify-center rounded-b-2xl border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-4 py-3">
                <button
                  type="button"
                  aria-expanded={showAll}
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  {showAll ? (
                    <>
                      <span>Show 4 highlights</span>
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      <span>View all {CERTIFICATES.length}</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
