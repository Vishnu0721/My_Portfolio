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

export const BlochSphereWidget: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [bloch, setBloch] = useState<BlochState>(INITIAL_BLOCH);
  const [lastGate, setLastGate] = useState<string>('INIT |0⟩');
  const [gateCount, setGateCount] = useState(0);

  const targetVecRef = useRef(new THREE.Vector3(0, 1, 0));
  const currentVecRef = useRef(new THREE.Vector3(0, 1, 0));

  useEffect(() => {
    targetVecRef.current.set(bloch.x, bloch.z, bloch.y).normalize();
  }, [bloch]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isDark = theme === 'dark';
    const primaryHex = isDark ? 0x38bdf8 : 0x2563eb;
    const secondaryHex = isDark ? 0x10b981 : 0x059669;
    const tertiaryHex = isDark ? 0x818cf8 : 0x4f46e5;
    const axisHex = isDark ? 0x94a3b8 : 0x64748b;

    const width = container.clientWidth || 180;
    const height = container.clientHeight || 150;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(2.35, 1.55, 2.55);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const sphereGeo = new THREE.SphereGeometry(1, 20, 14);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: primaryHex,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.16 : 0.18,
    });
    rootGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    const ringGeo = new THREE.RingGeometry(0.995, 1.012, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: tertiaryHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: isDark ? 0.42 : 0.45,
    });
    const equator = new THREE.Mesh(ringGeo, ringMat);
    equator.rotation.x = Math.PI / 2;
    rootGroup.add(equator);

    const meridianMat = new THREE.MeshBasicMaterial({
      color: primaryHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: isDark ? 0.24 : 0.25,
    });
    rootGroup.add(new THREE.Mesh(ringGeo, meridianMat));

    const axisMaterial = new THREE.LineBasicMaterial({
      color: axisHex,
      transparent: true,
      opacity: isDark ? 0.38 : 0.42,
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
      1.02,
      secondaryHex,
      0.2,
      0.11
    );
    rootGroup.add(arrowHelper);

    const orbGeo = new THREE.SphereGeometry(0.068, 12, 12);
    const orbMat = new THREE.MeshBasicMaterial({ color: primaryHex });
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
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      currentVecRef.current.lerp(targetVecRef.current, prefersReducedMotion ? 1 : 0.14);
      if (currentVecRef.current.lengthSq() > 0.0001) {
        currentVecRef.current.normalize();
      }
      arrowHelper.setDirection(currentVecRef.current);
      tipOrb.position.copy(currentVecRef.current);
      if (!prefersReducedMotion) {
        rootGroup.rotation.y += 0.0045;
      }
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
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
  }, [theme]);

  const handleGate = (gate: GateType) => {
    setBloch((prev) => applyGateToBloch(prev, gate));
    setLastGate(`${gate} GATE APPLIED`);
    setGateCount((c) => c + 1);
  };

  const handleReset = () => {
    setBloch(INITIAL_BLOCH);
    setLastGate('RESET |0⟩');
    setGateCount(0);
  };

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-tertiary)]" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-tertiary)]">
            QuantumViz 3D Bloch
          </span>
        </div>
        <span className="rounded border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
          {describeState(bloch)}
        </span>
      </div>

      <div className="grid grid-cols-[1fr_auto] items-center gap-2">
        <div
          ref={mountRef}
          aria-label="Interactive 3D Quantum Bloch Sphere"
          className="h-36 w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        />

        <div className="flex flex-col gap-1.5">
          {(['H', 'X', 'Z'] as GateType[]).map((gate) => (
            <button
              key={gate}
              type="button"
              onClick={() => handleGate(gate)}
              aria-label={`Apply ${gate} quantum gate`}
              className="flex h-8 w-10 items-center justify-center rounded-md border border-[var(--accent-primary-border)] bg-[var(--bg-surface)] font-mono text-xs font-bold text-[var(--accent-primary)] transition-all hover:bg-[var(--accent-primary-soft)] active:scale-95"
            >
              {gate}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset qubit to |0⟩"
            title="Reset to |0⟩"
            className="flex h-7 w-10 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-[10px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
        <span>{lastGate}</span>
        <span>
          ({bloch.x.toFixed(0)}, {bloch.y.toFixed(0)}, {bloch.z.toFixed(0)}) • #{gateCount}
        </span>
      </div>
    </div>
  );
};
