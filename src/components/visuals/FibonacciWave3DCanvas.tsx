import { useEffect, useRef } from 'react';

interface FibonacciWave3DCanvasProps {
  subtle?: boolean;
}

const PHI = (1 + Math.sqrt(5)) / 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function createGlowSpriteTexture(
  THREE: typeof import('three'),
  square = false
): import('three').CanvasTexture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (g) {
    const cx = size * 0.5;
    if (square) {
      const grad = g.createRadialGradient(cx, cx, 1, cx, cx, cx);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.28, 'rgba(190, 242, 100, 0.85)');
      grad.addColorStop(0.65, 'rgba(0, 255, 65, 0.16)');
      grad.addColorStop(1, 'rgba(0, 255, 65, 0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      g.fillStyle = '#ecfccb';
      g.fillRect(cx - 5, cx - 5, 10, 10);
    } else {
      const grad = g.createRadialGradient(cx, cx, 0.5, cx, cx, cx);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.2, 'rgba(217, 249, 157, 0.92)');
      grad.addColorStop(0.45, 'rgba(0, 255, 65, 0.42)');
      grad.addColorStop(0.75, 'rgba(45, 212, 191, 0.12)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export function FibonacciWave3DCanvas({ subtle = false }: FibonacciWave3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let timeoutId = 0;
    let cleanupFn: (() => void) | null = null;

    const hostSection =
      container.closest('section, footer') || container.parentElement || container;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    void import('three').then((THREE) => {
      if (disposed || !mountRef.current) return;

      const isSoftwareGl = detectSoftwareWebGL();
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
      renderer.toneMappingExposure = subtle ? 0.95 : 1.15;
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.pointerEvents = 'none';

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
      camera.position.set(0, 0.25, 13.5);
      camera.lookAt(0, 0, 0);

      const waveGroup = new THREE.Group();
      scene.add(waveGroup);

      // Color ramp matching the cosmic navy + teal + emerald + lime Fibonacci reference
      const colTeal = new THREE.Color('#2dd4bf');
      const colEmerald = new THREE.Color('#00ff41');
      const colLime = new THREE.Color('#a3e635');
      const tmpColor = new THREE.Color();

      // 1. 21 Flowing Golden-Ratio Wave Ribbons
      const RIBBON_COUNT = subtle ? 13 : 21;
      const SEGMENTS = 96;
      const VERTEX_COUNT = SEGMENTS + 1;

      interface RibbonRecord {
        geometry: import('three').BufferGeometry;
        material: import('three').LineBasicMaterial;
        positions: Float32Array;
        phase: number;
        depthOffset: number;
        yOffset: number;
        ampScale: number;
      }

      const ribbons: RibbonRecord[] = [];

      for (let r = 0; r < RIBBON_COUNT; r++) {
        const tNorm = r / Math.max(1, RIBBON_COUNT - 1);
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(VERTEX_COUNT * 3);
        const colors = new Float32Array(VERTEX_COUNT * 3);

        for (let i = 0; i < VERTEX_COUNT; i++) {
          const u = (i / SEGMENTS) * 2 - 1; // -1 .. 1
          const mixPos = (u + 1) * 0.5;
          if (mixPos < 0.45) {
            tmpColor.copy(colTeal).lerp(colEmerald, mixPos / 0.45);
          } else {
            tmpColor.copy(colEmerald).lerp(colLime, (mixPos - 0.45) / 0.55);
          }
          // Subtle brightness boost toward the golden crest
          const ridgeBoost = 0.72 + 0.28 * Math.sin(tNorm * Math.PI);
          colors[i * 3] = tmpColor.r * ridgeBoost;
          colors[i * 3 + 1] = tmpColor.g * ridgeBoost;
          colors[i * 3 + 2] = tmpColor.b * ridgeBoost;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const baseOpacity = subtle
          ? 0.14 + Math.sin(tNorm * Math.PI) * 0.18
          : 0.22 + Math.sin(tNorm * Math.PI) * 0.34;

        const material = new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: baseOpacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const line = new THREE.Line(geometry, material);
        waveGroup.add(line);

        ribbons.push({
          geometry,
          material,
          positions,
          phase: r * (GOLDEN_ANGLE * 0.38),
          depthOffset: (tNorm - 0.5) * 4.4,
          yOffset: (tNorm - 0.5) * 1.15,
          ampScale: 0.72 + Math.sin(tNorm * Math.PI * PHI) * 0.36,
        });
      }

      // 2. 89 Fibonacci Phyllotaxis Nodes + Dynamic 3D Plexus Constellation Mesh
      const NODE_COUNT = subtle ? 55 : 89;
      const nodePositions = new Float32Array(NODE_COUNT * 3);
      const nodeColors = new Float32Array(NODE_COUNT * 3);
      const nodeSeeds = new Float32Array(NODE_COUNT * 4); // u, offsetY, offsetZ, speed

      for (let i = 0; i < NODE_COUNT; i++) {
        const frac = (i + 0.5) / NODE_COUNT;
        const u = frac * 2 - 1;
        const angle = i * GOLDEN_ANGLE;
        const radial = Math.sqrt(frac) * 1.65;

        nodeSeeds[i * 4] = u;
        nodeSeeds[i * 4 + 1] = Math.sin(angle) * radial;
        nodeSeeds[i * 4 + 2] = Math.cos(angle) * radial * 1.4;
        nodeSeeds[i * 4 + 3] = 0.6 + ((i * 7) % 13) * 0.05;

        const mixPos = (u + 1) * 0.5;
        if (mixPos < 0.4) {
          tmpColor.copy(colTeal).lerp(colEmerald, mixPos / 0.4);
        } else {
          tmpColor.copy(colEmerald).lerp(colLime, (mixPos - 0.4) / 0.6);
        }
        nodeColors[i * 3] = tmpColor.r;
        nodeColors[i * 3 + 1] = tmpColor.g;
        nodeColors[i * 3 + 2] = tmpColor.b;
      }

      const nodesGeo = new THREE.BufferGeometry();
      nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
      nodesGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

      const glowTex = createGlowSpriteTexture(THREE, false);
      const nodesMat = new THREE.PointsMaterial({
        size: subtle ? 0.34 : 0.44,
        map: glowTex,
        vertexColors: true,
        transparent: true,
        opacity: subtle ? 0.62 : 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });

      const nodePoints = new THREE.Points(nodesGeo, nodesMat);
      waveGroup.add(nodePoints);

      // Secondary crisp square data sparks (34 Fibonacci count)
      const SPARK_COUNT = 34;
      const sparkPositions = new Float32Array(SPARK_COUNT * 3);
      const sparkColors = new Float32Array(SPARK_COUNT * 3);
      const sparkSeeds = new Float32Array(SPARK_COUNT * 3);
      for (let i = 0; i < SPARK_COUNT; i++) {
        const u = ((i + 0.5) / SPARK_COUNT) * 2 - 1;
        const ang = i * GOLDEN_ANGLE * 2;
        sparkSeeds[i * 3] = u;
        sparkSeeds[i * 3 + 1] = Math.sin(ang) * 2.4;
        sparkSeeds[i * 3 + 2] = Math.cos(ang) * 2.8;
        tmpColor.copy(i % 3 === 0 ? colTeal : colLime);
        sparkColors[i * 3] = tmpColor.r;
        sparkColors[i * 3 + 1] = tmpColor.g;
        sparkColors[i * 3 + 2] = tmpColor.b;
      }
      const sparkGeo = new THREE.BufferGeometry();
      sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
      sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));
      const sparkTex = createGlowSpriteTexture(THREE, true);
      const sparkMat = new THREE.PointsMaterial({
        size: subtle ? 0.16 : 0.22,
        map: sparkTex,
        vertexColors: true,
        transparent: true,
        opacity: subtle ? 0.45 : 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });
      const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
      waveGroup.add(sparkPoints);

      // Pre-allocated dynamic plexus wireframe connecting nearby Fibonacci nodes
      const MAX_EDGES = NODE_COUNT * 5;
      const edgePositions = new Float32Array(MAX_EDGES * 6);
      const edgeColors = new Float32Array(MAX_EDGES * 6);
      const edgeGeo = new THREE.BufferGeometry();
      const edgePosAttr = new THREE.BufferAttribute(edgePositions, 3);
      const edgeColAttr = new THREE.BufferAttribute(edgeColors, 3);
      edgeGeo.setAttribute('position', edgePosAttr);
      edgeGeo.setAttribute('color', edgeColAttr);
      edgeGeo.setDrawRange(0, 0);

      const edgeMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: subtle ? 0.22 : 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const plexusLines = new THREE.LineSegments(edgeGeo, edgeMat);
      waveGroup.add(plexusLines);

      // 3. Subtle Parametric Golden-Ratio Logarithmic Spiral Halo
      const SPIRAL_PTS = 144;
      const spiralArr = new Float32Array(SPIRAL_PTS * 3);
      const spiralCols = new Float32Array(SPIRAL_PTS * 3);
      for (let i = 0; i < SPIRAL_PTS; i++) {
        const s = i / (SPIRAL_PTS - 1);
        const theta = s * Math.PI * 3.2;
        const rad = 0.24 * Math.pow(PHI, (2 * theta) / Math.PI) * 0.42;
        spiralArr[i * 3] = Math.cos(theta) * rad + 4.8;
        spiralArr[i * 3 + 1] = Math.sin(theta) * rad * 0.72 + 1.15;
        spiralArr[i * 3 + 2] = -2.2 + s * 1.4;

        tmpColor.copy(colTeal).lerp(colLime, s);
        const fade = Math.sin(s * Math.PI);
        spiralCols[i * 3] = tmpColor.r * fade;
        spiralCols[i * 3 + 1] = tmpColor.g * fade;
        spiralCols[i * 3 + 2] = tmpColor.b * fade;
      }
      const spiralGeo = new THREE.BufferGeometry();
      spiralGeo.setAttribute('position', new THREE.BufferAttribute(spiralArr, 3));
      spiralGeo.setAttribute('color', new THREE.BufferAttribute(spiralCols, 3));
      const spiralMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: subtle ? 0.14 : 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spiralMesh = new THREE.Line(spiralGeo, spiralMat);
      waveGroup.add(spiralMesh);

      // Responsive viewport sizing & aspect-aware framing (portrait mobile vs wide desktop)
      let width = 1280;
      let height = 640;
      let baseCamY = 0.25;
      let baseCamZ = 13.5;

      const updateSize = () => {
        const rect = container.getBoundingClientRect();
        width = Math.max(Math.floor(rect.width), 300);
        height = Math.max(Math.floor(rect.height), 220);
        const aspect = width / height;

        renderer.setPixelRatio(
          isSoftwareGl
            ? 1
            : Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2)
        );
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);

        if (aspect < 1.15) {
          const portraitFactor = Math.min(1, (1.15 - aspect) / 0.7);
          baseCamZ = 13.5 + portraitFactor * 4.2;
          baseCamY = 0.15;
          waveGroup.scale.set(
            0.72 - portraitFactor * 0.14,
            1.02 + portraitFactor * 0.14,
            0.85
          );
        } else {
          baseCamZ = 13.5;
          baseCamY = 0.25;
          waveGroup.scale.setScalar(width < 1024 ? 0.92 : 1.0);
        }
        camera.position.z = baseCamZ;
        camera.position.y = baseCamY;
      };
      updateSize();

      // Pointer parallax state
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
        targetPtrY = -(((pe.clientY - rect.top) / rect.height) * 2 - 1);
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

      const evalWaveY = (u: number, time: number, phase: number, amp: number, ptrX: number, ptrY: number) => {
        const slope = u * 1.45;
        const h1 = Math.sin(u * Math.PI * 1.618 + time * 0.72 + phase) * 1.15;
        const h2 = Math.cos(u * Math.PI * 2.618 - time * 0.54 + phase * 1.3) * 0.58;
        const h3 = Math.sin(u * Math.PI * 4.236 + time * 1.08 + phase * 0.7) * 0.24;
        const ptrDist = u - ptrX * 0.85;
        const ptrLift = Math.exp(-ptrDist * ptrDist * 5.2) * ptrY * 0.85;
        return slope + (h1 + h2 + h3) * amp + ptrLift;
      };

      let time = 0;
      let lastTs = performance.now();

      const updateGeometry = (elapsed: number) => {
        // Update 21 Fibonacci wave ribbons in place
        const halfSpanX = 14.2;
        for (let r = 0; r < ribbons.length; r++) {
          const rec = ribbons[r];
          const pos = rec.positions;
          for (let i = 0; i < VERTEX_COUNT; i++) {
            const u = (i / SEGMENTS) * 2 - 1;
            const x = u * halfSpanX;
            const y =
              evalWaveY(u, elapsed, rec.phase, rec.ampScale, smoothPtrX, smoothPtrY) +
              rec.yOffset;
            const z =
              rec.depthOffset +
              Math.cos(u * Math.PI * PHI + elapsed * 0.6 + rec.phase) * 0.85;
            pos[i * 3] = x;
            pos[i * 3 + 1] = y;
            pos[i * 3 + 2] = z;
          }
          rec.geometry.attributes.position.needsUpdate = true;
        }

        // Update 89 Fibonacci constellation nodes
        for (let i = 0; i < NODE_COUNT; i++) {
          const u = nodeSeeds[i * 4];
          const oy = nodeSeeds[i * 4 + 1];
          const oz = nodeSeeds[i * 4 + 2];
          const spd = nodeSeeds[i * 4 + 3];
          const baseWaveY = evalWaveY(
            u,
            elapsed,
            i * 0.14,
            0.95,
            smoothPtrX,
            smoothPtrY
          );
          nodePositions[i * 3] = u * halfSpanX * 0.94 + Math.sin(elapsed * 0.35 + i) * 0.12;
          nodePositions[i * 3 + 1] = baseWaveY + oy * 0.68 + Math.cos(elapsed * spd + i) * 0.16;
          nodePositions[i * 3 + 2] = oz * 1.15 + Math.sin(elapsed * 0.45 + i * PHI) * 0.35;
        }
        nodesGeo.attributes.position.needsUpdate = true;

        // Update 34 square sparkle motes
        for (let i = 0; i < SPARK_COUNT; i++) {
          const u = sparkSeeds[i * 3];
          const oy = sparkSeeds[i * 3 + 1];
          const oz = sparkSeeds[i * 3 + 2];
          const wy = evalWaveY(u, elapsed * 0.9, i * 0.3, 0.9, smoothPtrX, smoothPtrY);
          sparkPositions[i * 3] = u * halfSpanX * 0.92;
          sparkPositions[i * 3 + 1] = wy + oy * 0.7 + Math.sin(elapsed * 0.8 + i) * 0.25;
          sparkPositions[i * 3 + 2] = oz;
        }
        sparkGeo.attributes.position.needsUpdate = true;

        // Update plexus connections (zero GC)
        let edgeIdx = 0;
        const maxDistSq = 2.75 * 2.75;
        for (let a = 0; a < NODE_COUNT && edgeIdx < MAX_EDGES; a++) {
          const ax = nodePositions[a * 3];
          const ay = nodePositions[a * 3 + 1];
          const az = nodePositions[a * 3 + 2];
          for (let b = a + 1; b < NODE_COUNT && edgeIdx < MAX_EDGES; b++) {
            const dx = ax - nodePositions[b * 3];
            const dy = ay - nodePositions[b * 3 + 1];
            const dz = az - nodePositions[b * 3 + 2];
            const d2 = dx * dx + dy * dy + dz * dz;
            if (d2 < maxDistSq) {
              const fade = 1 - Math.sqrt(d2) / 2.75;
              const base = edgeIdx * 6;
              edgePositions[base] = ax;
              edgePositions[base + 1] = ay;
              edgePositions[base + 2] = az;
              edgePositions[base + 3] = nodePositions[b * 3];
              edgePositions[base + 4] = nodePositions[b * 3 + 1];
              edgePositions[base + 5] = nodePositions[b * 3 + 2];

              edgeColors[base] = nodeColors[a * 3] * fade;
              edgeColors[base + 1] = nodeColors[a * 3 + 1] * fade;
              edgeColors[base + 2] = nodeColors[a * 3 + 2] * fade;
              edgeColors[base + 3] = nodeColors[b * 3] * fade;
              edgeColors[base + 4] = nodeColors[b * 3 + 1] * fade;
              edgeColors[base + 5] = nodeColors[b * 3 + 2] * fade;
              edgeIdx++;
            }
          }
        }
        edgePosAttr.needsUpdate = true;
        edgeColAttr.needsUpdate = true;
        edgeGeo.setDrawRange(0, edgeIdx * 2);

        // Gentle golden spiral rotation
        spiralMesh.rotation.z = Math.sin(elapsed * 0.22) * 0.08;
        spiralMesh.rotation.y = Math.cos(elapsed * 0.18) * 0.12;
      };

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (gl && typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              timeoutId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              timeoutId = window.setTimeout(cb, 80);
            }
          };
          timeoutId = window.setTimeout(poll, 5);
        } else {
          timeoutId = window.setTimeout(cb, 80);
        }
      };

      const tick = () => {
        if (disposed) return;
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

          camera.position.x = smoothPtrX * 0.65;
          camera.position.y = baseCamY + smoothPtrY * 0.35;
          camera.position.z = baseCamZ;
          camera.lookAt(0, 0, 0);

          waveGroup.rotation.y = smoothPtrX * 0.055;
          waveGroup.rotation.x = -smoothPtrY * 0.04;

          updateGeometry(time);
          renderer.render(scene, camera);
        }

        if (!prefersReducedMotion) {
          if (isSoftwareGl) {
            afterDraw(tick);
          } else {
            rafId = window.requestAnimationFrame(tick);
          }
        }
      };

      // Initial render (and start loop unless reduced motion)
      updateGeometry(0);
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          rafId = window.requestAnimationFrame(tick);
        }
      }

      cleanupFn = () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timeoutId);
        intersectionObserver?.disconnect();
        resizeObserver?.disconnect();
        hostSection.removeEventListener('pointermove', onPointerMove);
        hostSection.removeEventListener('pointerleave', onPointerLeave);
        hostSection.removeEventListener('pointercancel', onPointerLeave);

        for (const rec of ribbons) {
          rec.geometry.dispose();
          rec.material.dispose();
        }
        nodesGeo.dispose();
        nodesMat.dispose();
        sparkGeo.dispose();
        sparkMat.dispose();
        edgeGeo.dispose();
        edgeMat.dispose();
        spiralGeo.dispose();
        spiralMat.dispose();
        glowTex.dispose();
        sparkTex.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      cleanupFn?.();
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
