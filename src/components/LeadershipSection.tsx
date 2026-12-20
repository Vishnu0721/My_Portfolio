import React, { useEffect, useState } from 'react';
import {
  Atom,
  ChevronRight,
  GraduationCap,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { EDUCATION, LEADERSHIP_ITEMS } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

const LEDGER_ROWS = [
  {
    index: 0,
    title: 'Google Student Ambassador (2026, Semester 2)',
    subtitle: 'Campus Ambassador · GVPCDPGC (A)',
    tag: "GSA '26",
  },
  {
    index: 1,
    title: '2nd Prize — AQVH National Quantum Computing Hackathon',
    subtitle: 'National Competition · QuantumViz',
    tag: '2ND PRIZE',
  },
  {
    index: 2,
    title: 'National Hackathon Finalist & Team Lead',
    subtitle: 'Lendi Finalist & TalentAP Top 40',
    tag: 'TOP 40',
  },
  {
    index: 3,
    title: 'Community & Event Leadership',
    subtitle: 'Eagers Coding Club & 24-Hr Hackathon',
    tag: '200+',
  },
] as const;

const FunnelVisual: React.FC = () => {
  const stages = [
    { label: 'Applicants', meta: 'National Pool', active: false },
    { label: 'Shortlisted', meta: 'Tech Review', active: false },
    { label: 'Top 40', meta: 'TalentAP', active: true },
    { label: 'Finalist', meta: 'Lendi', active: true },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 dark:border-slate-800 dark:bg-[#090D16]">
      <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
        <span>Hackathon Progression Funnel</span>
        <span className="text-[#2563EB] dark:text-[#38BDF8]">Team Lead</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-2">
        {stages.map((stage, idx) => (
          <div key={stage.label} className="relative flex items-center">
            <div
              className={`w-full rounded-xl border p-3 transition-all ${
                stage.active
                  ? 'border-[#2563EB]/45 bg-blue-50/70 shadow-xs dark:border-[#38BDF8]/45 dark:bg-sky-400/10'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`h-2 w-2 rounded-full ${
                    stage.active
                      ? 'bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.6)] dark:bg-[#38BDF8]'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
                <span className="font-mono text-[9px] text-[var(--text-faint)]">
                  0{idx + 1}
                </span>
              </div>
              <div
                className={`mt-2 font-display text-sm font-bold ${
                  stage.active
                    ? 'text-[#2563EB] dark:text-[#38BDF8]'
                    : 'text-[var(--text-primary)]'
                }`}
              >
                {stage.label}
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                {stage.meta}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DualImpactChart: React.FC = () => {
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setAnimateBars(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <div className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 dark:border-slate-800 dark:bg-[#090D16]">
      <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
        <span className="inline-flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" />
          Campus Leadership Reach
        </span>
        <span className="text-[#059669] dark:text-[#10B981]">Verified Scale</span>
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--text-primary)]">
              Eagers Coding Club Lead
            </span>
            <span className="font-mono font-bold text-[#2563EB] dark:text-[#38BDF8]">
              100+ Members
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              style={{ width: animateBars ? '55%' : '8%' }}
              className="h-full rounded-full bg-[#2563EB] transition-all duration-700 ease-out dark:bg-[#38BDF8]"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--text-primary)]">
              24-Hour Hackathon Core Lead
            </span>
            <span className="font-mono font-bold text-[#059669] dark:text-[#10B981]">
              200+ Participants
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              style={{ width: animateBars ? '92%' : '12%' }}
              className="h-full rounded-full bg-[#059669] transition-all duration-700 ease-out dark:bg-[#10B981]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const LeadershipSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeItem = LEADERSHIP_ITEMS[activeIndex] ?? LEADERSHIP_ITEMS[0];

  return (
    <section
      id="leadership"
      className="border-t border-[var(--border-hairline)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                04 · Leadership &amp; Recognition
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Community Impact &amp; National Recognition
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:self-auto">
              <GraduationCap className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
              <div className="font-mono text-xs">
                <span className="font-semibold text-[var(--text-primary)]">
                  B.Tech CSE · {EDUCATION.institution}
                </span>{' '}
                <span className="font-bold text-[#059669] dark:text-[#10B981]">
                  • {EDUCATION.cgpa} CGPA
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 2-Column Interactive Impact Spotlight */}
        <ScrollReveal delayMs={40}>
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left Column: 4 Selectable Achievement Rows */}
            <div className="flex flex-col justify-between gap-3">
              {LEDGER_ROWS.map((row) => {
                const isActive = activeIndex === row.index;
                return (
                  <button
                    key={row.title}
                    type="button"
                    onClick={() => setActiveIndex(row.index)}
                    onMouseEnter={() => setActiveIndex(row.index)}
                    aria-pressed={isActive}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-slate-200 border-l-4 border-l-[#2563EB] bg-white shadow-sm dark:border-slate-800 dark:border-l-[#38BDF8] dark:bg-slate-900'
                        : 'border-slate-200/70 bg-white/60 hover:border-slate-300 hover:bg-white dark:border-slate-800/70 dark:bg-slate-900/50 dark:hover:border-slate-700 dark:hover:bg-slate-900'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                            isActive
                              ? 'text-[#2563EB] dark:text-[#38BDF8]'
                              : 'text-[var(--text-faint)]'
                          }`}
                        >
                          0{row.index + 1} · {row.tag}
                        </span>
                      </div>
                      <h3
                        className={`mt-1 font-display text-base font-bold transition-colors sm:text-lg ${
                          isActive
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {row.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[var(--text-faint)]">
                        {row.subtitle}
                      </p>
                    </div>

                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? 'translate-x-0.5 text-[#2563EB] dark:text-[#38BDF8]'
                          : 'text-[var(--text-faint)] group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Dynamic Visual Spotlight Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              {/* Top Custom Micro-Visualization */}
              <div>
                {activeIndex === 0 && (
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#FAFAF8] dark:border-slate-800 dark:bg-[#090D16]">
                    <div className="google-top-stripe h-1.5 w-full" />
                    <div className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold tracking-wider text-[var(--text-primary)]">
                          GSA · 2026
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#059669] dark:text-[#10B981]">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#059669] dark:bg-[#10B981]" />
                          Active Cohort
                        </span>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-faint)]">
                            Campus Digital ID
                          </div>
                          <div className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                            Bathakari Vishnu
                          </div>
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--text-primary)] dark:border-slate-700 dark:bg-slate-900">
                            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                            <span>GVPCDPGC (A)</span>
                          </div>
                        </div>

                        <div
                          aria-hidden="true"
                          className="grid h-14 w-14 shrink-0 grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <span className="rounded-sm bg-[#4285F4]" />
                          <span className="rounded-sm bg-[#EA4335]" />
                          <span className="rounded-sm bg-[#FBBC05]" />
                          <span className="rounded-sm bg-[#34A853]" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeIndex === 1 && (
                  <div className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 dark:border-slate-800 dark:bg-[#090D16]">
                    <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Atom className="h-3.5 w-3.5 text-[#4F46E5] dark:text-[#818CF8]" />
                        National Quantum Computing Hackathon
                      </span>
                      <span className="text-[#4F46E5] dark:text-[#818CF8]">Podium Rank</span>
                    </div>

                    {/* Minimal 3-bar Podium Visualization */}
                    <div className="grid grid-cols-3 items-end gap-3 pt-4">
                      {/* 2ND Place Highlighted */}
                      <div className="flex flex-col items-center">
                        <span className="mb-1.5 font-mono text-xs font-bold text-[#4F46E5] dark:text-[#818CF8]">
                          2ND
                        </span>
                        <div className="flex h-24 w-full items-center justify-center rounded-t-xl border border-[#4F46E5]/50 bg-gradient-to-t from-[#4F46E5]/20 to-[#2563EB]/25 shadow-[0_0_24px_-6px_rgba(79,70,229,0.45)] dark:border-[#818CF8]/60 dark:from-[#818CF8]/20 dark:to-[#38BDF8]/25">
                          <Trophy className="h-5 w-5 text-[#4F46E5] dark:text-[#818CF8]" />
                        </div>
                      </div>

                      {/* 1ST */}
                      <div className="flex flex-col items-center">
                        <span className="mb-1.5 font-mono text-[11px] font-semibold text-[var(--text-faint)]">
                          1ST
                        </span>
                        <div className="h-32 w-full rounded-t-xl border border-slate-200 bg-slate-200/70 dark:border-slate-800 dark:bg-slate-800/70" />
                      </div>

                      {/* 3RD */}
                      <div className="flex flex-col items-center">
                        <span className="mb-1.5 font-mono text-[11px] font-semibold text-[var(--text-faint)]">
                          3RD
                        </span>
                        <div className="h-16 w-full rounded-t-xl border border-slate-200 bg-slate-200/70 dark:border-slate-800 dark:bg-slate-800/70" />
                      </div>
                    </div>
                  </div>
                )}

                {activeIndex === 2 && <FunnelVisual />}

                {activeIndex === 3 && <DualImpactChart />}
              </div>

              {/* Active Achievement Copy */}
              <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8]">
                  {activeItem.organization} · {activeItem.badge}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {activeItem.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {activeItem.description}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
