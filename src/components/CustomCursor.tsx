import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'project' | 'inspect' | 'simulate';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const finePointer =
      typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let scrollRafId = 0;
    let isVisible = false;

    const resolveMode = (el: HTMLElement | null): CursorMode => {
      if (!el) return 'default';
      const modeEl = el.closest<HTMLElement>('[data-cursor-mode]');
      if (modeEl) {
        const attr = modeEl.getAttribute('data-cursor-mode') as CursorMode | null;
        if (
          attr === 'project' ||
          attr === 'inspect' ||
          attr === 'simulate' ||
          attr === 'interactive'
        ) {
          return attr;
        }
      }
      if (el.closest('a, button, [role="button"]')) {
        return 'interactive';
      }
      return 'default';
    };

    const animate = () => {
      rafId = 0;
      if (document.visibilityState !== 'visible') return;

      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.48;
      ringY += dy * 0.48;

      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
        ringX = mouseX;
        ringY = mouseY;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const scheduleFrame = () => {
      if (!rafId && document.visibilityState === 'visible') {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (ringX < -50 && ringY < -50) {
        ringX = mouseX;
        ringY = mouseY;
      }
      const target = event.target as HTMLElement | null;
      if (target?.tagName === 'IFRAME') {
        isVisible = false;
        setVisible(false);
        return;
      }
      isVisible = true;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${mouseX + 16}px, ${mouseY + 18}px, 0)`;
      }

      setMode(resolveMode(target));
      scheduleFrame();
    };

    const onScroll = () => {
      if (!isVisible || mouseX < 0 || mouseY < 0 || scrollRafId) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = 0;
        const under = document.elementFromPoint(mouseX, mouseY) as HTMLElement | null;
        setMode(resolveMode(under));
      });
    };

    const onMouseLeave = () => {
      isVisible = false;
      setVisible(false);
      setMode('default');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (scrollRafId) {
        cancelAnimationFrame(scrollRafId);
        scrollRafId = 0;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', onMouseLeave);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('blur', onMouseLeave);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  const pillText =
    mode === 'project'
      ? 'Open Case →'
      : mode === 'inspect'
        ? 'Inspect ↗'
        : mode === 'simulate'
          ? 'Simulate'
          : '';
  const showPill = Boolean(pillText);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9995] transition-opacity duration-100 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Solid 6px center dot (#2563EB light / #38BDF8 dark) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#38BDF8]"
      />

      {/* High-contrast outer ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-150 ${
          mode === 'default'
            ? 'h-7 w-7 border-slate-900/40 bg-transparent dark:border-[#38BDF8]/45'
            : 'h-10 w-10 border-[#2563EB]/75 bg-[#2563EB]/10 dark:border-[#38BDF8]/80 dark:bg-[#38BDF8]/15'
        }`}
      />

      {/* High-contrast contextual hover pill */}
      <div
        ref={pillRef}
        className={`fixed top-0 left-0 rounded-md bg-[#0F172A] px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-md transition-opacity duration-100 dark:bg-[#38BDF8] dark:text-[#090D16] ${
          showPill ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {pillText}
      </div>
    </div>
  );
};
