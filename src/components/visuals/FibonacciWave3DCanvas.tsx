import { useEffect, useRef } from 'react';

interface FibonacciWave3DCanvasProps {
  subtle?: boolean;
}

const PHI = (1 + Math.sqrt(5)) / 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function lerpColor(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): [number, number, number] {
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * t),
    Math.round(c1[1] + (c2[1] - c1[1]) * t),
    Math.round(c1[2] + (c2[2] - c1[2]) * t),
  ];
}

const COL_TEAL: [number, number, number] = [45, 212, 191];
const COL_EMERALD: [number, number, number] = [0, 255, 65];
const COL_LIME: [number, number, number] = [163, 230, 53];

function sampleWaveRgb(mixPos: number): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, mixPos));
  if (clamped < 0.45) {
    return lerpColor(COL_TEAL, COL_EMERALD, clamped / 0.45);
  }
  return lerpColor(COL_EMERALD, COL_LIME, (clamped - 0.45) / 0.55);
}

/**
 * Pure 2D canvas Fibonacci wave & constellation renderer.
 * Zero external dependencies and zero WebGL context usage so it renders
 * reliably in every browser, mobile device, and sandboxed preview frame.
 */
export function FibonacciWave3DCanvas({ subtle = false }: FibonacciWave3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.pointerEvents = 'none';
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        if (canvas.parentNode === container) container.removeChild(canvas);
      };
    }

    const hostSection =
      container.closest('section, footer') || container.parentElement || container;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const RIBBON_COUNT = subtle ? 13 : 21;
    const SEGMENTS = 72;
    const NODE_COUNT = subtle ? 44 : 68;
    const SPARK_COUNT = subtle ? 21 : 34;
    const SPIRAL_PTS = 96;

    const ribbons = Array.from({ length: RIBBON_COUNT }, (_, r) => {
      const tNorm = r / Math.max(1, RIBBON_COUNT - 1);
      return {
        tNorm,
        phase: r * (GOLDEN_ANGLE * 0.38),
        yOffset: (tNorm - 0.5) * 0.16,
        ampScale: 0.72 + Math.sin(tNorm * Math.PI * PHI) * 0.34,
        alpha: subtle
          ? 0.08 + Math.sin(tNorm * Math.PI) * 0.14
          : 0.14 + Math.sin(tNorm * Math.PI) * 0.24,
      };
    });

    const nodeSeeds = Array.from({ length: NODE_COUNT }, (_, i) => {
      const frac = (i + 0.5) / NODE_COUNT;
      const u = frac * 2 - 1;
      const angle = i * GOLDEN_ANGLE;
      const radial = Math.sqrt(frac) * 0.14;
      const rgb = sampleWaveRgb((u + 1) * 0.5);
      return {
        u,
        oy: Math.sin(angle) * radial,
        speed: 0.55 + ((i * 7) % 13) * 0.05,
        depth: 0.65 + (Math.cos(angle) * 0.5 + 0.5) * 0.35,
        rgb,
      };
    });

    const sparkSeeds = Array.from({ length: SPARK_COUNT }, (_, i) => {
      const u = ((i + 0.5) / SPARK_COUNT) * 2 - 1;
      const ang = i * GOLDEN_ANGLE * 2;
      return {
        u,
        oy: Math.sin(ang) * 0.24,
        isTeal: i % 3 === 0,
      };
    });

    const nodeScreenX = new Float32Array(NODE_COUNT);
    const nodeScreenY = new Float32Array(NODE_COUNT);

    let width = 1280;
    let height = 640;
    let dpr = 1;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(Math.floor(rect.width), 300);
      height = Math.max(Math.floor(rect.height), 220);
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    updateSize();

    let targetPtrX = 0;
    let targetPtrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;

    const onPointerMove = (e: Event) => {
      const pe = e as PointerEvent;
      if (pe.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPtrX = ((pe.clientX - rect.left) / rect.width) * 2 - 1;
      targetPtrY = ((pe.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const onPointerLeave = () => {
      targetPtrX = 0;
      targetPtrY = 0;
    };

    hostSection.addEventListener('pointermove', onPointerMove, { passive: true });
    hostSection.addEventListener('pointerleave', onPointerLeave, { passive: true });
    hostSection.addEventListener('pointercancel', onPointerLeave, { passive: true });

    let inView = true;
    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.02 }
          )
        : null;
    intersectionObserver?.observe(hostSection);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updateSize())
        : null;
    resizeObserver?.observe(container);

    const evalWaveNormY = (
      u: number,
      elapsed: number,
      phase: number,
      amp: number
    ) => {
      const slope = -u * 0.14;
      const h1 = Math.sin(u * Math.PI * 1.618 + elapsed * 0.68 + phase) * 0.11;
      const h2 = Math.cos(u * Math.PI * 2.618 - elapsed * 0.5 + phase * 1.3) * 0.055;
      const h3 = Math.sin(u * Math.PI * 4.236 + elapsed * 0.96 + phase * 0.7) * 0.022;
      const ptrDist = u - smoothPtrX * 0.8;
      const ptrLift = Math.exp(-ptrDist * ptrDist * 5.2) * smoothPtrY * 0.075;
      return 0.5 + slope + (h1 + h2 + h3) * amp + ptrLift;
    };

    const drawFrame = (elapsed: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle golden-ratio logarithmic spiral halo
      ctx.save();
      const spiralCx = width * 0.74 + smoothPtrX * 16;
      const spiralCy = height * 0.38 + smoothPtrY * 10;
      const spiralScale = Math.min(width, height) * 0.075;
      const rot = Math.sin(elapsed * 0.22) * 0.08;
      const spiralGrad = ctx.createLinearGradient(
        spiralCx - spiralScale * 3,
        spiralCy - spiralScale * 2,
        spiralCx + spiralScale * 3,
        spiralCy + spiralScale * 2
      );
      spiralGrad.addColorStop(0, `rgba(45, 212, 191, ${subtle ? 0.08 : 0.16})`);
      spiralGrad.addColorStop(0.5, `rgba(0, 255, 65, ${subtle ? 0.12 : 0.22})`);
      spiralGrad.addColorStop(1, `rgba(163, 230, 53, ${subtle ? 0.05 : 0.1})`);
      ctx.beginPath();
      for (let i = 0; i < SPIRAL_PTS; i++) {
        const s = i / (SPIRAL_PTS - 1);
        const theta = s * Math.PI * 3.2 + rot;
        const rad =
          0.24 * Math.pow(PHI, (2 * s * Math.PI * 3.2) / Math.PI) * 0.42 * spiralScale;
        const sx = spiralCx + Math.cos(theta) * rad;
        const sy = spiralCy + Math.sin(theta) * rad * 0.72;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = spiralGrad;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      // 2. Flowing golden-ratio wave ribbons
      const baseRibbonGrad = ctx.createLinearGradient(0, 0, width, 0);
      baseRibbonGrad.addColorStop(0, 'rgba(45, 212, 191, 1)');
      baseRibbonGrad.addColorStop(0.45, 'rgba(0, 255, 65, 1)');
      baseRibbonGrad.addColorStop(1, 'rgba(163, 230, 53, 1)');

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = baseRibbonGrad;
      ctx.lineWidth = subtle ? 1 : 1.25;

      for (let r = 0; r < ribbons.length; r++) {
        const rec = ribbons[r];
        ctx.globalAlpha = rec.alpha;
        ctx.beginPath();
        for (let i = 0; i <= SEGMENTS; i++) {
          const frac = i / SEGMENTS;
          const u = frac * 2 - 1;
          const x = frac * width;
          const y =
            (evalWaveNormY(u, elapsed, rec.phase, rec.ampScale) + rec.yOffset) * height;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 3. Compute Fibonacci phyllotaxis node positions
      for (let i = 0; i < NODE_COUNT; i++) {
        const s = nodeSeeds[i];
        const frac = (s.u + 1) * 0.5;
        const baseY = evalWaveNormY(s.u, elapsed, i * 0.14, 0.92);
        nodeScreenX[i] =
          frac * width + Math.sin(elapsed * 0.35 + i) * 7 + smoothPtrX * 10 * s.depth;
        nodeScreenY[i] =
          (baseY + s.oy) * height +
          Math.cos(elapsed * s.speed + i) * 8 +
          smoothPtrY * 6 * s.depth;
      }

      // 4. Plexus constellation edges connecting nearby nodes
      const maxDist = Math.min(width, 1360) * 0.115;
      const maxDistSq = maxDist * maxDist;
      ctx.save();
      ctx.lineWidth = 0.85;
      for (let a = 0; a < NODE_COUNT; a++) {
        const ax = nodeScreenX[a];
        const ay = nodeScreenY[a];
        for (let b = a + 1; b < NODE_COUNT; b++) {
          const dx = ax - nodeScreenX[b];
          const dy = ay - nodeScreenY[b];
          const d2 = dx * dx + dy * dy;
          if (d2 < maxDistSq) {
            const fade = 1 - Math.sqrt(d2) / maxDist;
            const rgb = nodeSeeds[a].rgb;
            ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${
              fade * (subtle ? 0.16 : 0.28)
            })`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(nodeScreenX[b], nodeScreenY[b]);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // 5. Glowing Fibonacci nodes
      ctx.save();
      for (let i = 0; i < NODE_COUNT; i++) {
        const x = nodeScreenX[i];
        const y = nodeScreenY[i];
        const s = nodeSeeds[i];
        const rgb = s.rgb;
        const r = (subtle ? 2.4 : 3.2) * s.depth;

        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${
          (subtle ? 0.22 : 0.36) * s.depth
        })`;
        ctx.beginPath();
        ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(236, 252, 203, ${(subtle ? 0.55 : 0.85) * s.depth})`;
        ctx.beginPath();
        ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 6. Crisp square data sparkle motes
      ctx.save();
      for (let i = 0; i < SPARK_COUNT; i++) {
        const sp = sparkSeeds[i];
        const frac = (sp.u + 1) * 0.5;
        const wy = evalWaveNormY(sp.u, elapsed * 0.9, i * 0.3, 0.86);
        const sx = frac * width;
        const sy = (wy + sp.oy) * height + Math.sin(elapsed * 0.8 + i) * 12;
        const sz = subtle ? 2.2 : 2.8;
        ctx.fillStyle = sp.isTeal
          ? `rgba(45, 212, 191, ${subtle ? 0.35 : 0.6})`
          : `rgba(190, 242, 100, ${subtle ? 0.35 : 0.6})`;
        ctx.fillRect(sx - sz * 0.5, sy - sz * 0.5, sz, sz);
      }
      ctx.restore();
    };

    let rafId = 0;
    let time = 0;
    let lastTs = performance.now();

    const tick = () => {
      const now = performance.now();
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (inView && !document.hidden) {
        if (!prefersReducedMotion) {
          time += dt;
        }
        const damp = 1 - Math.exp(-4.5 * dt);
        smoothPtrX += (targetPtrX - smoothPtrX) * damp;
        smoothPtrY += (targetPtrY - smoothPtrY) * damp;
        drawFrame(time);
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    drawFrame(0);
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      hostSection.removeEventListener('pointermove', onPointerMove);
      hostSection.removeEventListener('pointerleave', onPointerLeave);
      hostSection.removeEventListener('pointercancel', onPointerLeave);
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [subtle]);

  return (
    <div
      ref={mountRef}
      className="alc-fibonacci-3d-canvas"
      aria-hidden="true"
    />
  );
}
