import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const parent = canvas.parentElement;
      const getSize = () => ({
        w: Math.max(300, parent?.clientWidth ?? window.innerWidth),
        h: Math.max(300, parent?.clientHeight ?? window.innerHeight),
      });

      const initial = getSize();
      renderer.setSize(initial.w, initial.h, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, initial.w / initial.h, 0.1, 100);
      camera.position.z = 8;

      const count = 240;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        color: 0x60a5fa,
        size: 0.055,
        transparent: true,
        opacity: 0.65,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const onResize = () => {
        if (!renderer) return;
        const size = getSize();
        camera.aspect = size.w / size.h;
        camera.updateProjectionMatrix();
        renderer.setSize(size.w, size.h, false);
      };

      window.addEventListener('resize', onResize);

      const renderFrame = () => {
        if (!renderer) return;
        if (!prefersReducedMotion) {
          points.rotation.y += 0.0009;
          points.rotation.x += 0.0004;
        }
        renderer.render(scene, camera);
        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      renderFrame();

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        geometry.dispose();
        material.dispose();
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
