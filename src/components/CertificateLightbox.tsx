import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, BadgeCheck, ChevronLeft, ChevronRight, Clock, X } from 'lucide-react';
import { assetUrl, CERTIFICATES, CertificateItem } from '../data/portfolio';

interface CertificateLightboxProps {
  certificate: CertificateItem | null;
  onClose: () => void;
  onSelectCertificate?: (cert: CertificateItem) => void;
}

export const CertificateLightbox: React.FC<CertificateLightboxProps> = ({
  certificate,
  onClose,
  onSelectCertificate,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const currentIdx = certificate
    ? CERTIFICATES.findIndex((c) => c.id === certificate.id)
    : -1;

  const goPrev = useCallback(() => {
    if (!onSelectCertificate || currentIdx < 0) return;
    const prevIdx = (currentIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length;
    onSelectCertificate(CERTIFICATES[prevIdx]);
  }, [currentIdx, onSelectCertificate]);

  const goNext = useCallback(() => {
    if (!onSelectCertificate || currentIdx < 0) return;
    const nextIdx = (currentIdx + 1) % CERTIFICATES.length;
    onSelectCertificate(CERTIFICATES[nextIdx]);
  }, [currentIdx, onSelectCertificate]);

  useEffect(() => {
    setImgFailed(false);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      } else if (event.key === 'ArrowRight') {
        goNext();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose, goPrev, goNext]);

  if (!certificate || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-[9990] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="editorial-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <Award className="h-3.5 w-3.5" />
                {certificate.issuer}
              </span>
              {certificate.comingSoon ? (
                <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-tertiary)]">
                  <Clock className="h-3 w-3" />
                  {certificate.badge}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                  <BadgeCheck className="h-3 w-3" />
                  {certificate.badge}
                </span>
              )}
              {currentIdx >= 0 && (
                <span className="font-mono text-[10px] text-[var(--text-faint)]">
                  {String(currentIdx + 1).padStart(2, '0')} /{' '}
                  {String(CERTIFICATES.length).padStart(2, '0')}
                </span>
              )}
            </div>
            <h2
              id="cert-lightbox-title"
              className="mt-1 truncate font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
            >
              {certificate.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {onSelectCertificate && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous certificate"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next certificate"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close certificate lightbox (ESC)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Full-fit Certificate Viewport */}
        <div className="flex flex-1 items-center justify-center overflow-hidden bg-[var(--bg-subtle)] p-3 sm:p-5">
          {certificate.comingSoon || !certificate.imagePath ? (
            <div className="w-full max-w-lg rounded-2xl border border-[var(--accent-tertiary-border)] bg-[var(--bg-surface)] p-8 text-center shadow-sm">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] text-[var(--accent-tertiary)]">
                <Clock className="h-5 w-5" />
              </div>
              <div className="mt-3 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-tertiary)]">
                {certificate.issuer} • {certificate.scoreOrMeta}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                {certificate.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {certificate.description}
              </p>
              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-tertiary-border)] bg-[var(--accent-tertiary-soft)] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--accent-tertiary)]">
                <Clock className="h-3.5 w-3.5" />
                <span>Coming Soon!</span>
              </div>
            </div>
          ) : !imgFailed ? (
            <img
              key={certificate.imagePath}
              src={assetUrl(certificate.imagePath)}
              alt={`${certificate.issuer} — ${certificate.title} certificate`}
              onError={() => setImgFailed(true)}
              className="max-h-[68vh] w-auto max-w-full rounded-lg border border-[var(--border-hairline)] bg-white object-contain shadow-sm"
            />
          ) : (
            <div className="w-full max-w-lg rounded-2xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center">
              <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                <Award className="h-5 w-5" />
              </div>
              <div className="mt-3 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                {certificate.issuer} • {certificate.scoreOrMeta}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                {certificate.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{certificate.description}</p>
            </div>
          )}
        </div>

        {/* Concise Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-[11px] text-[var(--text-muted)] sm:px-6">
          <span className="truncate font-medium text-[var(--text-primary)]">
            {certificate.scoreOrMeta}
          </span>
          <span className="shrink-0 text-[var(--text-faint)]">← / → Switch • ESC Close</span>
        </div>
      </div>
    </div>,
    document.body
  );
};
