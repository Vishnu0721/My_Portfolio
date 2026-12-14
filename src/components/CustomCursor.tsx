import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'magnetic' | 'project' | 'certificate';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const modeEl = target?.closest<HTMLElement>('[data-cursor-mode]');
      if (modeEl) {
        const attr = modeEl.getAttribute('data-cursor-mode') as CursorMode | null;
        if (attr === 'project' || attr === 'certificate' || attr === 'magnetic') {
          setMode(attr);
          return;
        }
      }
      if (target?.closest('a, button, [role="button"]')) {
        setMode('magnetic');
        return;
      }
      setMode('default');
    };

    const onMouseLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  const isPill = mode === 'project' || mode === 'certificate';
  const pillText = mode === 'project' ? 'Open Case →' : 'View Credential';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* 8px precision dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-2 w-2 rounded-full bg-[var(--accent-primary)] transition-opacity duration-150 ${
          isPill ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* 36px spring-interpolated outer ring / context pill */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-all duration-200 ${
          isPill
            ? 'h-8 w-auto border-[var(--accent-primary)] bg-[var(--accent-primary)] px-3.5 text-white shadow-lg dark:text-[#090D16]'
            : mode === 'magnetic'
              ? 'h-12 w-12 border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
              : 'h-9 w-9 border-[var(--border-strong)] bg-transparent'
        }`}
      >
        {isPill && (
          <span className="whitespace-nowrap font-mono text-[11px] font-semibold tracking-tight">
            {pillText}
          </span>
        )}
      </div>
    </div>
  );
};
