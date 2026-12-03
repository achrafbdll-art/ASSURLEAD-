import { useEffect, useRef } from 'react';

interface ZelligeTechCanvasProps {
  subtle?: boolean;
}

export function ZelligeTechCanvas({ subtle = false }: ZelligeTechCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const section = canvas.closest('section, footer') || canvas.parentElement || canvas;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;

    const setupSize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(Math.floor(rect.width), 320);
      height = Math.max(Math.floor(rect.height), 240);
      canvas.width = width;
      canvas.height = height;
    };

    setupSize();

    let mouseX = -1000;
    let mouseY = -1000;
    let isHovered = false;

    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      const rect = canvas.getBoundingClientRect();
      mouseX = pe.clientX - rect.left;
      mouseY = pe.clientY - rect.top;
      isHovered = true;
    };

    const onLeave = () => {
      isHovered = false;
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave, { passive: true });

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
    observer?.observe(section);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => setupSize())
        : null;
    resizeObserver?.observe(section);

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const spacing = isMobile ? 132 : 108;
    const rOut = isMobile ? 44 : 39;
    const rIn = rOut * 0.64;

    interface Pulse {
      x: number;
      y: number;
      dx: number;
      dy: number;
      progress: number;
      max: number;
    }

    const pulses: Pulse[] = [];
    const maxPulses = isMobile ? 6 : 16;

    let angleAcc = 0;
    let rafId = 0;

    const drawStar8 = (
      cx: number,
      cy: number,
      rot: number,
      strokeAlpha: number,
      fillAlpha: number,
      scaleFactor: number
    ) => {
      const scaledOut = rOut * scaleFactor;
      const scaledIn = rIn * scaleFactor;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const angle = rot + (i * Math.PI) / 8;
        const r = i % 2 === 0 ? scaledOut : scaledIn;
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      if (fillAlpha > 0) {
        ctx.fillStyle = `rgba(0, 255, 65, ${fillAlpha})`;
        ctx.fill();
      }
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = `rgba(0, 255, 65, ${strokeAlpha})`;
      ctx.stroke();

      // Center circuit dot
      ctx.beginPath();
      ctx.arc(cx, cy, 1.8 * scaleFactor, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 255, 65, ${Math.min(0.85, strokeAlpha + 0.18)})`;
      ctx.fill();
    };

    const drawFrame = () => {
      if (inView && !document.hidden) {
        ctx.clearRect(0, 0, width, height);
        angleAcc += 0.0042;

        const baseStroke = subtle ? 0.21 : 0.29;

        for (let cx = -spacing * 0.5; cx < width + spacing; cx += spacing) {
          for (let cy = -spacing * 0.5; cy < height + spacing; cy += spacing) {
            const dist = isHovered ? Math.hypot(cx - mouseX, cy - mouseY) : 9999;
            const hoverFactor = dist < 240 ? 1 - dist / 240 : 0;
            const waveBreath = 0.04 * Math.sin(angleAcc * 3 + (cx + cy) * 0.01);
            const scaleFactor = 1 + hoverFactor * 0.14 + waveBreath;
            const strokeAlpha = Math.min(0.88, baseStroke + hoverFactor * 0.55);
            const fillAlpha = 0.02 + hoverFactor * 0.14;
            const rot = angleAcc * 0.72 + (cx + cy) * 0.003 + hoverFactor * 0.22;
            drawStar8(cx, cy, rot, strokeAlpha, fillAlpha, scaleFactor);
          }
        }

        if (!prefersReducedMotion) {
          if (pulses.length < maxPulses && Math.random() < 0.075) {
            const cols = Math.ceil(width / spacing) + 1;
            const rows = Math.ceil(height / spacing) + 1;
            const gx = Math.floor(Math.random() * cols) * spacing;
            const gy = Math.floor(Math.random() * rows) * spacing;
            const angle = (Math.floor(Math.random() * 8) * Math.PI) / 4;
            pulses.push({
              x: gx,
              y: gy,
              dx: Math.cos(angle) * 2.1,
              dy: Math.sin(angle) * 2.1,
              progress: 0,
              max: spacing * 1.8,
            });
          }

          for (let i = pulses.length - 1; i >= 0; i--) {
            const p = pulses[i];
            p.x += p.dx;
            p.y += p.dy;
            p.progress += 2.1;
            if (p.progress >= p.max) {
              pulses.splice(i, 1);
              continue;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(220, 252, 231, 0.88)';
            ctx.fill();
          }
        }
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
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, [subtle]);

  return (
    <canvas
      ref={canvasRef}
      className="alc-zellige-canvas"
      aria-hidden="true"
    />
  );
}
