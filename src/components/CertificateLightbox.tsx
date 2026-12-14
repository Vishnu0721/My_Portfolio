import React, { useEffect, useRef, useState } from 'react';
import { Award, BadgeCheck, X } from 'lucide-react';
import { CertificateItem } from '../data/portfolio';

interface CertificateLightboxProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export const CertificateLightbox: React.FC<CertificateLightboxProps> = ({
  certificate,
  onClose,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!certificate) return;
    setImgFailed(false);
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="editorial-card animate-stage-enter relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <Award className="h-3.5 w-3.5" />
                {certificate.issuer}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                <BadgeCheck className="h-3 w-3" />
                {certificate.badge}
              </span>
            </div>
            <h2
              id="cert-lightbox-title"
              className="mt-1.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
            >
              {certificate.title}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate lightbox (ESC)"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* High-Resolution Certificate Stage */}
        <div className="flex-1 overflow-y-auto bg-[var(--bg-subtle)] p-4 sm:p-6">
          <div className="flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 sm:min-h-[420px]">
            {!imgFailed ? (
              <img
                src={certificate.imagePath}
                alt={`${certificate.issuer} — ${certificate.title} certificate`}
                onError={() => setImgFailed(true)}
                className="max-h-[60vh] w-auto rounded-lg object-contain"
              />
            ) : (
              /* Clean Architectural Framed Preview Fallback */
              <div className="w-full max-w-xl rounded-2xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-6 text-center sm:p-10">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                  <Award className="h-6 w-6" />
                </div>
                <div className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                  {certificate.issuer} // {certificate.scoreOrMeta}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {certificate.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {certificate.description}
                </p>
                <div className="mt-5 inline-block rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-faint)]">
                  Asset path ready: public{certificate.imagePath}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Credential Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3.5 font-mono text-xs text-[var(--text-muted)] sm:px-6">
          <span>
            <strong className="text-[var(--text-primary)]">{certificate.scoreOrMeta}</strong> •{' '}
            {certificate.description}
          </span>
          <span className="shrink-0 text-[var(--text-faint)]">Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};
