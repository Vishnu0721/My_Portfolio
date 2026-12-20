import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ActionFooter } from './components/ActionFooter';
import { ArchitectureMatrix } from './components/ArchitectureMatrix';
import { CertificateLightbox } from './components/CertificateLightbox';
import { CertificationsSection } from './components/CertificationsSection';
import { CustomCursor } from './components/CustomCursor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EngineeringPrinciplesBand } from './components/EngineeringPrinciplesBand';
import { EntryCoverGate } from './components/EntryCoverGate';
import { ExperienceModal } from './components/ExperienceModal';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import {
  CertificateItem,
  ExperienceItem,
  PROFILE,
  PROJECTS,
  ProjectItem,
} from './data/portfolio';
import { useTheme } from './hooks/useTheme';

const ProjectCaseStudyView = lazy(() =>
  import('./components/ProjectCaseStudyView').then((mod) => ({
    default: mod.ProjectCaseStudyView,
  }))
);

interface HashRouteState {
  enteredWorkspace: boolean;
  project: ProjectItem | null;
  sectionAnchor: string | null;
}

function parseHashRoute(hash: string): HashRouteState {
  const clean = hash.trim();
  if (!clean || clean === '#' || clean === '#cover') {
    return { enteredWorkspace: false, project: null, sectionAnchor: null };
  }
  if (clean === '#workspace') {
    return { enteredWorkspace: true, project: null, sectionAnchor: null };
  }

  if (clean.startsWith('#case/')) {
    const slug = decodeURIComponent(clean.slice('#case/'.length))
      .replace(/\/+$/, '')
      .toLowerCase();
    const matched =
      PROJECTS.find((p) => p.slug.toLowerCase() === slug || p.id.toLowerCase() === slug) ?? null;
    return {
      enteredWorkspace: true,
      project: matched,
      sectionAnchor: matched ? null : '#projects',
    };
  }

  const validSections = new Set([
    '#top',
    '#projects',
    '#architecture',
    '#experience',
    '#leadership',
    '#certifications',
    '#contact',
  ]);

  return {
    enteredWorkspace: true,
    project: null,
    sectionAnchor: validSections.has(clean) ? clean : null,
  };
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [initialRoute] = useState<HashRouteState>(() =>
    typeof window !== 'undefined'
      ? parseHashRoute(window.location.hash)
      : { enteredWorkspace: false, project: null, sectionAnchor: null }
  );
  const [enteredWorkspace, setEnteredWorkspace] = useState(initialRoute.enteredWorkspace);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(initialRoute.project);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const navTimerRef = useRef<number | null>(null);

  const scheduleScroll = useCallback((fn: () => void, delayMs: number) => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
    }
    navTimerRef.current = window.setTimeout(() => {
      navTimerRef.current = null;
      fn();
    }, delayMs);
  }, []);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  const syncHash = useCallback((nextHash: string) => {
    if (typeof window === 'undefined') return;
    if (!nextHash) {
      if (window.location.hash) {
        window.history.pushState(null, '', `${window.location.pathname}${window.location.search}`);
      }
      return;
    }
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }, []);

  useEffect(() => {
    if (initialRoute.enteredWorkspace && initialRoute.sectionAnchor) {
      const timer = window.setTimeout(() => {
        document.querySelector(initialRoute.sectionAnchor!)?.scrollIntoView({ behavior: 'auto' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [initialRoute]);

  useEffect(() => {
    const handleRouteChange = () => {
      const next = parseHashRoute(window.location.hash);
      setEnteredWorkspace(next.enteredWorkspace);
      setActiveProject(next.project);
      setActiveExperience(null);
      setActiveCertificate(null);
      if (next.enteredWorkspace && next.sectionAnchor) {
        window.setTimeout(() => {
          document.querySelector(next.sectionAnchor!)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    };

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const handleEnterWorkspace = useCallback(
    (anchor?: string) => {
      setEnteredWorkspace(true);
      syncHash(anchor || '#workspace');
      scheduleScroll(() => {
        if (anchor) {
          const target = document.querySelector(anchor);
          target?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 60);
    },
    [syncHash, scheduleScroll]
  );

  const handleBackToCover = useCallback(() => {
    setActiveProject(null);
    setActiveExperience(null);
    setActiveCertificate(null);
    setEnteredWorkspace(false);
    syncHash('#cover');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [syncHash]);

  const handleOpenProject = useCallback(
    (project: ProjectItem) => {
      setEnteredWorkspace(true);
      setActiveProject(project);
      syncHash(`#case/${project.slug}`);
    },
    [syncHash]
  );

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    syncHash('#projects');
    scheduleScroll(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'auto' });
    }, 30);
  }, [syncHash, scheduleScroll]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setEmailCopied(true);
    }
  }, []);

  useEffect(() => {
    if (!emailCopied) return;
    const timer = window.setTimeout(() => setEmailCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [emailCopied]);

  useEffect(() => {
    if (!enteredWorkspace) {
      document.title = `${PROFILE.name} — Live Telemetry & Systems Portfolio`;
    } else if (activeProject) {
      document.title = `${activeProject.shortTitle.replace(' Fleet Control', '')} · Case Study — ${PROFILE.name}`;
    } else {
      document.title = `${PROFILE.name} — AI-Enabled Full-Stack & Cloud Engineer`;
    }
  }, [enteredWorkspace, activeProject]);

  return (
    <>
      <CustomCursor />

      {!enteredWorkspace ? (
        <EntryCoverGate
          theme={theme}
          onToggleTheme={toggleTheme}
          onEnterWorkspace={handleEnterWorkspace}
        />
      ) : activeProject ? (
        <ErrorBoundary
          key={activeProject.slug}
          title="Case Study Unavailable"
          onReset={handleCloseProject}
        >
          <Suspense
            fallback={
              <div className="architectural-grid flex min-h-screen items-center justify-center font-mono text-xs text-[var(--text-muted)]">
                Loading {activeProject.shortTitle} Case Study...
              </div>
            }
          >
            <ProjectCaseStudyView
              project={activeProject}
              theme={theme}
              onToggleTheme={toggleTheme}
              onBack={handleCloseProject}
            />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <div className="architectural-grid animate-stage-enter min-h-screen">
          <ScrollProgressBar />

          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onBackToCover={handleBackToCover}
          />

          <main>
            <HeroSection />

            <ProjectsGrid
              theme={theme}
              activeLens="All Systems"
              onResetLens={() => { }}
              onOpenCaseStudy={handleOpenProject}
            />

            <ArchitectureMatrix onOpenCaseStudy={handleOpenProject} />

            <EngineeringPrinciplesBand onOpenCaseStudy={handleOpenProject} />

            <ExperienceTimeline
              onSelectExperience={setActiveExperience}
              onOpenCaseStudy={handleOpenProject}
            />

            <LeadershipSection />

            <CertificationsSection onSelectCertificate={setActiveCertificate} />
          </main>

          <ActionFooter onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

          <ExperienceModal
            experience={activeExperience}
            onClose={() => setActiveExperience(null)}
            onOpenCaseStudy={handleOpenProject}
          />

          <CertificateLightbox
            certificate={activeCertificate}
            onClose={() => setActiveCertificate(null)}
            onSelectCertificate={setActiveCertificate}
          />
        </div>
      )}

      {emailCopied && (
        <div
          role="status"
          aria-live="polite"
          className="editorial-card fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl px-4 py-3 font-mono text-xs text-[var(--text-primary)] shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-[var(--accent-secondary)]" />
          <span>
            Copied <strong className="text-[var(--accent-secondary)]">{PROFILE.email}</strong> to
            clipboard
          </span>
        </div>
      )}
    </>
  );
}

export default App;
