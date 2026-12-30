import { useEffect, useRef } from 'react';

interface NewYear2027Character3DProps {
  burstSignal?: number;
  compact?: boolean;
  useWebGL?: boolean;
}

interface Confetti2D {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
  color: string;
}

let cachedWebGLSupport: { supported: boolean; isSoftware: boolean } | null = null;

function probeWebGL(): { supported: boolean; isSoftware: boolean } {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof document === 'undefined') {
    cachedWebGLSupport = { supported: false, isSoftware: true };
    return cachedWebGLSupport;
  }
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) {
      cachedWebGLSupport = { supported: false, isSoftware: true };
      return cachedWebGLSupport;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedWebGLSupport = {
      supported: true,
      isSoftware: /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu),
    };
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = { supported: false, isSoftware: true };
    return cachedWebGLSupport;
  }
}

/**
 * Animated 3D New Year 2027 character ("Bonhomme 3D") stage.
 * - Immediately paints an animated 3D-shaded Canvas 2D mascot so first paint is instant.
 * - Progressively upgrades to a real Three.js PBR 3D character with RoomEnvironment,
 *   articulated waving arm, blinking eyes, festive top hat, scarf, "2027" star wand,
 *   and InstancedMesh celebration confetti when WebGL is available and visible.
 * - Zero errors if WebGL is disabled or unavailable.
 */
export function NewYear2027Character3D({
  burstSignal = 0,
  compact = false,
  useWebGL = true,
}: NewYear2027Character3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const triggerBurstRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (burstSignal > 0) {
      triggerBurstRef.current?.();
    }
  }, [burstSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let mode: '2d' | 'webgl' = '2d';
    let rafId = 0;
    let timeoutId = 0;
    let webglCleanup: (() => void) | null = null;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas2d = document.createElement('canvas');
    canvas2d.style.width = '100%';
    canvas2d.style.height = '100%';
    canvas2d.style.display = 'block';
    canvas2d.style.pointerEvents = 'none';
    container.innerHTML = '';
    container.appendChild(canvas2d);

    const ctx = canvas2d.getContext('2d');

    let w = compact ? 116 : 168;
    let h = compact ? 116 : 168;
    let dpr = 1;

    const sync2DSize = () => {
      const rect = container.getBoundingClientRect();
      w = Math.max(Math.floor(rect.width), compact ? 104 : 148);
      h = Math.max(Math.floor(rect.height), compact ? 104 : 148);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas2d.width = Math.floor(w * dpr);
      canvas2d.height = Math.floor(h * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sync2DSize();

    // Shared interactive excitement state
    let exciteLevel = 0;
    let jumpPhase = 0;
    let ptrX = 0;
    let ptrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;

    const confetti2d: Confetti2D[] = [];
    const palette2d = ['#fbbf24', '#fde68a', '#00ff41', '#2dd4bf', '#ffffff'];

    const spawn2DBurst = (count = 28) => {
      const cx = w * 0.5;
      const cy = h * 0.44;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const speed = 55 + Math.random() * 115;
        confetti2d.push({
          x: cx + Math.cos(angle) * 8,
          y: cy + Math.sin(angle) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 48,
          size: 2.6 + Math.random() * 3.2,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 9,
          life: 0,
          maxLife: 0.9 + Math.random() * 0.6,
          color: palette2d[i % palette2d.length],
        });
      }
    };

    const webglTriggerHooks: Array<() => void> = [];

    triggerBurstRef.current = () => {
      exciteLevel = 1;
      jumpPhase = 0.001;
      if (mode === '2d') {
        spawn2DBurst(compact ? 20 : 32);
      } else {
        webglTriggerHooks.forEach((fn) => fn());
      }
    };

    const onPointerMove = (e: Event) => {
      const pe = e as PointerEvent;
      if (pe.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      ptrX = Math.max(-1, Math.min(1, ((pe.clientX - rect.left) / rect.width) * 2 - 1));
      ptrY = Math.max(-1, Math.min(1, ((pe.clientY - rect.top) / rect.height) * 2 - 1));
    };
    const onPointerLeave = () => {
      ptrX = 0;
      ptrY = 0;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const draw3DShadedSphere = (
      c: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      r: number,
      lightColor: string,
      midColor: string,
      shadowColor: string
    ) => {
      const grad = c.createRadialGradient(
        cx - r * 0.32,
        cy - r * 0.34,
        r * 0.12,
        cx,
        cy,
        r
      );
      grad.addColorStop(0, lightColor);
      grad.addColorStop(0.58, midColor);
      grad.addColorStop(1, shadowColor);
      c.fillStyle = grad;
      c.beginPath();
      c.arc(cx, cy, r, 0, Math.PI * 2);
      c.fill();
    };

    const drawStarShape = (
      c: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      outerR: number,
      innerR: number,
      rot: number,
      fill: string
    ) => {
      c.save();
      c.translate(cx, cy);
      c.rotate(rot);
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? outerR : innerR;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
      c.fillStyle = fill;
      c.fill();
      c.restore();
    };

    const drawRoundRectPath = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      rw: number,
      rh: number,
      rad: number
    ) => {
      if (typeof c.roundRect === 'function') {
        c.roundRect(x, y, rw, rh, rad);
        return;
      }
      const r = Math.min(rad, rw / 2, rh / 2);
      c.moveTo(x + r, y);
      c.arcTo(x + rw, y, x + rw, y + rh, r);
      c.arcTo(x + rw, y + rh, x, y + rh, r);
      c.arcTo(x, y + rh, x, y, r);
      c.arcTo(x, y, x + rw, y, r);
      c.closePath();
    };

    const draw2DCharacter = (elapsed: number, dt: number) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      const scale = Math.min(w, h) / 160;
      const cx = w * 0.5 + smoothPtrX * 5 * scale;
      const baseY = h * 0.84;

      const bounce =
        Math.sin(elapsed * 3.1) * 2.4 * scale +
        (jumpPhase > 0 ? Math.sin(jumpPhase * Math.PI) * 18 * scale : 0);
      const sway = Math.sin(elapsed * 1.65) * 0.055 + smoothPtrX * 0.08;
      const waveAngle =
        -0.65 +
        Math.sin(elapsed * (5.2 + exciteLevel * 7.5)) * (0.38 + exciteLevel * 0.25);

      // Orbiting 2027 ambient stars behind character
      for (let i = 0; i < 8; i++) {
        const angle = elapsed * 0.75 + (i * Math.PI * 2) / 8;
        const ox = w * 0.5 + Math.cos(angle) * 56 * scale;
        const oy = h * 0.48 + Math.sin(angle * 1.3) * 32 * scale;
        const alpha = 0.38 + 0.38 * Math.sin(elapsed * 2.8 + i);
        drawStarShape(
          ctx,
          ox,
          oy,
          (i % 2 === 0 ? 4.2 : 3) * scale,
          (i % 2 === 0 ? 1.8 : 1.3) * scale,
          elapsed + i,
          i % 3 === 0
            ? `rgba(0, 255, 65, ${alpha})`
            : `rgba(251, 191, 36, ${alpha})`
        );
      }

      // Grounded celebratory 3D pedestal
      ctx.save();
      ctx.translate(w * 0.5, baseY);
      const pedGrad = ctx.createLinearGradient(-44 * scale, 0, 44 * scale, 0);
      pedGrad.addColorStop(0, '#0f2447');
      pedGrad.addColorStop(0.5, '#1e3a6d');
      pedGrad.addColorStop(1, '#09152d');
      ctx.fillStyle = pedGrad;
      ctx.beginPath();
      ctx.ellipse(0, 8 * scale, 42 * scale, 11 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.8)';
      ctx.lineWidth = 1.6 * scale;
      ctx.beginPath();
      ctx.ellipse(0, 4 * scale, 42 * scale, 10 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(0, 255, 65, 0.55)';
      ctx.lineWidth = 1 * scale;
      ctx.beginPath();
      ctx.ellipse(0, 4 * scale, 47 * scale, 12.5 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Shadow cast on pedestal
      ctx.fillStyle = 'rgba(2, 6, 18, 0.55)';
      ctx.beginPath();
      ctx.ellipse(
        cx,
        baseY + 4 * scale,
        Math.max(12, 24 * scale - bounce * 0.35),
        6.5 * scale,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Articulated Character ("Bonhomme 3D")
      ctx.save();
      ctx.translate(cx, baseY - bounce);
      ctx.rotate(sway);

      // Festive boots
      draw3DShadedSphere(ctx, -12 * scale, -4 * scale, 7.5 * scale, '#334155', '#0f172a', '#020617');
      draw3DShadedSphere(ctx, 12 * scale, -4 * scale, 7.5 * scale, '#334155', '#0f172a', '#020617');

      // Lower body sphere
      draw3DShadedSphere(ctx, 0, -24 * scale, 26 * scale, '#ffffff', '#e2e8f0', '#94a3b8');

      // Upper torso sphere
      draw3DShadedSphere(ctx, 0, -56 * scale, 20.5 * scale, '#ffffff', '#e6eff8', '#94a3b8');

      // Golden vest buttons
      for (let b = 0; b < 3; b++) {
        draw3DShadedSphere(
          ctx,
          0,
          (-46 + b * 11.5) * scale,
          2.9 * scale,
          '#fef08a',
          '#f59e0b',
          '#92400e'
        );
      }

      // Left arm holding golden 2027 star wand
      ctx.save();
      ctx.translate(-19 * scale, -57 * scale);
      ctx.rotate(0.45 + Math.sin(elapsed * 2.2) * 0.08);
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 4.5 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-16 * scale, -10 * scale);
      ctx.stroke();
      draw3DShadedSphere(ctx, -16 * scale, -10 * scale, 4.5 * scale, '#4ade80', '#16a34a', '#14532d');
      // Wand stem & rotating gold star
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(-16 * scale, -10 * scale);
      ctx.lineTo(-22 * scale, -28 * scale);
      ctx.stroke();
      drawStarShape(ctx, -22 * scale, -31 * scale, 8.5 * scale, 4 * scale, elapsed * 1.4, '#fbbf24');
      drawStarShape(ctx, -22 * scale, -31 * scale, 4.2 * scale, 2 * scale, -elapsed * 1.4, '#fef9c3');
      ctx.restore();

      // Right waving arm!
      ctx.save();
      ctx.translate(18 * scale, -58 * scale);
      ctx.rotate(waveAngle);
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 4.5 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(18 * scale, -14 * scale);
      ctx.stroke();
      draw3DShadedSphere(ctx, 19 * scale, -15 * scale, 4.8 * scale, '#4ade80', '#16a34a', '#14532d');
      ctx.restore();

      // Emerald + Gold knitted scarf
      const scarfGrad = ctx.createLinearGradient(-20 * scale, -72 * scale, 20 * scale, -66 * scale);
      scarfGrad.addColorStop(0, '#059669');
      scarfGrad.addColorStop(0.5, '#00ff41');
      scarfGrad.addColorStop(1, '#047857');
      ctx.fillStyle = scarfGrad;
      ctx.beginPath();
      drawRoundRectPath(ctx, -17 * scale, -74 * scale, 34 * scale, 8.5 * scale, 4 * scale);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.4 * scale;
      ctx.stroke();
      // Scarf tail
      ctx.save();
      ctx.translate(9 * scale, -68 * scale);
      ctx.rotate(-0.18 + Math.sin(elapsed * 2.6) * 0.08);
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      drawRoundRectPath(ctx, -3.5 * scale, 0, 7.5 * scale, 18 * scale, 3 * scale);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-3.5 * scale, 12 * scale, 7.5 * scale, 2.5 * scale);
      ctx.restore();

      // Head sphere
      ctx.save();
      ctx.translate(smoothPtrX * 2.5 * scale, -88 * scale + smoothPtrY * 1.5 * scale);
      draw3DShadedSphere(ctx, 0, 0, 17 * scale, '#ffffff', '#f1f5f9', '#94a3b8');

      // Rosy cheeks
      ctx.fillStyle = 'rgba(251, 113, 133, 0.35)';
      ctx.beginPath();
      ctx.ellipse(-9 * scale, 3 * scale, 3.6 * scale, 2.2 * scale, 0, 0, Math.PI * 2);
      ctx.ellipse(9 * scale, 3 * scale, 3.6 * scale, 2.2 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Periodic blink
      const blinkCycle = elapsed % 3.8;
      const eyeScaleY = blinkCycle > 3.62 && blinkCycle < 3.76 ? 0.15 : 1;
      for (const ex of [-5.5 * scale, 5.5 * scale]) {
        ctx.save();
        ctx.translate(ex, -3 * scale);
        ctx.scale(1, eyeScaleY);
        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.arc(0, 0, 2.5 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-0.8 * scale, -0.8 * scale, 0.9 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Golden-orange carrot nose
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(0, -1 * scale);
      ctx.lineTo(10.5 * scale, 1.5 * scale);
      ctx.lineTo(0, 3.4 * scale);
      ctx.closePath();
      ctx.fill();

      // Cheerful smile
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.6 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 4.5 * scale, 5.5 * scale, 0.25, Math.PI - 0.25);
      ctx.stroke();

      // Festive Top Hat with golden ribbon & star
      ctx.save();
      ctx.translate(0, -14 * scale);
      ctx.rotate(-0.08);
      // Brim
      ctx.fillStyle = '#0b1326';
      ctx.beginPath();
      ctx.ellipse(0, 0, 18 * scale, 4.2 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
      ctx.lineWidth = 1 * scale;
      ctx.stroke();
      // Crown
      const hatGrad = ctx.createLinearGradient(-11 * scale, -20 * scale, 11 * scale, 0);
      hatGrad.addColorStop(0, '#1e293b');
      hatGrad.addColorStop(0.55, '#090f1d');
      hatGrad.addColorStop(1, '#020617');
      ctx.fillStyle = hatGrad;
      ctx.beginPath();
      drawRoundRectPath(ctx, -11 * scale, -21 * scale, 22 * scale, 21 * scale, 3 * scale);
      ctx.fill();
      // Gold hat band
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-11 * scale, -5 * scale, 22 * scale, 3.6 * scale);
      // Emerald star topper
      drawStarShape(ctx, 0, -24 * scale, 5 * scale, 2.3 * scale, elapsed * 0.6, '#00ff41');
      ctx.restore();

      ctx.restore(); // head
      ctx.restore(); // character

      // Burst confetti update & render
      for (let i = confetti2d.length - 1; i >= 0; i--) {
        const p = confetti2d[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          confetti2d.splice(i, 1);
          continue;
        }
        p.vy += 170 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;
        const alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        drawStarShape(ctx, p.x, p.y, p.size, p.size * 0.45, p.rot, p.color);
        ctx.restore();
      }
    };

    // Start instant 2D animated loop
    let animTime = 0;
    let lastTs = performance.now();

    const loop2D = () => {
      if (disposed || mode !== '2d') return;
      const now = performance.now();
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (!prefersReducedMotion) {
        animTime += dt;
      }
      exciteLevel = Math.max(0, exciteLevel - dt * 0.65);
      if (jumpPhase > 0) {
        jumpPhase += dt * 1.9;
        if (jumpPhase >= 1) jumpPhase = 0;
      }
      const damp = 1 - Math.exp(-6 * dt);
      smoothPtrX += (ptrX - smoothPtrX) * damp;
      smoothPtrY += (ptrY - smoothPtrY) * damp;

      draw2DCharacter(animTime, dt);
      if (!prefersReducedMotion || confetti2d.length > 0 || jumpPhase > 0) {
        rafId = window.requestAnimationFrame(loop2D);
      }
    };

    draw2DCharacter(0, 0);
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop2D);
    }

    const resizeObserver2d =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (mode === '2d') sync2DSize();
          })
        : null;
    resizeObserver2d?.observe(container);

    // Progressive upgrade to Three.js PBR 3D renderer when WebGL is available
    const glStatus = useWebGL ? probeWebGL() : { supported: false, isSoftware: true };
    let startedWebGL = false;

    const initWebGL = () => {
      if (startedWebGL || disposed || !glStatus.supported) return;
      startedWebGL = true;

      void Promise.all([
        import('three'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
      ])
        .then(([THREE, { RoomEnvironment }]) => {
          if (disposed || !mountRef.current) return;

          const isSoftwareGl = glStatus.isSoftware;
          let renderer: import('three').WebGLRenderer;
          try {
            renderer = new THREE.WebGLRenderer({
              alpha: true,
              antialias: !isSoftwareGl,
              powerPreference: 'high-performance',
            });
          } catch {
            return;
          }

          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.15;
          renderer.setPixelRatio(
            isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
          );
          renderer.shadowMap.enabled = !isSoftwareGl;
          renderer.shadowMap.type = THREE.PCFSoftShadowMap;
          renderer.setClearColor(0x000000, 0);
          renderer.domElement.style.width = '100%';
          renderer.domElement.style.height = '100%';
          renderer.domElement.style.display = 'block';
          renderer.domElement.style.cursor = 'pointer';

          const scene = new THREE.Scene();
          const pmremGenerator = new THREE.PMREMGenerator(renderer);
          const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
          scene.environment = envRT.texture;
          pmremGenerator.dispose();

          const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
          camera.position.set(0, 1.35, 4.95);
          camera.lookAt(0, 0.92, 0);

          // Warm/Cool 3-Point Studio Lighting Rig
          const hemiLight = new THREE.HemisphereLight(0x99f6e4, 0x091326, 0.85);
          scene.add(hemiLight);

          const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.2);
          keyLight.position.set(2.8, 4.2, 3.6);
          if (!isSoftwareGl) {
            keyLight.castShadow = true;
            keyLight.shadow.mapSize.set(512, 512);
            keyLight.shadow.bias = -0.0005;
            keyLight.shadow.normalBias = 0.02;
          }
          scene.add(keyLight);

          const rimLight = new THREE.DirectionalLight(0x00ff41, 1.45);
          rimLight.position.set(-2.6, 2.4, -2.2);
          scene.add(rimLight);

          const goldFill = new THREE.PointLight(0xfbbf24, 1.4, 8, 2);
          goldFill.position.set(-1.4, 1.2, 2.0);
          scene.add(goldFill);

          // Procedural Star Shape helper for ExtrudeGeometry
          const createStarGeo = (outerR: number, innerR: number, depth: number) => {
            const shape = new THREE.Shape();
            for (let i = 0; i < 10; i++) {
              const a = (i * Math.PI) / 5 - Math.PI / 2;
              const rad = i % 2 === 0 ? outerR : innerR;
              const px = Math.cos(a) * rad;
              const py = Math.sin(a) * rad;
              if (i === 0) shape.moveTo(px, py);
              else shape.lineTo(px, py);
            }
            shape.closePath();
            const geo = new THREE.ExtrudeGeometry(shape, {
              depth,
              bevelEnabled: true,
              bevelThickness: depth * 0.25,
              bevelSize: depth * 0.2,
              bevelSegments: 2,
            });
            geo.center();
            return geo;
          };

          // Materials with distinct PBR roughness & metalness tiers
          const snowMat = new THREE.MeshStandardMaterial({
            color: 0xf8fafc,
            roughness: 0.42,
            metalness: 0.04,
          });
          const goldMat = new THREE.MeshStandardMaterial({
            color: 0xfbbf24,
            roughness: 0.18,
            metalness: 0.88,
            emissive: 0x78350f,
            emissiveIntensity: 0.25,
          });
          const emeraldMat = new THREE.MeshStandardMaterial({
            color: 0x059669,
            roughness: 0.68,
            metalness: 0.08,
          });
          const neonMat = new THREE.MeshStandardMaterial({
            color: 0x00ff41,
            roughness: 0.22,
            metalness: 0.35,
            emissive: 0x00ff41,
            emissiveIntensity: 0.72,
          });
          const hatMat = new THREE.MeshStandardMaterial({
            color: 0x0f172a,
            roughness: 0.48,
            metalness: 0.15,
          });
          const eyeMat = new THREE.MeshStandardMaterial({
            color: 0x050811,
            roughness: 0.08,
            metalness: 0.12,
          });
          const noseMat = new THREE.MeshStandardMaterial({
            color: 0xf97316,
            roughness: 0.35,
            metalness: 0.05,
          });
          const cheekMat = new THREE.MeshStandardMaterial({
            color: 0xfb7185,
            roughness: 0.72,
            metalness: 0.0,
          });
          const stickMat = new THREE.MeshStandardMaterial({
            color: 0xb45309,
            roughness: 0.78,
            metalness: 0.05,
          });
          const pedMat = new THREE.MeshStandardMaterial({
            color: 0x0a1c3d,
            roughness: 0.32,
            metalness: 0.55,
          });

          const disposables: Array<{ dispose: () => void }> = [
            snowMat,
            goldMat,
            emeraldMat,
            neonMat,
            hatMat,
            eyeMat,
            noseMat,
            cheekMat,
            stickMat,
            pedMat,
          ];
          const trackGeo = <T extends import('three').BufferGeometry>(g: T): T => {
            disposables.push(g);
            return g;
          };

          // Grounded Celebratory Pedestal (y = 0 at top surface)
          const stageGroup = new THREE.Group();
          scene.add(stageGroup);

          const pedTop = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.95, 1.06, 0.14, 36)),
            pedMat
          );
          pedTop.position.y = -0.07;
          pedTop.receiveShadow = true;
          stageGroup.add(pedTop);

          const pedGoldRing = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.96, 0.025, 12, 48)),
            goldMat
          );
          pedGoldRing.rotation.x = Math.PI / 2;
          pedGoldRing.position.y = 0.0;
          stageGroup.add(pedGoldRing);

          const pedNeonRing = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(1.06, 0.014, 10, 48)),
            neonMat
          );
          pedNeonRing.rotation.x = Math.PI / 2;
          pedNeonRing.position.y = -0.11;
          stageGroup.add(pedNeonRing);

          // Composite 12-Part 3D Bonhomme Character (pivot at bottom-center y = 0)
          const character = new THREE.Group();
          character.position.y = 0;
          stageGroup.add(character);

          // 1. Festive Boots (grounded flush on pedestal y = 0)
          const bootGeo = trackGeo(new THREE.CapsuleGeometry(0.11, 0.1, 8, 12));
          const leftBoot = new THREE.Mesh(bootGeo, hatMat);
          leftBoot.position.set(-0.22, 0.11, 0.08);
          leftBoot.rotation.x = Math.PI / 2;
          leftBoot.castShadow = true;
          const rightBoot = new THREE.Mesh(bootGeo, hatMat);
          rightBoot.position.set(0.22, 0.11, 0.08);
          rightBoot.rotation.x = Math.PI / 2;
          rightBoot.castShadow = true;
          character.add(leftBoot, rightBoot);

          // 2. Lower Body Sphere
          const lowerTorso = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.52, 28, 22)),
            snowMat
          );
          lowerTorso.position.y = 0.56;
          lowerTorso.scale.set(1.04, 0.94, 0.98);
          lowerTorso.castShadow = true;
          lowerTorso.receiveShadow = true;
          character.add(lowerTorso);

          // 3. Upper Torso Sphere + 3 Gold Vest Buttons
          const upperTorso = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.39, 26, 20)),
            snowMat
          );
          upperTorso.position.y = 1.15;
          upperTorso.castShadow = true;
          character.add(upperTorso);

          const btnGeo = trackGeo(new THREE.SphereGeometry(0.052, 14, 12));
          for (let b = 0; b < 3; b++) {
            const btn = new THREE.Mesh(btnGeo, goldMat);
            const theta = (b - 1) * 0.25;
            btn.position.set(
              0,
              1.12 - b * 0.17,
              0.38 * Math.cos(theta) + (b === 2 ? 0.08 : 0)
            );
            character.add(btn);
          }

          // 4. Emerald & Gold Knitted Scarf
          const scarfRing = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.29, 0.075, 14, 32)),
            emeraldMat
          );
          scarfRing.rotation.x = Math.PI / 2;
          scarfRing.position.y = 1.44;
          character.add(scarfRing);

          const scarfClasp = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.072, 0.022, 10, 20)),
            goldMat
          );
          scarfClasp.position.set(0.16, 1.42, 0.27);
          scarfClasp.rotation.y = 0.4;
          character.add(scarfClasp);

          const scarfTail = new THREE.Mesh(
            trackGeo(new THREE.CapsuleGeometry(0.058, 0.28, 6, 10)),
            emeraldMat
          );
          scarfTail.position.set(0.19, 1.24, 0.29);
          scarfTail.rotation.z = 0.18;
          scarfTail.rotation.x = -0.2;
          character.add(scarfTail);

          // 5. Head Pivot (for natural tilt & pointer look)
          const headGroup = new THREE.Group();
          headGroup.position.set(0, 1.72, 0);
          character.add(headGroup);

          const headSphere = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.32, 26, 22)),
            snowMat
          );
          headSphere.castShadow = true;
          headGroup.add(headSphere);

          // Glossy eyes with white catchlights (animated blink)
          const eyeGroupL = new THREE.Group();
          eyeGroupL.position.set(-0.11, 0.06, 0.28);
          const eyeGroupR = new THREE.Group();
          eyeGroupR.position.set(0.11, 0.06, 0.28);
          const eyeBallGeo = trackGeo(new THREE.SphereGeometry(0.045, 14, 12));
          const catchGeo = trackGeo(new THREE.SphereGeometry(0.014, 8, 8));
          const whiteCatchMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
          disposables.push(whiteCatchMat);

          for (const eg of [eyeGroupL, eyeGroupR]) {
            const eyeball = new THREE.Mesh(eyeBallGeo, eyeMat);
            const catchlight = new THREE.Mesh(catchGeo, whiteCatchMat);
            catchlight.position.set(-0.014, 0.016, 0.038);
            eg.add(eyeball, catchlight);
            headGroup.add(eg);
          }

          // Carrot / Gold Nose
          const nose = new THREE.Mesh(
            trackGeo(new THREE.ConeGeometry(0.046, 0.22, 16)),
            noseMat
          );
          nose.rotation.x = Math.PI / 2 + 0.08;
          nose.position.set(0, -0.01, 0.37);
          headGroup.add(nose);

          // Rosy cheeks
          const cheekGeo = trackGeo(new THREE.SphereGeometry(0.045, 12, 10));
          for (const sx of [-1, 1]) {
            const cheek = new THREE.Mesh(cheekGeo, cheekMat);
            cheek.scale.set(1.2, 0.75, 0.4);
            cheek.position.set(sx * 0.17, -0.05, 0.25);
            headGroup.add(cheek);
          }

          // Smile beads arc
          const beadGeo = trackGeo(new THREE.SphereGeometry(0.021, 10, 8));
          for (let s = -2; s <= 2; s++) {
            const bead = new THREE.Mesh(beadGeo, eyeMat);
            const sx = s * 0.048;
            const sy = -0.13 + (s * s) * 0.012;
            bead.position.set(sx, sy, 0.28 - (s * s) * 0.008);
            headGroup.add(bead);
          }

          // Festive Top Hat + Gold Ribbon Band + Emerald Star Crest
          const hatGroup = new THREE.Group();
          hatGroup.position.set(0, 0.26, 0);
          hatGroup.rotation.z = -0.1;
          hatGroup.rotation.x = -0.06;
          headGroup.add(hatGroup);

          const hatBrim = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.36, 0.37, 0.035, 28)),
            hatMat
          );
          hatGroup.add(hatBrim);

          const hatCrown = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.24, 0.21, 0.32, 24)),
            hatMat
          );
          hatCrown.position.y = 0.17;
          hatGroup.add(hatCrown);

          const hatBand = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.222, 0.216, 0.065, 24)),
            goldMat
          );
          hatBand.position.y = 0.065;
          hatGroup.add(hatBand);

          const hatStar = new THREE.Mesh(
            trackGeo(createStarGeo(0.095, 0.044, 0.03)),
            neonMat
          );
          hatStar.position.set(0, 0.37, 0.03);
          hatGroup.add(hatStar);

          // 6. Left Arm holding Glowing 2027 Celebration Star Wand
          const leftArmPivot = new THREE.Group();
          leftArmPivot.position.set(-0.34, 1.24, 0);
          character.add(leftArmPivot);

          const leftArmMesh = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.038, 0.044, 0.44, 10)),
            stickMat
          );
          leftArmMesh.rotation.z = Math.PI / 2 - 0.55;
          leftArmMesh.position.set(-0.18, 0.06, 0.06);
          leftArmPivot.add(leftArmMesh);

          const leftMitten = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.082, 14, 12)),
            emeraldMat
          );
          leftMitten.position.set(-0.35, 0.15, 0.11);
          leftArmPivot.add(leftMitten);

          const wandStem = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.52, 8)),
            goldMat
          );
          wandStem.position.set(-0.4, 0.38, 0.14);
          wandStem.rotation.z = 0.18;
          leftArmPivot.add(wandStem);

          const wandStar = new THREE.Mesh(
            trackGeo(createStarGeo(0.18, 0.082, 0.048)),
            goldMat
          );
          wandStar.position.set(-0.45, 0.65, 0.14);
          leftArmPivot.add(wandStar);

          const wandAura = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(0.21, 0.012, 8, 28)),
            neonMat
          );
          wandAura.position.copy(wandStar.position);
          leftArmPivot.add(wandAura);

          // 7. Articulated Right Waving Arm!
          const rightArmPivot = new THREE.Group();
          rightArmPivot.position.set(0.34, 1.24, 0);
          character.add(rightArmPivot);

          const rightArmMesh = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.038, 0.044, 0.46, 10)),
            stickMat
          );
          rightArmMesh.rotation.z = -(Math.PI / 2 - 0.62);
          rightArmMesh.position.set(0.18, 0.08, 0.08);
          rightArmPivot.add(rightArmMesh);

          const rightMitten = new THREE.Mesh(
            trackGeo(new THREE.SphereGeometry(0.086, 14, 12)),
            emeraldMat
          );
          rightMitten.position.set(0.36, 0.19, 0.14);
          rightArmPivot.add(rightMitten);

          // 8. InstancedMesh 3D Celebration Stars & Firework Confetti (48 instances)
          const PARTICLE_COUNT = 48;
          const particleGeo = trackGeo(new THREE.OctahedronGeometry(0.045, 0));
          const particleMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.2,
            metalness: 0.75,
            emissive: 0x332200,
            emissiveIntensity: 0.35,
          });
          disposables.push(particleMat);

          const instParticles = new THREE.InstancedMesh(
            particleGeo,
            particleMat,
            PARTICLE_COUNT
          );
          instParticles.frustumCulled = false;

          const pSeeds = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
            angle: (i / PARTICLE_COUNT) * Math.PI * 2,
            radius: 0.9 + ((i * 11) % 17) * 0.055,
            height: 0.25 + ((i * 7) % 19) * 0.1,
            speed: 0.55 + (i % 5) * 0.16,
            scale: 0.65 + (i % 4) * 0.22,
            burstVelX: Math.cos((i / PARTICLE_COUNT) * Math.PI * 2) * (1.2 + (i % 3) * 0.4),
            burstVelY: 1.0 + (i % 5) * 0.45,
            burstVelZ: Math.sin((i / PARTICLE_COUNT) * Math.PI * 2) * (1.2 + (i % 3) * 0.4),
          }));

          const pColors = [
            new THREE.Color(0xfbbf24),
            new THREE.Color(0x00ff41),
            new THREE.Color(0xfde68a),
            new THREE.Color(0x2dd4bf),
          ];
          for (let i = 0; i < PARTICLE_COUNT; i++) {
            instParticles.setColorAt(i, pColors[i % pColors.length]);
          }
          if (instParticles.instanceColor) instParticles.instanceColor.needsUpdate = true;
          stageGroup.add(instParticles);

          // Pre-allocated math helpers (zero per-frame GC)
          const _dummy = new THREE.Object3D();
          let webglJump = 0;
          let webglBurst = 0;
          let webglExcite = 0;

          webglTriggerHooks.push(() => {
            webglJump = 0.001;
            webglBurst = 0.001;
            webglExcite = 1;
          });

          const updateWebGLSize = () => {
            const rect = container.getBoundingClientRect();
            const rw = Math.max(Math.floor(rect.width), compact ? 104 : 148);
            const rh = Math.max(Math.floor(rect.height), compact ? 104 : 148);
            camera.aspect = rw / rh;
            camera.updateProjectionMatrix();
            renderer.setSize(rw, rh, false);
          };

          // Switch seamlessly from 2D to WebGL canvas
          mode = 'webgl';
          window.cancelAnimationFrame(rafId);
          resizeObserver2d?.disconnect();
          container.innerHTML = '';
          container.appendChild(renderer.domElement);
          updateWebGLSize();

          if (!isSoftwareGl) {
            renderer.compile(scene, camera);
          }

          let inView = true;
          const intersectionObs =
            typeof IntersectionObserver !== 'undefined'
              ? new IntersectionObserver(
                  (entries) => {
                    inView = entries[0]?.isIntersecting ?? true;
                  },
                  { threshold: 0.02 }
                )
              : null;
          intersectionObs?.observe(container);

          const resizeObs =
            typeof ResizeObserver !== 'undefined'
              ? new ResizeObserver(() => updateWebGLSize())
              : null;
          resizeObs?.observe(container);

          const afterDraw = (cb: () => void) => {
            try {
              const gl = renderer.getContext() as WebGL2RenderingContext;
              if (gl && typeof gl.fenceSync === 'function') {
                const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
                gl.flush();
                const poll = () => {
                  if (disposed) return;
                  try {
                    const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
                    if (state === gl.UNSIGNALED) {
                      timeoutId = window.setTimeout(poll, 5);
                    } else {
                      if (sync) gl.deleteSync(sync);
                      timeoutId = window.setTimeout(cb, 80);
                    }
                  } catch {
                    timeoutId = window.setTimeout(cb, 80);
                  }
                };
                timeoutId = window.setTimeout(poll, 5);
                return;
              }
            } catch {
              // Fallback timer
            }
            timeoutId = window.setTimeout(cb, 80);
          };

          let glTime = 0;
          let glLastTs = performance.now();
          let glSmoothX = 0;
          let glSmoothY = 0;

          const renderFrame = (dt: number) => {
            if (!prefersReducedMotion) {
              glTime += dt;
            }
            webglExcite = Math.max(0, webglExcite - dt * 0.55);
            if (webglJump > 0) {
              webglJump += dt * 1.85;
              if (webglJump >= 1) webglJump = 0;
            }
            if (webglBurst > 0) {
              webglBurst += dt * 1.1;
              if (webglBurst >= 1) webglBurst = 0;
            }

            glSmoothX = THREE.MathUtils.damp(glSmoothX, ptrX, 6, dt);
            glSmoothY = THREE.MathUtils.damp(glSmoothY, ptrY, 6, dt);

            const jumpOffset =
              webglJump > 0 ? Math.sin(webglJump * Math.PI) * 0.34 : 0;
            character.position.y = Math.max(0, Math.sin(glTime * 2.8) * 0.035 + jumpOffset);
            character.rotation.y =
              Math.sin(glTime * 1.15) * 0.14 + glSmoothX * 0.38;
            character.rotation.z = Math.sin(glTime * 1.8) * 0.04;

            headGroup.rotation.y = glSmoothX * 0.28;
            headGroup.rotation.x = glSmoothY * 0.14;

            // Periodic joyful eye blink
            const blink = glTime % 3.8;
            const eyeSY = blink > 3.62 && blink < 3.76 ? 0.12 : 1;
            eyeGroupL.scale.y = eyeSY;
            eyeGroupR.scale.y = eyeSY;

            // Enthusiastic right arm waving
            rightArmPivot.rotation.z =
              0.38 +
              Math.sin(glTime * (5.4 + webglExcite * 7.0)) * (0.45 + webglExcite * 0.26);
            rightArmPivot.rotation.x = Math.cos(glTime * 2.7) * 0.12;

            // Wand gently swaying & rotating star
            leftArmPivot.rotation.z = Math.sin(glTime * 2.1) * 0.08;
            wandStar.rotation.y = glTime * 1.9;
            wandAura.rotation.z = -glTime * 1.3;
            hatStar.rotation.y = glTime * 1.4;

            // Update 48 3D instanced confetti/firework stars
            for (let i = 0; i < PARTICLE_COUNT; i++) {
              const s = pSeeds[i];
              const orbA = s.angle + glTime * s.speed;
              const burstEnv = webglBurst > 0 ? Math.sin(webglBurst * Math.PI) : 0;
              const px =
                Math.cos(orbA) * s.radius + s.burstVelX * burstEnv * 0.85;
              const py =
                s.height +
                Math.sin(glTime * 1.8 + i) * 0.14 +
                s.burstVelY * burstEnv * 0.65;
              const pz =
                Math.sin(orbA) * s.radius * 0.65 + s.burstVelZ * burstEnv * 0.85;

              _dummy.position.set(px, py, pz);
              _dummy.rotation.set(glTime + i, glTime * 1.3 + i, 0);
              _dummy.scale.setScalar(s.scale * (1 + burstEnv * 0.55));
              _dummy.updateMatrix();
              instParticles.setMatrixAt(i, _dummy.matrix);
            }
            instParticles.instanceMatrix.needsUpdate = true;

            renderer.render(scene, camera);
          };

          const tick = () => {
            if (disposed) return;
            const now = performance.now();
            const dt = Math.min((now - glLastTs) / 1000, 0.05);
            glLastTs = now;

            if (inView && !document.hidden) {
              renderFrame(dt);
            }

            if (!prefersReducedMotion) {
              if (isSoftwareGl) {
                afterDraw(tick);
              } else {
                rafId = window.requestAnimationFrame(tick);
              }
            }
          };

          renderFrame(0.016);
          if (!prefersReducedMotion) {
            if (isSoftwareGl) {
              afterDraw(tick);
            } else {
              rafId = window.requestAnimationFrame(tick);
            }
          }

          webglCleanup = () => {
            window.cancelAnimationFrame(rafId);
            window.clearTimeout(timeoutId);
            intersectionObs?.disconnect();
            resizeObs?.disconnect();
            envRT.dispose();
            for (const d of disposables) {
              d.dispose();
            }
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
              container.removeChild(renderer.domElement);
            }
          };
        })
        .catch(() => {
          // Keep smooth 2D 3D-shaded fallback if dynamic chunk fails
        });
    };

    if (glStatus.supported) {
      if (typeof IntersectionObserver !== 'undefined') {
        const deferObs = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              deferObs.disconnect();
              initWebGL();
            }
          },
          { threshold: 0.05 }
        );
        deferObs.observe(container);
      } else {
        initWebGL();
      }
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      resizeObserver2d?.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      webglCleanup?.();
      if (canvas2d.parentNode === container) {
        container.removeChild(canvas2d);
      }
    };
  }, [compact, useWebGL]);

  return (
    <div
      ref={mountRef}
      className={`alc-ny2027-canvas-mount${compact ? ' is-compact' : ''}`}
      aria-hidden="true"
    />
  );
}
