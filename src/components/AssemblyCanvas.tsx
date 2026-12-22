import { useEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';
import * as THREE from 'three';

export type AssemblyPartKey = 'driver' | 'cup' | 'pcb' | 'cushion' | null;

const PART_CARDS: {
  key: Exclude<AssemblyPartKey, null>;
  index: string;
  label: string;
  title: string;
  desc: string;
}[] = [
  {
    key: 'driver',
    index: '01',
    label: 'Acoustic Driver',
    title: '40mm Titanium Dome',
    desc: 'Zero-distortion diaphragm engineered for deep sub-bass.',
  },
  {
    key: 'cup',
    index: '02',
    label: 'Enclosure',
    title: 'CNC Aluminum Cup',
    desc: 'Machined acoustic chamber eliminates unwanted resonance.',
  },
  {
    key: 'pcb',
    index: '03',
    label: 'Processor',
    title: 'ZYVEN S2 Silicon',
    desc: 'Dual-core DSP powers adaptive ANC and spatial audio.',
  },
  {
    key: 'cushion',
    index: '04',
    label: 'Ear Cushion',
    title: 'Memory Foam Seal',
    desc: 'Magnetic snap-fit cushions with acoustic isolation.',
  },
];

const ACTIVE_LABELS: Record<Exclude<AssemblyPartKey, null>, string> = {
  driver: '01 · 40mm Titanium Dome',
  cup: '02 · CNC Aluminum Cup',
  pcb: '03 · ZYVEN S2 Silicon DSP',
  cushion: '04 · Memory Foam Seal',
};

interface SideMeshes {
  side: number;
  cup: THREE.Group;
  pcb: THREE.Group;
  driver: THREE.Group;
  cushion: THREE.Mesh;
}

export function AssemblyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(0.35);
  const activePartRef = useRef<AssemblyPartKey>(null);

  const [sliderVal, setSliderVal] = useState(35);
  const [activePart, setActivePart] = useState<AssemblyPartKey>(null);

  useEffect(() => {
    progressRef.current = sliderVal / 100;
  }, [sliderVal]);

  useEffect(() => {
    activePartRef.current = activePart;
  }, [activePart]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
      camera.position.set(0, 0.25, 6.4);

      const resize = () => {
        const parent = canvas.parentElement;
        if (!parent || !renderer) return;
        const w = Math.max(300, parent.clientWidth);
        const h = Math.max(300, parent.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };

      resize();
      window.addEventListener('resize', resize);

      scene.add(new THREE.AmbientLight(0xdbeafe, 0.72));
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
      keyLight.position.set(4, 6, 5);
      scene.add(keyLight);

      const blueRim = new THREE.PointLight(0x60a5fa, 2.4, 16);
      blueRim.position.set(-4, 2, 3);
      scene.add(blueRim);

      const cyanRim = new THREE.PointLight(0x38bdf8, 1.6, 14);
      cyanRim.position.set(4, -2, -3);
      scene.add(cyanRim);

      const assemblyGroup = new THREE.Group();
      scene.add(assemblyGroup);

      const makeTitanium = () =>
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.24 });
      const makeDarkMetal = () =>
        new THREE.MeshStandardMaterial({ color: 0x1e222d, metalness: 0.75, roughness: 0.32 });
      const makeBlueGlow = () =>
        new THREE.MeshStandardMaterial({
          color: 0x60a5fa,
          emissive: 0x2563eb,
          emissiveIntensity: 0.8,
          metalness: 0.4,
          roughness: 0.2,
        });
      const makeCopper = () =>
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9, roughness: 0.25 });
      const makePcb = () =>
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.4 });
      const makeCushion = () =>
        new THREE.MeshStandardMaterial({ color: 0x111318, metalness: 0.1, roughness: 0.85 });

      const headband = new THREE.Mesh(
        new THREE.TorusGeometry(1.45, 0.11, 20, 64, Math.PI),
        makeTitanium(),
      );
      headband.position.set(0, 0.35, 0);
      assemblyGroup.add(headband);

      const buildSide = (side: number): SideMeshes => {
        const cup = new THREE.Group();
        const shell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.68, 0.74, 0.28, 40),
          makeDarkMetal(),
        );
        shell.rotation.z = Math.PI / 2;
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.62, 0.035, 16, 48),
          makeBlueGlow(),
        );
        ring.rotation.y = Math.PI / 2;
        ring.position.x = side * 0.15;
        cup.add(shell, ring);

        const pcb = new THREE.Group();
        const board = new THREE.Mesh(
          new THREE.CylinderGeometry(0.52, 0.52, 0.06, 32),
          makePcb(),
        );
        board.rotation.z = Math.PI / 2;
        const chip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.24), makeBlueGlow());
        pcb.add(board, chip);

        const driver = new THREE.Group();
        const cone = new THREE.Mesh(
          new THREE.CylinderGeometry(0.46, 0.32, 0.14, 36),
          makeTitanium(),
        );
        cone.rotation.z = Math.PI / 2;
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 14, 32), makeCopper());
        coil.rotation.y = Math.PI / 2;
        coil.position.x = side * 0.07;
        driver.add(cone, coil);

        const cushion = new THREE.Mesh(
          new THREE.TorusGeometry(0.66, 0.18, 22, 48),
          makeCushion(),
        );
        cushion.rotation.y = Math.PI / 2;

        assemblyGroup.add(cup, pcb, driver, cushion);
        return { side, cup, pcb, driver, cushion };
      };

      const left = buildSide(-1);
      const right = buildSide(1);

      let dragging = false;
      let prevX = 0;
      let prevY = 0;
      let targetRotY = -0.35;
      let targetRotX = 0.12;
      let currentRotY = -0.35;
      let currentRotX = 0.12;
      let smoothedProgress = progressRef.current;

      const onPointerDown = (e: PointerEvent) => {
        dragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
      };

      const onPointerMove = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.7, Math.min(0.7, targetRotX + dy * 0.006));
      };

      const onPointerUp = (e: PointerEvent) => {
        dragging = false;
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      };

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerUp);

      const updateHighlight = (active: AssemblyPartKey) => {
        const partMap: Record<Exclude<AssemblyPartKey, null>, THREE.Object3D[]> = {
          driver: [left.driver, right.driver],
          cup: [left.cup, right.cup],
          pcb: [left.pcb, right.pcb],
          cushion: [left.cushion, right.cushion],
        };

        (Object.keys(partMap) as Exclude<AssemblyPartKey, null>[]).forEach((k) => {
          const isMatch = k === active;
          partMap[k].forEach((obj) => {
            obj.traverse((child) => {
              if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
                if (isMatch) {
                  child.material.emissive.setHex(0x38bdf8);
                  child.material.emissiveIntensity = 0.65;
                } else {
                  child.material.emissive.setHex(0x000000);
                  child.material.emissiveIntensity = 0;
                }
              }
            });
          });
        });
      };

      let lastActive: AssemblyPartKey = null;

      const animate = () => {
        if (!renderer) return;
        smoothedProgress += (progressRef.current - smoothedProgress) * 0.1;
        const spread = 1 - smoothedProgress; // 1 = exploded, 0 = assembled

        const applySide = (s: SideMeshes) => {
          const base = s.side;
          s.cup.position.set(base * (1.58 + spread * 1.15), -0.35, 0);
          s.pcb.position.set(base * (1.42 + spread * 0.58), -0.35, 0);
          s.driver.position.set(base * (1.28 + spread * 0.08), -0.35, 0);
          s.cushion.position.set(base * (1.14 - spread * 0.34), -0.35, 0);
        };

        applySide(left);
        applySide(right);
        headband.position.y = 0.35 + spread * 0.42;

        if (!dragging) {
          targetRotY += 0.0022;
        }
        currentRotY += (targetRotY - currentRotY) * 0.08;
        currentRotX += (targetRotX - currentRotX) * 0.08;

        assemblyGroup.rotation.y = currentRotY;
        assemblyGroup.rotation.x = currentRotX;

        if (lastActive !== activePartRef.current) {
          lastActive = activePartRef.current;
          updateHighlight(lastActive);
        }

        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(animate);
      };

      animate();

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerUp);
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            if (obj.material instanceof THREE.Material) obj.material.dispose();
          }
        });
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  const isAssembled = sliderVal >= 90;

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-dark-primary">
            Interactive 3D Assembly
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-dark-on-surface text-balance">
            Beauty meets engineering.
          </h2>
          <p className="text-sm sm:text-base text-dark-on-surface-variant max-w-2xl">
            Drag to orbit in 3D, scrub the slider to watch precision-machined acoustic layers snap
            together, or click any component below to highlight it.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSliderVal(isAssembled ? 0 : 100)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-dark-on-surface hover:bg-dark-surface-container-highest/70 transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer text-sm font-semibold"
        >
          <Layers className="w-4 h-4 text-dark-primary" />
          <span>{isAssembled ? 'Explode Components' : 'Assemble Headphones'}</span>
        </button>
      </div>

      {/* Interactive 3D Stage */}
      <div className="relative rounded-2xl overflow-hidden glass-panel">
        <div className="relative w-full h-[380px] sm:h-[480px] bg-dark-surface-container-lowest/70">
          <canvas
            ref={canvasRef}
            className="w-full h-full block cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D headphone assembly"
          />

          {/* Top readout */}
          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <span className="px-3.5 py-1.5 rounded-lg bg-dark-surface-container/80 border border-white/10 text-xs font-medium text-dark-on-surface tabular-nums font-mono">
              Assembly: {sliderVal}%
            </span>
            <span className="px-3.5 py-1.5 rounded-lg bg-dark-surface-container/80 border border-white/10 text-xs font-medium text-dark-primary">
              {activePart ? ACTIVE_LABELS[activePart] : 'All Layers · Drag to Orbit'}
            </span>
          </div>

          {/* Bottom scrub bar */}
          <div className="absolute bottom-4 left-4 right-4 px-5 py-3 rounded-xl glass-panel flex items-center gap-4">
            <span className="text-xs font-medium text-dark-on-surface-variant shrink-0">
              Exploded
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              aria-label="Headphone assembly progress"
              className="w-full accent-dark-primary cursor-pointer"
            />
            <span className="text-xs font-medium text-dark-primary shrink-0">Assembled</span>
          </div>
        </div>
      </div>

      {/* Clickable Component Inspector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PART_CARDS.map((card) => {
          const isSelected = activePart === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => {
                setActivePart(isSelected ? null : card.key);
                if (!isSelected && sliderVal > 60) {
                  setSliderVal(20);
                }
              }}
              className={`text-left p-5 rounded-xl glass-panel transition-all flex flex-col gap-1.5 cursor-pointer ${
                isSelected
                  ? 'border-dark-primary ring-1 ring-dark-primary/50 bg-dark-surface-container-high/70'
                  : 'hover:border-white/25'
              }`}
            >
              <span className="text-xs font-medium text-dark-primary">
                {card.index}. {card.label}
              </span>
              <h3 className="text-lg font-semibold text-dark-on-surface">{card.title}</h3>
              <p className="text-sm text-dark-on-surface-variant leading-relaxed">{card.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
