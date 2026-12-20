import React, { useEffect, useState } from 'react';
import { ArrowLeft, FileDown, Menu, X } from 'lucide-react';
import { assetUrl, PROFILE } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBackToCover: () => void;
}

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onBackToCover,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Monogram + Back to Cover */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToCover}
            data-cursor-mode="magnetic"
            aria-label="Return to Editorial Cover Page"
            className="group inline-flex items-center gap-2 rounded-lg px-2 py-1.5 font-mono text-sm font-bold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
            <span>{PROFILE.navMonogram}</span>
          </button>

          <button
            type="button"
            onClick={onBackToCover}
            data-cursor-mode="magnetic"
            className="hidden items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary)] sm:inline-flex"
          >
            <ArrowLeft className="h-3 w-3" />
            <span>Cover</span>
          </button>
        </div>

        {/* Center: Smooth-scroll section links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle + Resume PDF */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={assetUrl(PROFILE.resumePdfUrl)}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-mode="magnetic"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 font-mono text-xs font-semibold text-white shadow-xs transition-all hover:opacity-90 dark:text-[#090D16]"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume PDF</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBackToCover();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Cover</span>
            </button>
            <a
              href={assetUrl(PROFILE.resumePdfUrl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 font-mono text-xs font-semibold text-white dark:text-[#090D16]"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
