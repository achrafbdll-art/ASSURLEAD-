import { useEffect, useRef } from 'react';

interface ObsidianSpheresCanvasProps {
  subtle?: boolean;
}

interface SpherePalette {
  coreMid: string;
  coreDark: string;
  coreEdge: string;
  emeraldTint: string;
  specularColor: string;
  pinpointAlpha: number;
  rimAlpha: number;
}

function createObsidianWaveSprite(size: number, p: SpherePalette): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;

  const cx = size * 0.5;
  const cy = size * 0.5;
  const r = size * 0.46;

  // Ambient occlusion shadow halo for deep 3D row-to-row depth separation
  const ao = g.createRadialGradient(cx, cy + r * 0.08, r * 0.76, cx, cy + r * 0.08, r * 1.1);
  ao.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  ao.addColorStop(1, 'rgba(0, 0, 0, 0)');
  g.beginPath();
  g.arc(cx, cy + r * 0.08, r * 1.1, 0, Math.PI * 2);
  g.fillStyle = ao;
  g.fill();

  g.save();
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.clip();

  // Primary glossy black obsidian 3D sphere shading
  const bodyGrad = g.createRadialGradient(
    cx - r * 0.3,
    cy - r * 0.32,
    r * 0.03,
    cx + r * 0.14,
    cy + r * 0.18,
    r * 1.05
  );
  bodyGrad.addColorStop(0, p.coreMid);
  bodyGrad.addColorStop(0.28, p.coreDark);
  bodyGrad.addColorStop(0.7, p.coreEdge);
  bodyGrad.addColorStop(1, '#010102');
  g.fillStyle = bodyGrad;
  g.fillRect(0, 0, size, size);

  // Emerald crest sheen on illuminated wave ridges & interactive ripples
  if (p.emeraldTint !== 'none') {
    const em = g.createRadialGradient(
      cx - r * 0.12,
      cy - r * 0.24,
      r * 0.02,
      cx,
      cy - r * 0.06,
      r * 0.82
    );
    em.addColorStop(0, p.emeraldTint);
    em.addColorStop(0.55, 'rgba(0, 255, 65, 0.1)');
    em.addColorStop(1, 'rgba(0, 0, 0, 0)');
    g.fillStyle = em;
    g.fillRect(0, 0, size, size);
  }

  // Softbox studio reflection
  g.beginPath();
  g.ellipse(cx - r * 0.3, cy - r * 0.32, r * 0.18, r * 0.12, -0.55, 0, Math.PI * 2);
  g.fillStyle = `rgba(255, 255, 255, ${p.pinpointAlpha * 0.42})`;
  g.fill();

  // Sharp primary mirror reflection dot
  g.beginPath();
  g.arc(cx - r * 0.31, cy - r * 0.33, r * 0.1, 0, Math.PI * 2);
  g.fillStyle = p.specularColor;
  g.globalAlpha = p.pinpointAlpha;
  g.fill();
  g.globalAlpha = 1;

  // Fine upper rim catchlight so large spheres pop crisply against neighbors
  const rim = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  rim.addColorStop(0, `rgba(255, 255, 255, ${p.rimAlpha})`);
  rim.addColorStop(0.42, 'rgba(255, 255, 255, 0.04)');
  rim.addColorStop(1, 'rgba(0, 0, 0, 0.88)');
  g.beginPath();
  g.arc(cx, cy, r - 0.8, 0, Math.PI * 2);
  g.lineWidth = 1.8;
  g.strokeStyle = rim;
  g.stroke();

  g.restore();
  return c;
}

export function ObsidianSpheresCanvas({ subtle = false }: ObsidianSpheresCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hostSection =
      canvas.closest('section') || canvas.parentElement || canvas;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const spriteSize = 128;

    // 1. Deep glossy obsidian sphere with crisp white studio glint
    const darkSprite = createObsidianWaveSprite(spriteSize, {
      coreMid: '#31363d',
      coreDark: '#101317',
      coreEdge: '#040507',
      emeraldTint: 'none',
      specularColor: '#ffffff',
      pinpointAlpha: 0.84,
      rimAlpha: 0.24,
    });

    // 2. Emerald-kissed crest sphere along rolling wave ridges
    const crestSprite = createObsidianWaveSprite(spriteSize, {
      coreMid: '#213f2d',
      coreDark: '#0b1810',
      coreEdge: '#030604',
      emeraldTint: 'rgba(0, 255, 65, 0.44)',
      specularColor: '#d1fae5',
      pinpointAlpha: 0.94,
      rimAlpha: 0.36,
    });

    // 3. Active cursor/touch & traveling shockwave neon obsidian sphere
    const neonSprite = createObsidianWaveSprite(spriteSize, {
      coreMid: '#15803d',
      coreDark: '#072a16',
      coreEdge: '#020905',
      emeraldTint: 'rgba(0, 255, 65, 0.9)',
      specularColor: '#00ff41',
      pinpointAlpha: 1,
      rimAlpha: 0.65,
    });

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 26;
    let rows = 14;
    let waveH = new Float32Array(cols * rows);
    let waveNext = new Float32Array(cols * rows);
    let waveV = new Float32Array(cols * rows);
    let rippleE = new Float32Array(cols * rows);

    const setupGrid = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(rect?.width || window.innerWidth, 320);
      height = Math.max(rect?.height || 520, 320);
      const isMobile = width < 768;
      dpr = isMobile
        ? Math.min(window.devicePixelRatio || 1, 1.5)
        : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Calibrage exact du nombre de sphères et de la perspective (desktop ~38px -> ~76px, mobile optimisé 60fps)
      cols = isMobile ? (subtle ? 14 : 20) : subtle ? 30 : 44;
      rows = isMobile ? (subtle ? 9 : 13) : subtle ? 14 : 22;
      const total = cols * rows;
      if (waveH.length !== total) {
        waveH = new Float32Array(total);
        waveNext = new Float32Array(total);
        waveV = new Float32Array(total);
        rippleE = new Float32Array(total);
      }
    };

    setupGrid();

    let pointerActive = false;
    let pointerNormX = 0.5;
    let pointerNormY = 0.56;
    let smoothNormX = 0.5;
    let smoothNormY = 0.56;
    let prevNormX = 0.5;
    let prevNormY = 0.56;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNormX = (clientX - rect.left) / rect.width;
      pointerNormY = (clientY - rect.top) / rect.height;
      pointerActive = true;
    };

    const injectRippleAt = (nxTarget: number, nyTarget: number, strength: number, radiusFactor = 0.085) => {
      for (let r = 0; r < rows; r++) {
        const ny = 0.16 + (r / Math.max(1, rows - 1)) * 0.86;
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols - 1);
          const dx = (nx - nxTarget) * 1.3;
          const dy = ny - nyTarget;
          const d2 = dx * dx + dy * dy;
          if (d2 < radiusFactor) {
            const idx = r * cols + c;
            const falloff = Math.exp(-d2 * (1.8 / radiusFactor));
            waveV[idx] = Math.max(-5.5, Math.min(5.5, waveV[idx] - falloff * strength));
            rippleE[idx] = Math.min(1, rippleE[idx] + falloff * 0.95);
          }
        }
      }
    };

    const onPointerMove = (e: Event) => {
      const pe = e as PointerEvent;
      updatePointer(pe.clientX, pe.clientY);
    };

    const onPointerDown = (e: Event) => {
      const pe = e as PointerEvent;
      updatePointer(pe.clientX, pe.clientY);
      injectRippleAt(pointerNormX, pointerNormY, 4.4, 0.095);
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    hostSection.addEventListener('pointermove', onPointerMove, { passive: true });
    hostSection.addEventListener('pointerdown', onPointerDown, { passive: true });
    hostSection.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let inView = true;
    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.02 }
          )
        : null;
    observer?.observe(hostSection);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => setupGrid())
        : null;
    if (canvas.parentElement) {
      resizeObserver?.observe(canvas.parentElement);
    }

    let rafId = 0;
    let time = 0;
    let pulseTimer = 0;
    let lastTs = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.033);
      lastTs = now;

      if (inView && !document.hidden) {
        if (!prefersReducedMotion) {
          time += dt * 1.45;
          pulseTimer += dt;
          if (pulseTimer > 3.1) {
            pulseTimer = 0;
            const rx = 0.25 + ((Math.sin(time * 1.7) + 1) * 0.25);
            const ry = 0.45 + ((Math.cos(time * 1.1) + 1) * 0.16);
            injectRippleAt(rx, ry, subtle ? 1.8 : 2.8, 0.075);
          }
        }

        smoothNormX += (pointerNormX - smoothNormX) * 0.2;
        smoothNormY += (pointerNormY - smoothNormY) * 0.2;
        const speed = Math.hypot(smoothNormX - prevNormX, smoothNormY - prevNormY);
        prevNormX = smoothNormX;
        prevNormY = smoothNormY;

        if (pointerActive) {
          for (let r = 0; r < rows; r++) {
            const ny = 0.16 + (r / Math.max(1, rows - 1)) * 0.86;
            for (let c = 0; c < cols; c++) {
              const nx = c / Math.max(1, cols - 1);
              const dx = (nx - smoothNormX) * 1.3;
              const dy = ny - smoothNormY;
              const d2 = dx * dx + dy * dy;
              if (d2 < 0.058) {
                const idx = r * cols + c;
                const falloff = Math.exp(-d2 * 30);
                if (speed > 0.001) {
                  waveV[idx] = Math.max(
                    -5.5,
                    Math.min(5.5, waveV[idx] - falloff * Math.min(speed * 42, 2.8))
                  );
                }
                rippleE[idx] = Math.max(rippleE[idx], falloff * 0.92);
              }
            }
          }
        }

        for (let r = 0; r < rows; r++) {
          const rUp = Math.max(0, r - 1);
          const rDown = Math.min(rows - 1, r + 1);
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const cLeft = Math.max(0, c - 1);
            const cRight = Math.min(cols - 1, c + 1);

            const neighborAvg =
              (waveH[r * cols + cLeft] +
                waveH[r * cols + cRight] +
                waveH[rUp * cols + c] +
                waveH[rDown * cols + c]) *
              0.25;

            const accel = (neighborAvg - waveH[idx]) * 44 - waveH[idx] * 6.5;
            waveV[idx] = Math.max(
              -5.5,
              Math.min(5.5, (waveV[idx] + accel * dt) * Math.exp(-2.1 * dt))
            );
            waveNext[idx] = Math.max(-2.4, Math.min(2.4, waveH[idx] + waveV[idx] * dt * 11));
            rippleE[idx] *= Math.exp(-1.9 * dt);
          }
        }
        const swap = waveH;
        waveH = waveNext;
        waveNext = swap;

        ctx.clearRect(0, 0, width, height);

        const horizonY = height * (subtle ? 0.14 : 0.185);
        const bottomY = height * 1.05;

        for (let r = 0; r < rows; r++) {
          const depth = r / Math.max(1, rows - 1);
          const persp = 0.42 + Math.pow(depth, 1.08) * 0.88;
          const rowY = horizonY + Math.pow(depth, 1.38) * (bottomY - horizonY);
          const rowSpan = width * (1.06 + Math.pow(depth, 1.12) * 1.02);
          const stepX = rowSpan / Math.max(1, cols - 1);
          const stagger = (r % 2) * stepX * 0.5;

          const sphereRadius = Math.max(stepX * 0.54, 11 * persp);

          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const colNorm = c / Math.max(1, cols - 1) - 0.5;
            const px = width * 0.5 + colNorm * rowSpan + stagger;

            const nx = c * 0.28;
            const nz = r * 0.42;
            const swell =
              Math.sin(nx + time * 1.15) * Math.cos(nz * 0.85 - time * 0.92) * 0.56 +
              Math.sin(nx * 0.48 - nz * 0.58 + time * 1.55) * 0.44;

            // Gentle concave valley in center and lifted flanks matching reference horizon
            const edgeCrest = colNorm * colNorm * (subtle ? 26 : 38) * (1 - depth * 0.55);
            const displacement = (swell * 20 + waveH[idx] * 24) * persp + edgeCrest;
            const py = rowY - displacement;

            const crestMix = Math.max(
              0,
              Math.min(1, (swell + Math.abs(waveH[idx]) * 0.45 - 0.04) * 1.32)
            );
            const neonMix = Math.max(
              0,
              Math.min(1, rippleE[idx] + Math.max(0, Math.abs(waveV[idx]) - 0.45) * 0.25)
            );
            const scaleBoost = 1 + swell * 0.08 + neonMix * 0.18;
            const diameter = sphereRadius * 2 * scaleBoost;
            const drawX = px - diameter * 0.5;
            const drawY = py - diameter * 0.5;

            const horizonFade = r < 2 ? 0.5 + r * 0.25 : 1;
            const depthAlpha =
              (subtle ? 0.62 + depth * 0.34 : 0.88 + depth * 0.12) * horizonFade;

            ctx.globalAlpha = depthAlpha;
            ctx.drawImage(darkSprite, drawX, drawY, diameter, diameter);

            if (crestMix > 0.1) {
              ctx.globalAlpha = depthAlpha * crestMix * (subtle ? 0.6 : 0.85);
              ctx.drawImage(crestSprite, drawX, drawY, diameter, diameter);
            }

            if (neonMix > 0.03) {
              ctx.globalAlpha = Math.min(1, depthAlpha * neonMix);
              ctx.drawImage(neonSprite, drawX, drawY, diameter, diameter);
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      resizeObserver?.disconnect();
      hostSection.removeEventListener('pointermove', onPointerMove);
      hostSection.removeEventListener('pointerdown', onPointerDown);
      hostSection.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [subtle]);

  return (
    <canvas
      ref={canvasRef}
      className="alc-obsidian-canvas"
      aria-hidden="true"
    />
  );
}
