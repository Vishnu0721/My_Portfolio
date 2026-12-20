import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Briefcase,
  Calendar,
  CheckCircle2,
  FolderGit2,
  MapPin,
  X,
} from 'lucide-react';
import { assetUrl, ExperienceItem, PROJECTS, ProjectItem } from '../data/portfolio';

interface ExperienceModalProps {
  experience: ExperienceItem | null;
  onClose: () => void;
  onOpenCaseStudy?: (project: ProjectItem) => void;
}

export const ExperienceModal: React.FC<ExperienceModalProps> = ({
  experience,
  onClose,
  onOpenCaseStudy,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [experience?.id]);

  useEffect(() => {
    if (!experience) return;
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
  }, [experience, onClose]);

  if (!experience || typeof document === 'undefined') return null;

  const hasCert = Boolean(experience.certificatePath && experience.certificatePath.trim().length > 0);
  const linkedProjects = (experience.linkedProjectIds ?? [])
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exp-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[9990] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="editorial-card relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl shadow-2xl"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                <Briefcase className="h-3 w-3" />
                {experience.type}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                <Calendar className="h-3 w-3 text-[var(--accent-primary)]" />
                {experience.period}
              </span>
            </div>
            <h2
              id="exp-modal-title"
              className="mt-1 truncate font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
            >
              {experience.role} —{' '}
              <span className="text-[var(--accent-primary)]">{experience.company}</span>
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close internship details (ESC)"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Split Content */}
        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto bg-[var(--bg-subtle)] p-4 sm:p-6 lg:grid-cols-12">
          {/* Left: Internship Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{experience.location}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {experience.summary}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                Key Contributions
              </h3>
              <ul className="mt-3 space-y-2.5">
                {experience.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-muted)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {experience.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Shipped Projects OR Internship Certificate */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 lg:col-span-7">
            {hasCert ? (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                    <Award className="h-4 w-4 text-[var(--accent-primary)]" />
                    {experience.certificateTitle}
                  </span>
                  {experience.certificateBadge && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                      <BadgeCheck className="h-3 w-3" />
                      {experience.certificateBadge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 items-center justify-center rounded-lg bg-[var(--bg-subtle)] p-2">
                  {!imgFailed && experience.certificatePath ? (
                    <img
                      src={assetUrl(experience.certificatePath)}
                      alt={experience.certificateTitle || experience.company}
                      onError={() => setImgFailed(true)}
                      className="max-h-[56vh] w-auto max-w-full rounded-md border border-[var(--border-hairline)] bg-white object-contain shadow-xs"
                    />
                  ) : (
                    <div className="p-8 text-center font-mono text-xs text-[var(--text-muted)]">
                      Certificate preview unavailable.
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                    <FolderGit2 className="h-4 w-4 text-[var(--accent-primary)]" />
                    Shipped Systems ({linkedProjects.length})
                  </span>
                  {experience.certificateBadge && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                      <BadgeCheck className="h-3 w-3" />
                      {experience.certificateBadge}
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  {linkedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                          {proj.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {proj.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[var(--text-faint)]">
                          {proj.stack.join(' · ')}
                        </span>
                        {onOpenCaseStudy && (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenCaseStudy(proj);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:opacity-90 dark:text-[#090D16]"
                          >
                            <span>Open Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-[11px] text-[var(--text-faint)] sm:px-6">
          <span>{experience.company} • Verified Internship Record</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>,
    document.body
  );
};
