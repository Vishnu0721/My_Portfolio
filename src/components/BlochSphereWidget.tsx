import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';

type GateType = 'H' | 'X' | 'Z';

interface BlochState {
  x: number;
  y: number;
  z: number;
}

const INITIAL_BLOCH: BlochState = { x: 0, y: 0, z: 1 };

function applyGateToBloch(state: BlochState, gate: GateType): BlochState {
  switch (gate) {
    case 'H':
      return { x: state.z, y: -state.y, z: state.x };
    case 'X':
      return { x: state.x, y: -state.y, z: -state.z };
    case 'Z':
      return { x: -state.x, y: -state.y, z: state.z };
  }
}

function describeState(s: BlochState): string {
  const eps = 0.05;
  if (s.z > 1 - eps) return '|0⟩';
  if (s.z < -1 + eps) return '|1⟩';
  if (s.x > 1 - eps) return '|+⟩';
  if (s.x < -1 + eps) return '|-⟩';
  if (s.y > 1 - eps) return '|+i⟩';
  if (s.y < -1 + eps) return '|-i⟩';
  return '|ψ⟩';
}

const StaticBlochSvg: React.FC<{ bloch: BlochState; large?: boolean }> = ({
  bloch,
  large = false,
}) => {
  // Isometric 2D projection from (x, y, z) on unit sphere to SVG coordinates (120, 100, r=64)
  const cx = 120;
  const cy = 100;
  const r = 64;
  const tipX = cx + (bloch.x * 0.85 - bloch.y * 0.45) * r;
  const tipY = cy - (bloch.z * 0.92 - bloch.y * 0.25) * r;

  return (
    <svg
      viewBox="0 0 240 200"
      role="img"
      aria-label={`Static 2D Quantum Bloch Sphere showing state ${describeState(bloch)}`}
      className={large ? 'h-72 w-full sm:h-80' : 'h-52 w-full'}
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={r}
        ry={r * 0.34}
        fill="none"
        stroke="var(--accent-primary)"
        strokeOpacity="0.6"
        strokeWidth="1.4"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={r * 0.4}
        ry={r}
        fill="none"
        stroke="var(--accent-tertiary)"
        strokeOpacity="0.5"
        strokeDasharray="4 4"
        strokeWidth="1.2"
      />
      <line x1={cx} y1={cy - r - 12} x2={cx} y2={cy + r + 12} stroke="var(--text-faint)" strokeOpacity="0.45" />
      <line x1={cx - r - 12} y1={cy} x2={cx + r + 12} y2={cy} stroke="var(--text-faint)" strokeOpacity="0.45" />

      <text x={cx + 6} y={cy - r - 6} className="fill-[var(--text-muted)] font-mono text-[10px]">
        |0⟩
      </text>
      <text x={cx + 6} y={cy + r + 14} className="fill-[var(--text-muted)] font-mono text-[10px]">
        |1⟩
      </text>
      <text x={cx + r + 6} y={cy + 4} className="fill-[var(--text-muted)] font-mono text-[10px]">
        |+⟩
      </text>

      <line
        x1={cx}
        y1={cy}
        x2={tipX}
        y2={tipY}
        stroke="var(--accent-primary)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx={tipX} cy={tipY} r="5.5" fill="var(--accent-secondary)" />
    </svg>
  );
};

interface BlochSphereWidgetProps {
  theme: ThemeMode;
  previewOnly?: boolean;
  large?: boolean;
}

export const BlochSphereWidget: React.FC<BlochSphereWidgetProps> = ({
  theme,
  previewOnly = false,
  large = false,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [bloch, setBloch] = useState<BlochState>(
    previewOnly ? { x: 0.707, y: 0.35, z: 0.61 } : INITIAL_BLOCH
  );
  const [lastGate, setLastGate] = useState<string>('INIT |0⟩');
  const [gateCount, setGateCount] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  const targetVecRef = useRef(
    previewOnly ? new THREE.Vector3(0.707, 0.61, 0.35).normalize() : new THREE.Vector3(0, 1, 0)
  );
  const currentVecRef = useRef(targetVecRef.current.clone());

  // Interactive drag & pointer parallax refs
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRotationRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const parallaxRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    targetVecRef.current.set(bloch.x, bloch.z, bloch.y).normalize();
  }, [bloch]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isDark = theme === 'dark';
    const wireframeHex = isDark ? 0x38bdf8 : 0x64748b;
    const ringPrimaryHex = isDark ? 0x818cf8 : 0x2563eb;
    const ringSecondaryHex = isDark ? 0x38bdf8 : 0x4f46e5;
    const axisHex = isDark ? 0x64748b : 0x475569;
    const vectorHex = isDark ? 0x38bdf8 : 0x2563eb;
    const orbHex = isDark ? 0x10b981 : 0x059669;

    const width = container.clientWidth || 280;
    const height = container.clientHeight || (large ? 310 : 208);

    const scene = new THREE.Scene();
    const baseCamPos = new THREE.Vector3(2.3, 1.48, 2.48);
    const camera = new THREE.PerspectiveCamera(
      previewOnly ? 35 : large ? 34 : 40,
      width / height,
      0.1,
      100
    );
    camera.position.copy(baseCamPos);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    setWebglFailed(false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const sphereGeo = new THREE.SphereGeometry(1, 22, 16);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: wireframeHex,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.24 : 0.48,
    });
    rootGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    const ringGeo = new THREE.RingGeometry(0.995, 1.016, 56);
    const ringMat = new THREE.MeshBasicMaterial({
      color: ringPrimaryHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: isDark ? 0.55 : 0.85,
    });
    const equator = new THREE.Mesh(ringGeo, ringMat);
    equator.rotation.x = Math.PI / 2;
    rootGroup.add(equator);

    const meridianMat = new THREE.MeshBasicMaterial({
      color: ringSecondaryHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: isDark ? 0.30 : 0.65,
    });
    rootGroup.add(new THREE.Mesh(ringGeo, meridianMat));

    const axisMaterial = new THREE.LineBasicMaterial({
      color: axisHex,
      transparent: true,
      opacity: isDark ? 0.48 : 0.68,
    });
    const makeAxis = (a: THREE.Vector3, b: THREE.Vector3) => {
      const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
      return new THREE.Line(geo, axisMaterial);
    };
    rootGroup.add(makeAxis(new THREE.Vector3(-1.18, 0, 0), new THREE.Vector3(1.18, 0, 0)));
    rootGroup.add(makeAxis(new THREE.Vector3(0, -1.18, 0), new THREE.Vector3(0, 1.18, 0)));
    rootGroup.add(makeAxis(new THREE.Vector3(0, 0, -1.18), new THREE.Vector3(0, 0, 1.18)));

    const arrowHelper = new THREE.ArrowHelper(
      currentVecRef.current.clone(),
      new THREE.Vector3(0, 0, 0),
      1.04,
      vectorHex,
      0.22,
      0.12
    );
    rootGroup.add(arrowHelper);

    const orbGeo = new THREE.SphereGeometry(0.075, 14, 14);
    const orbMat = new THREE.MeshBasicMaterial({ color: orbHex });
    const tipOrb = new THREE.Mesh(orbGeo, orbMat);
    tipOrb.position.copy(currentVecRef.current);
    rootGroup.add(tipOrb);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let isVisible = true;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderFrame = () => {
      currentVecRef.current.lerp(targetVecRef.current, prefersReducedMotion ? 1 : 0.14);
      if (currentVecRef.current.lengthSq() > 0.0001) {
        currentVecRef.current.normalize();
      }
      arrowHelper.setDirection(currentVecRef.current);
      tipOrb.position.copy(currentVecRef.current);

      if (!isDraggingRef.current && !prefersReducedMotion) {
        dragRotationRef.current.y += previewOnly ? 0.0065 : 0.0038;
      }

      rootGroup.rotation.y = dragRotationRef.current.y;
      rootGroup.rotation.x = dragRotationRef.current.x;

      if (!prefersReducedMotion) {
        const targetCamX = baseCamPos.x + parallaxRef.current.x * 0.24;
        const targetCamY = baseCamPos.y + parallaxRef.current.y * 0.18;
        camera.position.x += (targetCamX - camera.position.x) * 0.08;
        camera.position.y += (targetCamY - camera.position.y) * 0.08;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    const animate = () => {
      if (!isVisible) return;
      rafId = requestAnimationFrame(animate);
      renderFrame();
    };

    // Pause WebGL render loop automatically when scrolled offscreen
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              const nextVisible = entry.isIntersecting;
              if (nextVisible && !isVisible) {
                isVisible = true;
                animate();
              } else if (!nextVisible && isVisible) {
                isVisible = false;
                cancelAnimationFrame(rafId);
              }
            },
            { threshold: 0.05 }
          )
        : null;

    if (io) {
      io.observe(container);
    }

    renderFrame();
    animate();

    return () => {
      isVisible = false;
      cancelAnimationFrame(rafId);
      io?.disconnect();
      resizeObserver.disconnect();
      sphereGeo.dispose();
      sphereMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      meridianMat.dispose();
      axisMaterial.dispose();
      orbGeo.dispose();
      orbMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme, previewOnly, large]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (previewOnly || webglFailed) return;
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture failures
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (previewOnly || webglFailed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      parallaxRef.current = { x: nx, y: -ny };
    }

    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    dragRotationRef.current.y += dx * 0.012;
    dragRotationRef.current.x = Math.max(-1.05, Math.min(1.05, dragRotationRef.current.x + dy * 0.01));
  };

  const handlePointerEnd = () => {
    isDraggingRef.current = false;
  };

  const handlePointerLeave = () => {
    isDraggingRef.current = false;
    parallaxRef.current = { x: 0, y: 0 };
  };

  if (previewOnly) {
    return (
      <div className="relative h-full w-full bg-[#F8FAFC] dark:bg-[#090D16]">
        {webglFailed ? (
          <div className="flex h-full w-full items-center justify-center">
            <StaticBlochSvg bloch={bloch} />
          </div>
        ) : (
          <div
            ref={mountRef}
            role="img"
            aria-label="Live auto-rotating 3D Quantum Bloch Sphere preview"
            className="h-full w-full"
          />
        )}
        <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2563EB] shadow-xs backdrop-blur-xs dark:border-slate-700 dark:bg-slate-900/90 dark:text-[#38BDF8]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
          {webglFailed ? 'Vector Diagram' : '3D Live Preview'}
        </span>
      </div>
    );
  }

  const handleGate = (gate: GateType) => {
    setBloch((prev) => applyGateToBloch(prev, gate));
    setLastGate(`${gate} GATE APPLIED`);
    setGateCount((c) => c + 1);
  };

  const handleReset = () => {
    setBloch(INITIAL_BLOCH);
    dragRotationRef.current = { x: 0, y: 0 };
    setLastGate('RESET |0⟩');
    setGateCount(0);
  };

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-[#090D16]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#38BDF8]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8]">
            QuantumViz · 3D Bloch Sphere
          </span>
        </div>
        <span className="rounded-md border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
          State {describeState(bloch)}
        </span>
      </div>

      <div className="grid grid-cols-[1fr_auto] items-center gap-3">
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerLeave}
          data-cursor-mode="simulate"
          className={`relative w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white/85 backdrop-blur-xs select-none dark:border-slate-800 dark:bg-[#060A13] ${
            large ? 'h-72 sm:h-80' : 'h-52'
          } ${webglFailed ? '' : 'cursor-grab active:cursor-grabbing'}`}
        >
          {webglFailed ? (
            <StaticBlochSvg bloch={bloch} large={large} />
          ) : (
            <div
              ref={mountRef}
              role="img"
              aria-label="Interactive 3D Quantum Bloch Sphere — drag to rotate"
              className="h-full w-full"
            />
          )}

          {!webglFailed && (
            <span className="pointer-events-none absolute bottom-2 left-2.5 rounded border border-[#E2E8F0]/80 bg-white/85 px-2 py-0.5 font-mono text-[9px] font-medium text-[#475569] dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              Drag to orbit
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {(['H', 'X', 'Z'] as GateType[]).map((gate) => (
            <button
              key={gate}
              type="button"
              onClick={() => handleGate(gate)}
              aria-label={`Apply ${gate} quantum gate`}
              className="flex h-10 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#CBD5E1] bg-white font-mono text-xs font-bold text-[#2563EB] shadow-xs transition-all hover:border-[#2563EB] hover:bg-blue-50 active:scale-95 dark:border-sky-400/35 dark:bg-slate-900 dark:text-[#38BDF8] dark:hover:border-[#38BDF8] dark:hover:bg-sky-400/15"
            >
              {gate}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset qubit to |0⟩"
            title="Reset to |0⟩"
            className="flex h-9 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-white font-mono text-[10px] text-[#475569] transition-colors hover:border-[#94A3B8] hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#475569] dark:text-slate-400">
        <span>{lastGate}</span>
        <span>
          ({bloch.x.toFixed(0)}, {bloch.y.toFixed(0)}, {bloch.z.toFixed(0)}) • #{gateCount}
        </span>
      </div>
    </div>
  );
};
