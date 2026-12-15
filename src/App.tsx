import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ActionFooter } from './components/ActionFooter';
import { ArchitectureMatrix } from './components/ArchitectureMatrix';
import { CertificateLightbox } from './components/CertificateLightbox';
import { CertificationsSection } from './components/CertificationsSection';
import { CustomCursor } from './components/CustomCursor';
import { EntryCoverGate } from './components/EntryCoverGate';
import { ExperienceModal } from './components/ExperienceModal';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyView } from './components/ProjectCaseStudyView';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import {
  CertificateItem,
  ExperienceItem,
  PROFILE,
  ProjectItem,
  RoleLens,
} from './data/portfolio';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [enteredWorkspace, setEnteredWorkspace] = useState(false);
  const [activeLens, setActiveLens] = useState<RoleLens>('All Systems');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleEnterWorkspace = useCallback((anchor?: string) => {
    setEnteredWorkspace(true);
    window.setTimeout(() => {
      if (anchor) {
        const target = document.querySelector(anchor);
        target?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, 60);
  }, []);

  const handleBackToCover = useCallback(() => {
    setActiveProject(null);
    setActiveExperience(null);
    setActiveCertificate(null);
    setEnteredWorkspace(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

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
        <ProjectCaseStudyView
          project={activeProject}
          theme={theme}
          onToggleTheme={toggleTheme}
          onBack={() => setActiveProject(null)}
        />
      ) : (
        <div className="architectural-grid animate-stage-enter min-h-screen">
          <ScrollProgressBar />

          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onBackToCover={handleBackToCover}
          />

          <main>
            <HeroSection
              theme={theme}
              activeLens={activeLens}
              onSelectLens={setActiveLens}
              onCopyEmail={handleCopyEmail}
              emailCopied={emailCopied}
            />

            <ProjectsGrid
              activeLens={activeLens}
              onResetLens={() => setActiveLens('All Systems')}
              onOpenCaseStudy={setActiveProject}
            />

            <ArchitectureMatrix activeLens={activeLens} />

            <ExperienceTimeline onSelectExperience={setActiveExperience} />

            <LeadershipSection />

            <CertificationsSection onSelectCertificate={setActiveCertificate} />
          </main>

          <ActionFooter onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

          <ExperienceModal
            experience={activeExperience}
            onClose={() => setActiveExperience(null)}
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
