import { useEffect, useRef, useState } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Face {
  indices: number[];
  material: 'titanium' | 'obsidian' | 'crimson';
  smoothBias?: number;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function rotateXYZ(v: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Y
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = v.x * cy - v.z * sy;
  const z1 = v.x * sy + v.z * cy;
  // X
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = v.y * cx - z1 * sx;
  const z2 = v.y * sx + z1 * cx;
  // Z
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return {
    x: x1 * cz - y2 * sz,
    y: x1 * sz + y2 * cz,
    z: z2,
  };
}

/**
 * Generates a machined faceted titanium polyhedral sculpture (chamfered bipyramid
 * core + bevel collars) resembling high-end gaming hardware industrial design.
 */
function buildCoreGeometry(): { vertices: Vec3[]; faces: Face[] } {
  const vertices: Vec3[] = [];
  const faces: Face[] = [];
  const sides = 8;

  // Ring layout: [y, radius]
  const rings: [number, number][] = [
    [1.12, 0.0], // 0 top apex
    [0.84, 0.34], // upper crown bevel
    [0.42, 0.72], // upper shoulder
    [0.14, 0.84], // upper equator collar
    [-0.14, 0.84], // lower equator collar
    [-0.42, 0.72], // lower shoulder
    [-0.84, 0.34], // lower crown bevel
    [-1.12, 0.0], // bottom apex
  ];

  // Top apex
  vertices.push({ x: 0, y: rings[0][0], z: 0 });
  const ringStarts: number[] = [0];

  for (let r = 1; r <= 6; r++) {
    ringStarts.push(vertices.length);
    const [y, rad] = rings[r];
    const twist = r === 3 || r === 4 ? Math.PI / sides : 0;
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + twist;
      // Subtle radial notch gives machined industrial silhouette
      const notch = (r === 3 || r === 4) && i % 2 === 0 ? 1.07 : 1.0;
      vertices.push({
        x: Math.cos(a) * rad * notch,
        y,
        z: Math.sin(a) * rad * notch,
      });
    }
  }

  const bottomApex = vertices.length;
  vertices.push({ x: 0, y: rings[7][0], z: 0 });

  // Top cap triangles
  for (let i = 0; i < sides; i++) {
    const n = (i + 1) % sides;
    faces.push({
      indices: [0, ringStarts[1] + n, ringStarts[1] + i],
      material: i % 2 === 0 ? 'titanium' : 'obsidian',
    });
  }

  // Band quads split into crisp faceted triangles
  for (let r = 1; r <= 5; r++) {
    const aStart = ringStarts[r];
    const bStart = ringStarts[r + 1];
    const isCrimsonSeam = r === 3;
    const isDarkCollar = r === 2 || r === 4;

    for (let i = 0; i < sides; i++) {
      const n = (i + 1) % sides;
      const a0 = aStart + i;
      const a1 = aStart + n;
      const b0 = bStart + i;
      const b1 = bStart + n;
      const mat: Face['material'] = isCrimsonSeam
        ? i % 2 === 0
          ? 'crimson'
          : 'obsidian'
        : isDarkCollar
          ? 'obsidian'
          : 'titanium';

      faces.push({ indices: [a0, a1, b1], material: mat });
      faces.push({ indices: [a0, b1, b0], material: mat });
    }
  }

  // Bottom cap triangles
  for (let i = 0; i < sides; i++) {
    const n = (i + 1) % sides;
    faces.push({
      indices: [bottomApex, ringStarts[6] + i, ringStarts[6] + n],
      material: i % 2 === 0 ? 'obsidian' : 'titanium',
    });
  }

  return { vertices, faces };
}

/**
 * Generates a precision machined orbital bezel ring (torus-ribbon segments)
 * surrounding the metallic core.
 */
function buildRingGeometry(
  majorR: number,
  thickness: number,
  depth: number,
  segments = 48,
): { vertices: Vec3[]; faces: Face[] } {
  const vertices: Vec3[] = [];
  const faces: Face[] = [];

  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const rOut = majorR + thickness;
    const rIn = majorR - thickness;
    const h = depth * 0.5;

    vertices.push({ x: ca * rOut, y: h, z: sa * rOut }); // 0 top-out
    vertices.push({ x: ca * rIn, y: h, z: sa * rIn }); // 1 top-in
    vertices.push({ x: ca * rIn, y: -h, z: sa * rIn }); // 2 bot-in
    vertices.push({ x: ca * rOut, y: -h, z: sa * rOut }); // 3 bot-out
  }

  for (let i = 0; i < segments; i++) {
    const n = (i + 1) % segments;
    const a = i * 4;
    const b = n * 4;
    // Leave subtle machined expansion gaps every 12 segments
    if (i % 12 === 0) continue;
    const accent = i % 24 === 6;

    faces.push({ indices: [a + 0, b + 0, b + 1, a + 1], material: accent ? 'crimson' : 'titanium' });
    faces.push({ indices: [a + 2, b + 2, b + 3, a + 3], material: 'obsidian' });
    faces.push({ indices: [a + 3, b + 3, b + 0, a + 0], material: accent ? 'crimson' : 'titanium' });
    faces.push({ indices: [a + 1, b + 1, b + 2, a + 2], material: 'obsidian' });
  }

  return { vertices, faces };
}

/**
 * Hero 3D centerpiece: Machined Brushed-Titanium Sculpture with realistic Blinn-Phong
 * metallic reflections, cool silver key light, and restrained Deep Crimson (#C6283D)
 * rim lighting. Built natively on HTML5 Canvas — zero heavy WebGL/Three.js bundle,
 * silky 60fps on 8 GB integrated graphics, auto-pauses off-screen, full reduced-motion support.
 */
export function MetallicSculpture() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setFallback(true);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const core = buildCoreGeometry();
    const outerRing = buildRingGeometry(1.42, 0.045, 0.075, 48);
    const innerRing = buildRingGeometry(1.16, 0.032, 0.055, 40);

    // Studio light rig: cool silver key, soft steel fill, restrained deep crimson rim
    const keyLight = normalize({ x: -0.58, y: -0.68, z: 0.65 });
    const fillLight = normalize({ x: 0.72, y: -0.25, z: 0.4 });
    const rimLight = normalize({ x: 0.78, y: 0.56, z: -0.52 });
    const viewDir = { x: 0, y: 0, z: 1 };

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let time = 0;

    const shadeFace = (normal: Vec3, mat: Face['material']) => {
      const nDotKey = Math.max(0, dot(normal, keyLight));
      const nDotFill = Math.max(0, dot(normal, fillLight));
      const nDotRim = Math.pow(Math.max(0, dot(normal, rimLight)), 2.2);

      // Blinn-Phong crisp metallic specular highlight
      const halfKey = normalize({
        x: keyLight.x + viewDir.x,
        y: keyLight.y + viewDir.y,
        z: keyLight.z + viewDir.z,
      });
      const specKey = Math.pow(Math.max(0, dot(normal, halfKey)), mat === 'titanium' ? 26 : 18);

      // Fresnel grazing sheen for authentic machined aluminum/titanium look
      const fresnel = Math.pow(1 - Math.max(0, dot(normal, viewDir)), 2.6);

      let r = 0;
      let g = 0;
      let b = 0;

      if (mat === 'titanium') {
        r = 34 + nDotKey * 142 + nDotFill * 34 + specKey * 92 + fresnel * 28 + nDotRim * 62;
        g = 36 + nDotKey * 146 + nDotFill * 36 + specKey * 94 + fresnel * 30 + nDotRim * 14;
        b = 43 + nDotKey * 156 + nDotFill * 40 + specKey * 100 + fresnel * 36 + nDotRim * 22;
      } else if (mat === 'obsidian') {
        r = 12 + nDotKey * 36 + nDotFill * 12 + specKey * 58 + fresnel * 18 + nDotRim * 46;
        g = 14 + nDotKey * 39 + nDotFill * 14 + specKey * 60 + fresnel * 20 + nDotRim * 8;
        b = 19 + nDotKey * 45 + nDotFill * 16 + specKey * 66 + fresnel * 24 + nDotRim * 14;
      } else {
        // Deep Crimson (#C6283D) machined anodized seam
        r = 88 + nDotKey * 128 + specKey * 85 + nDotRim * 45;
        g = 16 + nDotKey * 26 + specKey * 32 + nDotRim * 8;
        b = 26 + nDotKey * 36 + specKey * 42 + nDotRim * 12;
      }

      return {
        fill: `rgb(${Math.min(246, Math.round(r))},${Math.min(246, Math.round(g))},${Math.min(250, Math.round(b))})`,
        edge:
          mat === 'crimson'
            ? 'rgba(244, 118, 134, 0.42)'
            : `rgba(210, 216, 226, ${0.14 + specKey * 0.42 + fresnel * 0.16})`,
      };
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      const cx = width / 2;
      const cy = height * 0.48;
      const scale = Math.min(width, height) * 0.305;
      const floatY = prefersReduced ? 0 : Math.sin(time * 0.9) * 5.5;

      // Subtle cool studio backlight + restrained crimson lower rim reflection
      const steelHalo = ctx.createRadialGradient(
        cx - scale * 0.25,
        cy - scale * 0.3,
        scale * 0.05,
        cx,
        cy,
        scale * 1.9,
      );
      steelHalo.addColorStop(0, 'rgba(167, 173, 183, 0.15)');
      steelHalo.addColorStop(0.55, 'rgba(167, 173, 183, 0.03)');
      steelHalo.addColorStop(1, 'rgba(9, 10, 13, 0)');
      ctx.fillStyle = steelHalo;
      ctx.fillRect(0, 0, width, height);

      const crimsonRimHalo = ctx.createRadialGradient(
        cx + scale * 0.55,
        cy + scale * 0.42,
        scale * 0.04,
        cx + scale * 0.55,
        cy + scale * 0.42,
        scale * 1.35,
      );
      crimsonRimHalo.addColorStop(0, 'rgba(198, 40, 61, 0.16)');
      crimsonRimHalo.addColorStop(0.55, 'rgba(198, 40, 61, 0.03)');
      crimsonRimHalo.addColorStop(1, 'rgba(9, 10, 13, 0)');
      ctx.fillStyle = crimsonRimHalo;
      ctx.fillRect(0, 0, width, height);

      // Soft contact shadow directly underneath floating sculpture
      const shadowY = cy + scale * 1.36;
      const shadowGrad = ctx.createRadialGradient(cx, shadowY, 4, cx, shadowY, scale * 0.95);
      shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
      shadowGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.save();
      ctx.translate(cx, shadowY);
      ctx.scale(1, 0.24);
      ctx.beginPath();
      ctx.arc(0, 0, scale * 0.95, 0, Math.PI * 2);
      ctx.fillStyle = shadowGrad;
      ctx.fill();
      ctx.restore();

      const drawList: {
        pts: { x: number; y: number }[];
        depth: number;
        fill: string;
        edge: string;
      }[] = [];

      const pushMesh = (
        mesh: { vertices: Vec3[]; faces: Face[] },
        rx: number,
        ry: number,
        rz: number,
        cullBack: boolean,
      ) => {
        const transformed = mesh.vertices.map((v) => rotateXYZ(v, rx, ry, rz));
        const projected = transformed.map((v) => {
          const persp = 4.2 / (4.2 - v.z);
          return {
            x: cx + v.x * scale * persp,
            y: cy + floatY + v.y * scale * persp,
            z: v.z,
          };
        });

        for (const face of mesh.faces) {
          const v0 = transformed[face.indices[0]];
          const v1 = transformed[face.indices[1]];
          const v2 = transformed[face.indices[2]];
          const normal = normalize(cross(sub(v1, v0), sub(v2, v0)));

          if (cullBack && normal.z <= -0.05) continue;
          const nUse = normal.z < 0 ? { x: -normal.x, y: -normal.y, z: -normal.z } : normal;

          let avgZ = 0;
          const pts = face.indices.map((idx) => {
            avgZ += transformed[idx].z;
            return { x: projected[idx].x, y: projected[idx].y };
          });
          avgZ /= face.indices.length;

          const shaded = shadeFace(nUse, face.material);
          drawList.push({ pts, depth: avgZ, fill: shaded.fill, edge: shaded.edge });
        }
      };

      const coreRY = time * 0.36 + pointer.x * 0.42;
      const coreRX = 0.28 + Math.sin(time * 0.45) * 0.08 + pointer.y * 0.28;
      const coreRZ = 0.14;

      pushMesh(core, coreRX, coreRY, coreRZ, true);
      pushMesh(
        outerRing,
        1.16 + pointer.y * 0.22,
        time * 0.22 + pointer.x * 0.28,
        -0.46 + time * 0.14,
        false,
      );
      pushMesh(
        innerRing,
        -0.78 + pointer.y * 0.18,
        -time * 0.32 + pointer.x * 0.32,
        0.58 - time * 0.18,
        false,
      );

      // Painter's depth sort (back → front)
      drawList.sort((a, b) => a.depth - b.depth);

      for (const poly of drawList) {
        ctx.beginPath();
        ctx.moveTo(poly.pts[0].x, poly.pts[0].y);
        for (let i = 1; i < poly.pts.length; i++) {
          ctx.lineTo(poly.pts[i].x, poly.pts[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = poly.fill;
        ctx.fill();
        ctx.strokeStyle = poly.edge;
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (prefersReduced || rafId || !isVisible || !isTabActive) return;
      const tick = () => {
        drawFrame();
        time += 0.016;
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    drawFrame();
    startLoop();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 },
    );
    observer.observe(container);

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
      else stopLoop();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (fallback) {
    return (
      <div className="flex h-[340px] w-full items-center justify-center rounded-2xl border border-[#A7ADB7]/18 bg-[#17191F]">
        <div className="flex h-32 w-32 rotate-45 items-center justify-center border border-[#A7ADB7]/40 bg-[#090A0D]">
          <div className="h-14 w-14 border border-[#C6283D]/70 bg-[#17191F]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full sm:h-[420px] lg:h-[520px]"
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive brushed titanium 3D machined sculpture with crimson rim lighting"
        role="img"
        className="h-full w-full"
      />
      {/* Restrained hardware-grade precision corner reticles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-[#A7ADB7]/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r border-t border-[#A7ADB7]/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b border-l border-[#A7ADB7]/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r border-[#C6283D]/60"
      />

      <div className="pointer-events-none absolute left-5 top-4 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#A7ADB7]/75">
        <span className="h-1.5 w-1.5 rounded-sm bg-[#C6283D]" />
        <span>TI-01 // MACHINED CORE</span>
      </div>
      <div className="pointer-events-none absolute bottom-4 right-5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#A7ADB7]/60 tabular-nums">
        MOVE TO ORBIT
      </div>
    </div>
  );
}
