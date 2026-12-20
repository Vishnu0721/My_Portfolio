import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Cpu, Layers, ShieldCheck, Zap } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface EngineeringPrinciplesBandProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const SlidingWindowDiagram: React.FC<{ active: boolean }> = ({ active }) => {
  const bars = [
    { x: 24, h: 16, peak: false },
    { x: 46, h: 36, peak: true }, // Single transient spike
    { x: 68, h: 18, peak: false },
    { x: 90, h: 34, peak: true },
    { x: 112, h: 38, peak: true },
    { x: 134, h: 36, peak: true },
  ];

  return (
    <svg
      viewBox="0 0 240 62"
      aria-hidden="true"
      className={`h-14 w-full rounded-lg border border-white/10 bg-[#060911]/85 p-1 ${
        active ? '' : 'principle-paused'
      }`}
    >
      {/* Threshold Line */}
      <line
        x1="14"
        y1="26"
        x2="156"
        y2="26"
        stroke="#38BDF8"
        strokeOpacity="0.45"
        strokeDasharray="3 3"
        strokeWidth="1"
      />
      {bars.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={50 - bar.h}
          width="12"
          height={bar.h}
          rx="2.5"
          fill={bar.peak ? '#38BDF8' : '#334155'}
          fillOpacity={bar.peak ? 0.9 : 0.75}
        />
      ))}
      {/* Sliding 3-tick window */}
      <rect
        x="20"
        y="9"
        width="64"
        height="44"
        rx="4"
        fill="none"
        stroke="#10B981"
        strokeWidth="1.4"
        className="principle-window-anim"
      />
      <text x="166" y="24" className="fill-slate-400 font-mono text-[8px]">
        3/3 CHECKS
      </text>
      <text x="166" y="38" className="fill-emerald-400 font-mono text-[9px] font-bold">
        ALERT OK ✓
      </text>
    </svg>
  );
};

const TwoGateCheckDiagram: React.FC<{ active: boolean }> = ({ active }) => (
  <svg
    viewBox="0 0 240 62"
    aria-hidden="true"
    className={`h-14 w-full rounded-lg border border-white/10 bg-[#060911]/85 p-1 ${
      active ? '' : 'principle-paused'
    }`}
  >
    {/* Gate 1: UI Tree */}
    <rect
      x="12"
      y="8"
      width="74"
      height="20"
      rx="4"
      fill="#111827"
      stroke="#38BDF8"
      strokeOpacity="0.5"
    />
    <text x="20" y="21" className="fill-sky-300 font-mono text-[8px] font-semibold">
      01 UI TREE ✓
    </text>

    {/* Gate 2: OCR */}
    <rect
      x="12"
      y="34"
      width="74"
      height="20"
      rx="4"
      fill="#111827"
      stroke="#818CF8"
      strokeOpacity="0.55"
    />
    <text x="20" y="47" className="fill-indigo-300 font-mono text-[8px] font-semibold">
      02 OCR MATCH ✓
    </text>

    {/* Converging Connectors */}
    <path d="M86 18 L116 31 L142 31" fill="none" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.4" />
    <path d="M86 44 L116 31" fill="none" stroke="#818CF8" strokeOpacity="0.6" strokeWidth="1.4" />
    <circle cx="116" cy="31" r="4" fill="#10B981" className="principle-gate-anim" />

    {/* Final Safe Send Gate */}
    <rect
      x="144"
      y="18"
      width="84"
      height="26"
      rx="5"
      fill="#064E3B"
      fillOpacity="0.55"
      stroke="#10B981"
      strokeWidth="1.2"
    />
    <text x="155" y="34" className="fill-emerald-300 font-mono text-[9px] font-bold">
      SAFE SEND ✓
    </text>
  </svg>
);

const DualModelAgreementDiagram: React.FC<{ active: boolean }> = ({ active }) => (
  <svg
    viewBox="0 0 240 62"
    aria-hidden="true"
    className={`h-14 w-full rounded-lg border border-white/10 bg-[#060911]/85 p-1 ${
      active ? '' : 'principle-paused'
    }`}
  >
    <rect
      x="12"
      y="8"
      width="82"
      height="20"
      rx="4"
      fill="#111827"
      stroke="#38BDF8"
      strokeOpacity="0.5"
    />
    <text x="19" y="21" className="fill-sky-300 font-mono text-[8px] font-semibold">
      MODEL A · 84%
    </text>

    <rect
      x="12"
      y="34"
      width="82"
      height="20"
      rx="4"
      fill="#111827"
      stroke="#818CF8"
      strokeOpacity="0.55"
    />
    <text x="19" y="47" className="fill-indigo-300 font-mono text-[8px] font-semibold">
      MODEL B · 91%
    </text>

    <line x1="94" y1="18" x2="132" y2="31" stroke="#38BDF8" strokeWidth="1.4" strokeOpacity="0.65" />
    <line x1="94" y1="44" x2="132" y2="31" stroke="#818CF8" strokeWidth="1.4" strokeOpacity="0.65" />

    <rect
      x="132"
      y="16"
      width="96"
      height="30"
      rx="5"
      fill="#064E3B"
      fillOpacity="0.45"
      stroke="#10B981"
      strokeWidth="1.2"
      className="principle-gate-anim"
    />
    <text x="142" y="34" className="fill-emerald-300 font-mono text-[8.5px] font-bold">
      AGREEMENT · HIGH
    </text>
  </svg>
);

const AwsPipelineDiagram: React.FC<{ active: boolean }> = ({ active }) => {
  const nodes = [
    { x: 10, label: 'S3' },
    { x: 66, label: 'LAMBDA' },
    { x: 126, label: 'DDB' },
    { x: 182, label: 'SNS' },
  ];

  return (
    <svg
      viewBox="0 0 240 62"
      aria-hidden="true"
      className={`h-14 w-full rounded-lg border border-white/10 bg-[#060911]/85 p-1 ${
        active ? '' : 'principle-paused'
      }`}
    >
      <line
        x1="28"
        y1="31"
        x2="212"
        y2="31"
        stroke="#38BDF8"
        strokeOpacity="0.4"
        strokeDasharray="4 4"
        strokeWidth="1.5"
      />
      <circle cx="28" cy="31" r="3.5" fill="#10B981" className="principle-packet-anim" />

      {nodes.map((node) => (
        <g key={node.label}>
          <rect
            x={node.x}
            y="18"
            width="46"
            height="26"
            rx="5"
            fill="#111827"
            stroke="#38BDF8"
            strokeOpacity="0.55"
          />
          <text
            x={node.x + 23}
            y="34"
            textAnchor="middle"
            className="fill-slate-100 font-mono text-[8px] font-bold"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

const PRINCIPLES = [
  {
    code: '01',
    title: 'Suppress Transient Noise Before Paging',
    projectId: 'wiot',
    projectLabel: 'wIoT Fleet Control',
    icon: ShieldCheck,
    explanation:
      'Instead of firing noisy false alerts on a single CPU spike, wIoT tracks sliding-window anomalies across consecutive Socket.IO heartbeats before dispatching automated recovery.',
  },
  {
    code: '02',
    title: 'Verify Visual State Before Executing',
    projectId: 'winspark',
    projectLabel: 'winSpark Automation',
    icon: Cpu,
    explanation:
      'Webhook-triggered UI automation checks both the Windows accessibility tree and an OCR target verification gate so shifted desktop focus never sends to the wrong thread.',
  },
  {
    code: '03',
    title: 'Pair Models Against Single-View Blind Spots',
    projectId: 'phantomguard',
    projectLabel: 'PhantomGuard & Disaster AI',
    icon: Layers,
    explanation:
      'PhantomGuard pairs LightGBM demand forecasting with fault-pattern anomaly detection (79% accuracy); Disaster AI pairs CLIP semantics with MobileNetV2 spatial features.',
  },
  {
    code: '04',
    title: 'Decouple Ingestion From Dispatch',
    projectId: 'disaster-monitoring',
    projectLabel: 'Satellite Disaster AI',
    icon: Zap,
    explanation:
      'Uploading imagery to AWS S3 asynchronously triggers Lambda inference, DynamoDB persistence, and SNS alerts so critical incident triage never blocks the operator UI.',
  },
] as const;

export const EngineeringPrinciplesBand: React.FC<EngineeringPrinciplesBandProps> = ({
  onOpenCaseStudy,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setInView(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getProject = (id: string) => PROJECTS.find((p) => p.id === id);

  const renderDiagram = (code: string) => {
    switch (code) {
      case '01':
        return <SlidingWindowDiagram active={inView} />;
      case '02':
        return <TwoGateCheckDiagram active={inView} />;
      case '03':
        return <DualModelAgreementDiagram active={inView} />;
      default:
        return <AwsPipelineDiagram active={inView} />;
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="principles-heading"
      className="blueprint-dots border-y border-slate-800 py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                Engineering Ethos · Systems Reliability
              </p>
              <h2
                id="principles-heading"
                className="mt-2 font-editorial text-4xl font-normal tracking-normal text-white sm:text-5xl"
              >
                How I design systems that{' '}
                <span className="italic tracking-[0.015em] text-[#38BDF8]">
                  hold up under edge cases
                </span>
                .
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Live architectural patterns distilled from production builds — click any card to
              inspect its full Case Study.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            const targetProject = getProject(item.projectId);

            return (
              <ScrollReveal key={item.code} delayMs={idx * 45} className="h-full">
                <button
                  type="button"
                  onClick={() => targetProject && onOpenCaseStudy(targetProject)}
                  className="group flex h-full w-full cursor-pointer flex-col justify-between gap-4 rounded-2xl border border-white/12 bg-[#11192C]/85 p-6 text-left backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/50 hover:bg-[#152038]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#38BDF8]">
                        <Icon className="h-4 w-4" />
                        <span>PRINCIPLE {item.code}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-200 transition-colors group-hover:border-[#38BDF8]/45 group-hover:text-[#38BDF8]">
                        <span>{item.projectLabel}</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.explanation}
                    </p>
                  </div>

                  {/* Viewport-triggered <=4s looping SVG diagram */}
                  {renderDiagram(item.code)}
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
