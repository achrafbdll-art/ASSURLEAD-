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

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mouseX = -1000;
    let mouseY = -1000;
    let isHovered = false;

    const drawStar8 = (
      cx: number,
      cy: number,
      rOut: number,
      rIn: number,
      strokeAlpha: number,
      fillAlpha: number
    ) => {
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI) / 8;
        const r = i % 2 === 0 ? rOut : rIn;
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

      ctx.lineWidth = 1.2;
      ctx.strokeStyle = `rgba(0, 255, 65, ${strokeAlpha})`;
      ctx.stroke();

      // Point central fixe du motif Zellige
      ctx.beginPath();
      ctx.arc(cx, cy, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 255, 65, ${Math.min(0.48, strokeAlpha + 0.1)})`;
      ctx.fill();
    };

    const renderFixedPattern = () => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 768;
      const spacing = isMobile ? 114 : 124;
      const rOut = spacing * 0.35;
      const rIn = rOut * 0.63;
      const baseStroke = subtle ? 0.13 : 0.19;
      const startOffset = spacing * 0.5;

      for (let cx = startOffset; cx < width + spacing; cx += spacing) {
        for (let cy = startOffset; cy < height + spacing; cy += spacing) {
          const dist = isHovered ? Math.hypot(cx - mouseX, cy - mouseY) : 9999;
          const hoverFactor = dist < 210 ? 1 - dist / 210 : 0;
          const strokeAlpha = Math.min(0.45, baseStroke + hoverFactor * 0.22);
          const fillAlpha = (subtle ? 0.014 : 0.022) + hoverFactor * 0.035;

          drawStar8(cx, cy, rOut, rIn, strokeAlpha, fillAlpha);

          // Point de repère discret au centre de l'intervalle entre 4 étoiles
          ctx.beginPath();
          ctx.arc(cx + spacing * 0.5, cy + spacing * 0.5, 1.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 255, 65, ${subtle ? 0.08 : 0.12})`;
          ctx.fill();
        }
      }
    };

    const setupSize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(Math.floor(rect.width), 320);
      height = Math.max(Math.floor(rect.height), 240);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFixedPattern();
    };

    setupSize();

    let rafDraw = 0;
    const scheduleRender = () => {
      if (rafDraw) return;
      rafDraw = window.requestAnimationFrame(() => {
        rafDraw = 0;
        renderFixedPattern();
      });
    };

    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      const rect = canvas.getBoundingClientRect();
      mouseX = pe.clientX - rect.left;
      mouseY = pe.clientY - rect.top;
      isHovered = true;
      scheduleRender();
    };

    const onLeave = () => {
      isHovered = false;
      scheduleRender();
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => setupSize())
        : null;
    resizeObserver?.observe(section);

    return () => {
      if (rafDraw) window.cancelAnimationFrame(rafDraw);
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
