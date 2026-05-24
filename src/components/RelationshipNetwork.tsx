"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang, T, t } from "./lang";
import { BOND_LAYERS, BondLayer } from "./content";

/* ---- Ring colour scale: inner = love/warmth, outer = trust/bond/rift ---- */
const RING_COLORS = [
  "#ff5d7d", // self — love-500
  "#ff85a0", // intimates — love-400
  "#f6b352", // close — warmth-500
  "#fac97c", // friends — warmth-400
  "#3fceac", // network — trust-500
  "#a98bf5", // community — bond-500
  "#6b7a9a", // humanity — rift-500
];

function ringColor(idx: number): string {
  return RING_COLORS[Math.min(idx, RING_COLORS.length - 1)];
}

/* ---- Dot counts per ring (capped for clarity) ---- */
const DOT_COUNTS = [0, 5, 15, 40, 80, 120, 180];

/* ---- Seeded pseudo-random for stable dot positions ---- */
function seededRand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface Dot {
  angle: number;   // radians
  radiusFrac: number; // fraction of ring radius (±jitter)
  size: number;
}

interface RingData {
  layer: BondLayer;
  idx: number;
  dots: Dot[];
  color: string;
}

function buildRings(layers: BondLayer[]): RingData[] {
  return layers.map((layer, idx) => {
    const count = DOT_COUNTS[idx] ?? 180;
    const rand = seededRand(idx * 997 + 113);
    const dots: Dot[] = Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * Math.PI * 2 + rand() * 0.15,
      radiusFrac: 0.88 + rand() * 0.24,
      size: 1.2 + rand() * 1.4,
    }));
    return { layer, idx, dots, color: ringColor(idx) };
  });
}

const RINGS = buildRings(BOND_LAYERS);

export default function RelationshipNetwork() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const [activeIdx, setActiveIdx] = useState<number>(1); // default: intimates
  const [dims, setDims] = useState({ w: 620, h: 560 });
  const containerRef = useRef<HTMLDivElement>(null);
  const hoveredRingRef = useRef<number>(-1);

  /* Responsive resize */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const h = Math.min(w * 0.9, 600);
      setDims({ w: Math.max(300, w), h: Math.max(280, h) });
    });
    ro.observe(el);
    const w = el.getBoundingClientRect().width;
    if (w > 0) setDims({ w, h: Math.min(w * 0.9, 600) });
    return () => ro.disconnect();
  }, []);

  /* Draw loop */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx0 = canvas.getContext("2d");
    if (!ctx0) return;
    const ctx: CanvasRenderingContext2D = ctx0;
    const { w, h } = dims;
    canvas.width = w;
    canvas.height = h;

    const cx = w / 2;
    const cy = h / 2;
    const maxR = Math.min(cx, cy) * 0.88;

    /* Map a layer's radius (0-100) to canvas pixels */
    function layerR(radius: number) {
      if (radius === 0) return 0;
      // Non-linear: inner rings are more spread, outer compressed
      return maxR * Math.pow(radius / 100, 0.72);
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, w, h);

      // Subtle void-radial background
      const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 1.2);
      bgGrad.addColorStop(0, "rgba(255,93,125,0.07)");
      bgGrad.addColorStop(0.4, "rgba(169,139,245,0.03)");
      bgGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Breathe oscillation
      const breathe = 1 + Math.sin(time * 0.0007) * 0.018;

      /* ---- Draw rings from outside in so inner glows on top ---- */
      const layersRev = [...RINGS].reverse();

      layersRev.forEach(({ layer, idx, dots, color }) => {
        const isActive = idx === activeIdx;
        const r = layerR(layer.radius) * breathe;
        if (r < 1) return; // skip self (radius=0)

        // Ring circle (glow ring)
        ctx.save();
        ctx.globalAlpha = isActive ? 0.55 : 0.15;
        ctx.strokeStyle = color;
        ctx.lineWidth = isActive ? 2 : 0.8;
        ctx.shadowColor = color;
        ctx.shadowBlur = isActive ? 22 : 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Fill arc glow for active
        if (isActive) {
          const grad = ctx.createRadialGradient(cx, cy, r * 0.88, cx, cy, r * 1.12);
          grad.addColorStop(0, `${color}00`);
          grad.addColorStop(0.5, `${color}14`);
          grad.addColorStop(1, `${color}00`);
          ctx.save();
          ctx.globalAlpha = 0.7;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 1.12, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Dots on this ring
        dots.forEach((dot) => {
          const dr = r * dot.radiusFrac;
          const dx = cx + Math.cos(dot.angle + time * 0.0001) * dr;
          const dy = cy + Math.sin(dot.angle + time * 0.0001) * dr;
          ctx.save();
          ctx.globalAlpha = isActive ? 0.85 : 0.22;
          ctx.shadowColor = color;
          ctx.shadowBlur = isActive ? 8 : 2;
          ctx.beginPath();
          ctx.arc(dx, dy, dot.size * (isActive ? 1.4 : 1), 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
          ctx.restore();
        });

        // Connection threads from self to dots (active ring only)
        if (isActive && dots.length <= 15) {
          dots.forEach((dot) => {
            const dr = r * dot.radiusFrac;
            const dx = cx + Math.cos(dot.angle + time * 0.0001) * dr;
            const dy = cy + Math.sin(dot.angle + time * 0.0001) * dr;
            ctx.save();
            ctx.globalAlpha = 0.12;
            ctx.strokeStyle = color;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(dx, dy);
            ctx.stroke();
            ctx.restore();
          });
        }

        // Near-ring threads for outer inactive rings (subtle web)
        if (!isActive && dots.length <= 80 && idx >= 2) {
          const step = Math.max(1, Math.floor(dots.length / 20));
          for (let i = 0; i < dots.length; i += step) {
            const j = (i + step) % dots.length;
            const dr1 = r * dots[i].radiusFrac;
            const dr2 = r * dots[j].radiusFrac;
            const x1 = cx + Math.cos(dots[i].angle + time * 0.0001) * dr1;
            const y1 = cy + Math.sin(dots[i].angle + time * 0.0001) * dr1;
            const x2 = cx + Math.cos(dots[j].angle + time * 0.0001) * dr2;
            const y2 = cy + Math.sin(dots[j].angle + time * 0.0001) * dr2;
            ctx.save();
            ctx.globalAlpha = 0.05;
            ctx.strokeStyle = color;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            ctx.restore();
          }
        }
      });

      /* ---- Self dot at centre ---- */
      const selfPulse = 1 + Math.sin(time * 0.0018) * 0.3;
      const selfColor = "#ff5d7d";

      // Outer aura
      ctx.save();
      ctx.globalAlpha = 0.12 * selfPulse;
      ctx.shadowColor = selfColor;
      ctx.shadowBlur = 30;
      ctx.beginPath();
      ctx.arc(cx, cy, 22 * selfPulse, 0, Math.PI * 2);
      const selfGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 22 * selfPulse);
      selfGrad.addColorStop(0, selfColor);
      selfGrad.addColorStop(1, `${selfColor}00`);
      ctx.fillStyle = selfGrad;
      ctx.fill();
      ctx.restore();

      // Core dot
      ctx.save();
      ctx.globalAlpha = 0.95;
      ctx.shadowColor = selfColor;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fillStyle = selfColor;
      ctx.fill();
      ctx.restore();

      // Self if selected
      if (activeIdx === 0) {
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.strokeStyle = selfColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      /* ---- Ring labels (for non-zero radius rings) ---- */
      RINGS.forEach(({ layer, idx, color }) => {
        const r = layerR(layer.radius) * breathe;
        if (r < 10) return;
        const isActive = idx === activeIdx;
        const angle = -Math.PI * 0.42; // top-left arc
        const lx = cx + Math.cos(angle) * r;
        const ly = cy + Math.sin(angle) * r;

        ctx.save();
        ctx.globalAlpha = isActive ? 0.85 : 0.32;
        ctx.fillStyle = color;
        ctx.font = `${isActive ? 11 : 9}px 'IBM Plex Mono', monospace`;
        ctx.textAlign = "right";
        ctx.shadowColor = color;
        ctx.shadowBlur = isActive ? 8 : 0;
        const label = layer.label[lang];
        ctx.fillText(label, lx - 4, ly - 4);
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [activeIdx, dims, lang]);

  /* Hit test: which ring radius is closest to pointer */
  function getRingAtPointer(mx: number, my: number, w: number, h: number): number {
    const cx = w / 2, cy = h / 2;
    const maxR = Math.min(cx, cy) * 0.88;
    const dist = Math.hypot(mx - cx, my - cy);

    function layerR(radius: number) {
      if (radius === 0) return 0;
      return maxR * Math.pow(radius / 100, 0.72);
    }

    if (dist < 16) return 0; // self

    let best = { idx: -1, gap: Infinity };
    BOND_LAYERS.forEach((layer, idx) => {
      const r = layerR(layer.radius);
      const gap = Math.abs(dist - r);
      if (gap < best.gap) best = { idx, gap };
    });
    if (best.gap < 24) return best.idx;
    return -1;
  }

  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;
    const idx = getRingAtPointer(mx, my, canvas.width, canvas.height);
    if (idx >= 0) setActiveIdx(idx);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;
    const idx = getRingAtPointer(mx, my, canvas.width, canvas.height);
    if (idx >= 0 && idx !== hoveredRingRef.current) {
      hoveredRingRef.current = idx;
      setActiveIdx(idx);
    }
  }, []);

  const active = BOND_LAYERS[activeIdx] ?? BOND_LAYERS[1];
  const activeColor = ringColor(activeIdx);

  return (
    <div className="w-full select-none" ref={containerRef}>
      {/* Canvas */}
      <div className="relative w-full overflow-hidden rounded-xl border border-love-500/12 bg-void-950/70">
        <canvas
          ref={canvasRef}
          width={dims.w}
          height={dims.h}
          className="w-full cursor-crosshair touch-none"
          onClick={handleClick}
          onPointerMove={handlePointerMove}
          aria-label={lang === "zh" ? "关系网络同心圈" : "Relationship network concentric rings"}
        />
        {/* Caption */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="label-mono text-[0.62rem] text-bone-500/45">
            {lang === "zh"
              ? "悬停或点击环圈以探索"
              : "the widening rings of who we can hold"}
          </span>
        </div>
      </div>

      {/* Ring selector row */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {BOND_LAYERS.map((layer, idx) => {
          const color = ringColor(idx);
          const isActive = idx === activeIdx;
          return (
            <button
              key={layer.id}
              onClick={() => setActiveIdx(idx)}
              className={`rounded-full border px-3 py-1 text-xs font-mono transition-all duration-200 ${
                isActive
                  ? "border-transparent bg-void-800 text-bone-50"
                  : "border-void-700 text-bone-500 hover:text-bone-300"
              }`}
              style={
                isActive
                  ? { borderColor: `${color}50`, color, boxShadow: `0 0 10px ${color}40` }
                  : {}
              }
            >
              <span key={lang} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                {layer.label[lang]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div className="card mt-5 rounded-xl border border-void-700/60 bg-void-900/70 p-5 backdrop-blur">
        <div className="flex items-start gap-4">
          {/* Colour swatch */}
          <div
            className="mt-1 h-10 w-1.5 shrink-0 rounded-full"
            style={{ background: activeColor, boxShadow: `0 0 12px ${activeColor}66` }}
          />
          <div className="flex-1">
            {/* Label + size */}
            <div className="flex items-baseline gap-3 flex-wrap">
              <span
                className="display text-lg leading-tight"
                style={{ color: activeColor }}
              >
                <span key={`label-${lang}`} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                  {active.label[lang]}
                </span>
              </span>
              <span className="label-mono text-[0.7rem] text-bone-500/70">
                <span key={`size-${lang}`} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                  {active.size[lang]}
                </span>
              </span>
              {activeIdx > 0 && (
                <span
                  className="label-mono rounded-full border px-2 py-0.5 text-[0.6rem]"
                  style={{ borderColor: `${activeColor}40`, color: activeColor }}
                >
                  <span key={`quality-${lang}`} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                    {active.quality[lang]}
                  </span>
                </span>
              )}
            </div>

            {/* Note */}
            <p className={`mt-2 text-sm leading-relaxed text-bone-300 ${lang === "zh" ? "zh" : ""}`}>
              <span key={`note-${lang}`} className="lang-fade">
                {active.note[lang]}
              </span>
            </p>
          </div>
        </div>

        {/* Visual radial distance indicator */}
        {activeIdx > 0 && (
          <div className="mt-4 flex items-center gap-3">
            <span className="label-mono text-[0.6rem] uppercase tracking-widest text-bone-500/50 shrink-0">
              {lang === "zh" ? "社交距离" : "social distance"}
            </span>
            <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-void-700">
              <div
                className="absolute left-0 top-0 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${active.radius}%`,
                  background: `linear-gradient(to right, #ff5d7d, ${activeColor})`,
                  boxShadow: `0 0 8px ${activeColor}55`,
                }}
              />
            </div>
            <span
              className="label-mono shrink-0 text-xs tabular-nums"
              style={{ color: activeColor }}
            >
              {active.radius}
            </span>
          </div>
        )}

        {/* Footer label */}
        <div className="mt-5 border-t border-void-700/50 pt-4">
          <p className="label-mono text-[0.65rem] text-bone-500/40 leading-relaxed">
            {lang === "zh"
              ? "爱作为社会的隐形基础设施 — 邓巴层的同心网络"
              : "love as the hidden infrastructure of society — Dunbar's concentric web"}
          </p>
        </div>
      </div>
    </div>
  );
}
