import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface ArchitectureMatrixProps {
  onOpenCaseStudy?: (project: ProjectItem) => void;
}

interface TechEntry {
  name: string;
  projectIds: string[];
  extraContext?: string;
}

interface StackLayer {
  code: string;
  title: string;
  items: TechEntry[];
}

const STACK_LAYERS: StackLayer[] = [
  {
    code: '01 ·',
    title: 'Frontend & 3D',
    items: [
      {
        name: 'React.js',
        projectIds: ['wiot', 'quantumviz', 'disaster-monitoring'],
      },
      {
        name: 'Three.js',
        projectIds: ['quantumviz'],
      },
      {
        name: 'Plotly.js',
        projectIds: ['quantumviz'],
      },
      {
        name: 'JavaScript (ES6+)',
        projectIds: ['performancescale', 'wiot', 'quantumviz', 'disaster-monitoring'],
      },
      {
        name: 'HTML5 / CSS3',
        projectIds: ['performancescale', 'wiot', 'quantumviz', 'disaster-monitoring'],
      },
      {
        name: 'C# (.NET 8 / WPF)',
        projectIds: ['winspark'],
      },
    ],
  },
  {
    code: '02 ·',
    title: 'Backend & Systems',
    items: [
      {
        name: 'Python',
        projectIds: [
          'phantomguard',
          'performancescale',
          'quantumviz',
          'disaster-monitoring',
        ],
      },
      {
        name: 'FastAPI',
        projectIds: ['wiot', 'quantumviz', 'disaster-monitoring'],
      },
      {
        name: 'Flask',
        projectIds: ['performancescale'],
      },
      {
        name: 'Node.js',
        projectIds: [],
        extraContext: 'Pantech.ai Full-Stack Internship & REST APIs',
      },
      {
        name: 'Socket.IO',
        projectIds: ['wiot'],
      },
      {
        name: 'REST APIs',
        projectIds: ['wiot', 'performancescale', 'quantumviz', 'disaster-monitoring'],
        extraContext: 'Pantech.ai Full-Stack Internship',
      },
      {
        name: 'C',
        projectIds: ['performancescale'],
        extraContext: 'Arduino / Embedded Firmware',
      },
    ],
  },
  {
    code: '03 ·',
    title: 'AI, ML & Quantum',
    items: [
      {
        name: 'PyTorch',
        projectIds: ['disaster-monitoring'],
      },
      {
        name: 'CLIP',
        projectIds: ['disaster-monitoring'],
      },
      {
        name: 'MobileNetV2',
        projectIds: ['disaster-monitoring'],
      },
      {
        name: 'LightGBM',
        projectIds: ['phantomguard'],
      },
      {
        name: 'MediaPipe',
        projectIds: ['performancescale'],
      },
      {
        name: 'OCR',
        projectIds: ['winspark'],
      },
      {
        name: 'Qiskit',
        projectIds: ['quantumviz'],
      },
      {
        name: 'Cirq',
        projectIds: ['quantumviz'],
        extraContext: 'Quantum circuit modeling',
      },
    ],
  },
  {
    code: '04 ·',
    title: 'Cloud, DevOps & Data',
    items: [
      {
        name: 'AWS (EC2, VPC, S3, DynamoDB, SNS, Lambda)',
        projectIds: ['disaster-monitoring'],
        extraContext: 'APSSDC AWS Cloud DevOps Internship',
      },
      {
        name: 'CI/CD',
        projectIds: [],
        extraContext: 'APSSDC AWS Cloud DevOps Internship',
      },
      {
        name: 'Containerization',
        projectIds: [],
        extraContext: 'APSSDC AWS Cloud DevOps Internship',
      },
      {
        name: 'MongoDB',
        projectIds: [],
        extraContext: 'NoSQL Full-Stack Persistence',
      },
      {
        name: 'SQLite',
        projectIds: ['winspark'],
      },
      {
        name: 'Git / GitHub',
        projectIds: [
          'phantomguard',
          'wiot',
          'performancescale',
          'quantumviz',
          'disaster-monitoring',
          'winspark',
        ],
      },
    ],
  },
];

const TOTAL_TECHNOLOGIES = STACK_LAYERS.reduce((sum, layer) => sum + layer.items.length, 0);

export const ArchitectureMatrix: React.FC<ArchitectureMatrixProps> = ({
  onOpenCaseStudy,
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>('all');
  const [hoveredTech, setHoveredTech] = useState<TechEntry | null>(null);

  const projectMap = useMemo(() => {
    const map = new Map<string, ProjectItem>();
    for (const p of PROJECTS) {
      map.set(p.id, p);
    }
    return map;
  }, []);

  const selectedProject =
    selectedProjectId !== 'all' ? projectMap.get(selectedProjectId) ?? null : null;

  const hasActiveFilter = selectedProjectId !== 'all';

  const handleToggleProject = (id: string) => {
    setSelectedProjectId((prev) => (prev === id ? 'all' : id));
  };

  return (
    <section
      id="architecture"
      className="border-t border-[var(--border-hairline)] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Project Cross-Filter Strip */}
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                02 · Technical Architecture
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Core Stack &amp; Engineering Layers
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                Select a project to highlight its exact cross-layer stack, or hover any skill tag
                to inspect where it shipped.
              </p>
            </div>

            {/* Project Cross-Highlight Filter Chips */}
            <div
              role="group"
              aria-label="Highlight technologies used by project"
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                aria-pressed={!hasActiveFilter}
                onClick={() => setSelectedProjectId('all')}
                className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                  !hasActiveFilter
                    ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-xs dark:border-[#38BDF8] dark:bg-[#38BDF8] dark:text-[#090D16]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#2563EB]/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                All Stack
              </button>

              {PROJECTS.map((project) => {
                const isActive = selectedProjectId === project.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleToggleProject(project.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                      isActive
                        ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-xs dark:border-[#38BDF8] dark:bg-[#38BDF8] dark:text-[#090D16]'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-[#2563EB]/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {project.shortTitle.replace(' Fleet Control', '')}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* 4-Column Interactive Stack Matrix */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STACK_LAYERS.map((layer, idx) => {
            const matchCount = hasActiveFilter
              ? layer.items.filter((item) => item.projectIds.includes(selectedProjectId)).length
              : layer.items.length;

            const layerHasMatches = !hasActiveFilter || matchCount > 0;

            return (
              <ScrollReveal key={layer.code} delayMs={idx * 45} className="h-full">
                <div
                  className={`flex h-full flex-col rounded-2xl border p-6 shadow-xs transition-all duration-200 ${
                    hasActiveFilter && layerHasMatches
                      ? 'border-[#2563EB]/45 bg-white ring-2 ring-[#2563EB]/10 dark:border-[#38BDF8]/45 dark:bg-slate-900 dark:ring-[#38BDF8]/10'
                      : hasActiveFilter && !layerHasMatches
                        ? 'border-slate-200/70 bg-white/60 opacity-65 dark:border-slate-800/70 dark:bg-slate-900/60'
                        : 'border-slate-200 bg-white hover:border-[#2563EB]/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#38BDF8]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#2563EB] dark:text-[#38BDF8]">
                      {layer.code}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        hasActiveFilter && matchCount > 0
                          ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {hasActiveFilter ? `${matchCount} matched` : `${layer.items.length} tools`}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    {layer.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {layer.items.map((tech) => {
                      const matchesSelected =
                        hasActiveFilter && tech.projectIds.includes(selectedProjectId);
                      const isHovered = hoveredTech?.name === tech.name;
                      const isDimmed = hasActiveFilter && !matchesSelected && !isHovered;

                      return (
                        <button
                          key={tech.name}
                          type="button"
                          onMouseEnter={() => setHoveredTech(tech)}
                          onFocus={() => setHoveredTech(tech)}
                          onMouseLeave={() => setHoveredTech(null)}
                          onClick={() =>
                            setHoveredTech((prev) => (prev?.name === tech.name ? null : tech))
                          }
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-left font-mono text-xs font-medium transition-all duration-150 ${
                            isHovered || matchesSelected
                              ? 'scale-[1.02] border-[#2563EB] bg-blue-50 text-[#2563EB] shadow-xs dark:border-[#38BDF8] dark:bg-sky-400/15 dark:text-[#38BDF8]'
                              : isDimmed
                                ? 'border-slate-200/70 bg-slate-50/50 text-slate-400 opacity-45 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-500'
                                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]'
                          }`}
                        >
                          {tech.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Live Proof Ribbon Below Matrix */}
        <ScrollReveal delayMs={90}>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            {hoveredTech ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#2563EB]/30 bg-blue-50 px-2.5 py-1 font-mono text-xs font-bold text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-sky-400/10 dark:text-[#38BDF8]">
                  <Sparkles className="h-3 w-3" />
                  <span>{hoveredTech.name}</span>
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Shipped in:
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {hoveredTech.projectIds.map((pid) => {
                    const proj = projectMap.get(pid);
                    if (!proj) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => onOpenCaseStudy?.(proj)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                      >
                        <span>{proj.shortTitle.replace(' Fleet Control', '')}</span>
                        {onOpenCaseStudy && <ArrowUpRight className="h-3 w-3" />}
                      </button>
                    );
                  })}
                  {hoveredTech.extraContext && (
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {hoveredTech.extraContext}
                    </span>
                  )}
                </div>
              </div>
            ) : selectedProject ? (
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Layers className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" />
                  <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                    {selectedProject.title}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    — {selectedProject.domainBadge}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId('all')}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>

                  {onOpenCaseStudy && (
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(selectedProject)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1 font-mono text-[11px] font-semibold text-white hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#090D16]"
                    >
                      <span>Open Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex w-full flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" />
                  <span>
                    Hover any technology badge above to trace which project shipped it — or filter by
                    project build.
                  </span>
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {TOTAL_TECHNOLOGIES} Technologies · {STACK_LAYERS.length} Layers
                </span>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
