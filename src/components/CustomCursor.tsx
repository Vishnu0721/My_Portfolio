import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'project' | 'certificate';

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      setVisible(true);

      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${mouseX + 16}px, ${mouseY + 18}px, 0)`;
      }

      const target = event.target as HTMLElement | null;
      const modeEl = target?.closest<HTMLElement>('[data-cursor-mode]');
      if (modeEl) {
        const attr = modeEl.getAttribute('data-cursor-mode') as CursorMode | null;
        if (attr === 'project' || attr === 'certificate' || attr === 'interactive') {
          setMode(attr);
          return;
        }
      }
      if (target?.closest('a, button, [role="button"]')) {
        setMode('interactive');
        return;
      }
      setMode('default');
    };

    const onMouseLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.52;
      ringY += (mouseY - ringY) * 0.52;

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
    };
  }, []);

  if (!enabled) return null;

  const isContextPill = mode === 'project' || mode === 'certificate';
  const pillText = mode === 'project' ? 'Open Case →' : 'View Certificate';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9995] transition-opacity duration-100 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Subtle non-blocking accent ring around native hardware cursor */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-150 ${
          mode === 'default'
            ? 'h-6 w-6 border-[var(--border-strong)]/60 bg-transparent'
            : 'h-9 w-9 border-[var(--accent-primary)]/70 bg-[var(--accent-primary-soft)]'
        }`}
      />

      {/* Compact offset context badge */}
      <div
        ref={labelRef}
        className={`fixed top-0 left-0 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)] shadow-sm backdrop-blur-xs transition-opacity duration-100 ${
          isContextPill ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {pillText}
      </div>
    </div>
  );
};
