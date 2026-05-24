"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { FRAGMENTATION_FORCES, Force } from "./content";
import { useLang, T, t } from "./lang";

// ── Palette (raw hex, for canvas) ──────────────────────────────────────────
const HEX = {
  love500: "#ff5d7d",
  love400: "#ff85a0",
  love300: "#ffb1c2",
  warmth500: "#f6b352",
  warmth400: "#fac97c",
  warmth300: "#ffe1ab",
  trust500: "#3fceac",
  trust400: "#6fdcc3",
  trust300: "#a3ebda",
  bond500: "#a98bf5",
  bond400: "#c0aaf8",
  rift500: "#6b7a9a",
  rift400: "#8a97b2",
  rift300: "#aab4c9",
  void950: "#0d0710",
  void900: "#150a14",
  void800: "#1f0f1c",
  bone50: "#fdf4f1",
  bone100: "#f8eae5",
  bone300: "#dcc6c6",
  bone500: "#a98a92",
};

function hexAlpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpColor(hexA: string, hexB: string, t: number, alpha = 1): string {
  const ra = parseInt(hexA.slice(1, 3), 16);
  const ga = parseInt(hexA.slice(3, 5), 16);
  const ba = parseInt(hexA.slice(5, 7), 16);
  const rb = parseInt(hexB.slice(1, 3), 16);
  const gb = parseInt(hexB.slice(3, 5), 16);
  const bb = parseInt(hexB.slice(5, 7), 16);
  return `rgba(${Math.round(lerp(ra, rb, t))},${Math.round(lerp(ga, gb, t))},${Math.round(lerp(ba, bb, t))},${alpha.toFixed(3)})`;
}

// ── Presets ────────────────────────────────────────────────────────────────
const PRESETS = [
  {
    id: "fear",
    label: { en: "Fear & Scarcity", zh: "恐惧与匮乏" },
    // erode: scarcity, fear, dehumanize, segregation high; build: contact, story, institutions, abundance low
    values: {
      scarcity: 88,
      fear: 92,
      dehumanize: 75,
      segregation: 70,
      contact: 12,
      story: 18,
      institutions: 22,
      abundance: 10,
    },
  },
  {
    id: "security",
    label: { en: "Security & Contact", zh: "安全与接触" },
    values: {
      scarcity: 14,
      fear: 12,
      dehumanize: 8,
      segregation: 16,
      contact: 85,
      story: 78,
      institutions: 82,
      abundance: 74,
    },
  },
];

// ── Simulation types ───────────────────────────────────────────────────────
interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number; // target x (animated toward)
  ty: number;
  r: number;
  phase: number;
  colorIdx: number; // which cluster this dot belongs to
  alpha: number;
}

const NODE_COUNT = 110;
const CLUSTER_COUNT = 3;

// ── Main component ─────────────────────────────────────────────────────────
export default function CohesionFragmentationSim() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Slider state: maps force id → 0–100
  const defaultSliders: Record<string, number> = {};
  for (const f of FRAGMENTATION_FORCES) {
    defaultSliders[f.id] = f.dir === "erode" ? 42 : 52;
  }
  const [sliders, setSliders] = useState<Record<string, number>>(defaultSliders);
  const [openTooltip, setOpenTooltip] = useState<string | null>(null);

  // Cohesion scalar, derived from sliders
  const cohesion = computeCohesion(sliders);

  // For canvas animation, expose cohesion via a ref (no re-render needed per frame)
  const cohesionRef = useRef(cohesion);
  cohesionRef.current = cohesion;

  // Meter values
  const moralCircle = Math.round(50 + cohesion * 48);
  const trust = Math.round(50 + cohesion * 46);
  const fragPercent = Math.round(50 - cohesion * 48);

  // ── Sliders & presets ────────────────────────────────────────────────────
  const setPreset = useCallback((presetId: string) => {
    const p = PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    setSliders({ ...p.values });
  }, []);

  // ── Canvas simulation ────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx0 = canvas.getContext("2d");
    if (!ctx0) return;
    const ctx: CanvasRenderingContext2D = ctx0;

    let rafId: number;
    const dpr = window.devicePixelRatio || 1;
    let dots: Dot[] = [];
    let time = 0;
    let W = 0;
    let H = 0;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Cluster centre positions (3 clusters, or collapsed to 1 center when cohesive)
    // These are fractional positions (0-1)
    const CLUSTER_CENTERS_FRAG = [
      { x: 0.22, y: 0.38 },
      { x: 0.78, y: 0.28 },
      { x: 0.50, y: 0.74 },
    ];
    const CLUSTER_CENTER_COHESIVE = { x: 0.50, y: 0.50 };

    function initDots(w: number, h: number) {
      dots = Array.from({ length: NODE_COUNT }, (_, i) => {
        const clusterIdx = i % CLUSTER_COUNT;
        const cx = CLUSTER_CENTER_COHESIVE.x * w;
        const cy = CLUSTER_CENTER_COHESIVE.y * h;
        const spread = 0.25 * Math.min(w, h);
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * spread;
        return {
          x: cx + Math.cos(angle) * dist,
          y: cy + Math.sin(angle) * dist,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          tx: cx,
          ty: cy,
          r: 2.0 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          colorIdx: clusterIdx,
          alpha: 0.6 + Math.random() * 0.4,
        };
      });
    }

    function resize() {
      W = canvas!.offsetWidth;
      H = canvas!.offsetHeight;
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      ctx!.scale(dpr, dpr);
      initDots(W, H);
    }

    // Dot color palette: warm clusters when cohesive, cool when fragmented
    function dotColor(dot: Dot, coh: number, alpha = 1): string {
      const warmPalette = [HEX.love400, HEX.warmth400, HEX.trust400];
      const coldPalette = [HEX.rift400, HEX.rift500, HEX.rift300];
      const warm = warmPalette[dot.colorIdx % 3];
      const cold = coldPalette[dot.colorIdx % 3];
      // coh is -1..1; map to 0..1
      const t = (coh + 1) / 2;
      return lerpColor(cold, warm, t, alpha);
    }

    function draw() {
      if (!canvas) return;
      const coh = cohesionRef.current;
      time += prefersReduced ? 0.004 : 0.012;

      // Trailing wash
      ctx!.fillStyle = `rgba(13,7,16,0.16)`;
      ctx!.fillRect(0, 0, W, H);

      const breathe = 0.88 + 0.12 * Math.sin(time * 0.6);

      // Compute target positions for each dot
      const fragT = Math.max(0, (-coh + 1) / 2); // 0=cohesive, 1=fragmented
      const cohT = 1 - fragT;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const clusterIdx = dot.colorIdx;
        // Cohesive target: cluster around center with small spread
        const cohSpread = 0.12 * Math.min(W, H);
        const angle0 = (i / NODE_COUNT) * Math.PI * 2;
        const r0 = (0.2 + 0.8 * (i / NODE_COUNT)) * cohSpread;
        const cohTx = CLUSTER_CENTER_COHESIVE.x * W + Math.cos(angle0) * r0;
        const cohTy = CLUSTER_CENTER_COHESIVE.y * H + Math.sin(angle0) * r0;

        // Fragmented target: scatter into 3 clusters
        const fc = CLUSTER_CENTERS_FRAG[clusterIdx];
        const fragSpread = 0.16 * Math.min(W, H);
        const localIdx = Math.floor(i / CLUSTER_COUNT);
        const totalInCluster = Math.ceil(NODE_COUNT / CLUSTER_COUNT);
        const angle1 = (localIdx / totalInCluster) * Math.PI * 2;
        const r1 = (0.2 + 0.8 * (localIdx / totalInCluster)) * fragSpread;
        const fragTx = fc.x * W + Math.cos(angle1) * r1;
        const fragTy = fc.y * H + Math.sin(angle1) * r1;

        // Blend targets
        dot.tx = lerp(fragTx, cohTx, cohT);
        dot.ty = lerp(fragTy, cohTy, cohT);

        // Ease toward target
        const ease = prefersReduced ? 0.04 : 0.025;
        dot.vx += (dot.tx - dot.x) * ease;
        dot.vy += (dot.ty - dot.y) * ease;
        dot.vx *= 0.82;
        dot.vy *= 0.82;
        dot.x += dot.vx;
        dot.y += dot.vy;
      }

      // Draw links
      const linkDist = lerp(55, 130, cohT);
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i];
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            const fade = (1 - dist / linkDist);
            const sameCluster = a.colorIdx === b.colorIdx;
            // Cross-cluster links only in cohesive mode
            if (!sameCluster && fragT > 0.6) continue;

            const alpha = fade * fade * (sameCluster ? 0.30 : 0.14) * breathe * (sameCluster ? 1 : cohT);
            const lg = ctx!.createLinearGradient(a.x, a.y, b.x, b.y);
            lg.addColorStop(0, dotColor(a, coh, alpha));
            lg.addColorStop(1, dotColor(b, coh, alpha));
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.strokeStyle = lg;
            ctx!.lineWidth = sameCluster ? 1.0 : 0.5;
            ctx!.stroke();
          }
        }
      }

      // Draw tension lines between clusters when fragmented
      if (fragT > 0.3) {
        for (let ci = 0; ci < CLUSTER_COUNT; ci++) {
          for (let cj = ci + 1; cj < CLUSTER_COUNT; cj++) {
            const cA = CLUSTER_CENTERS_FRAG[ci];
            const cB = CLUSTER_CENTERS_FRAG[cj];
            const tensionAlpha = (fragT - 0.3) * 0.7 * 0.18;
            ctx!.beginPath();
            ctx!.setLineDash([6, 12]);
            ctx!.moveTo(cA.x * W, cA.y * H);
            ctx!.lineTo(cB.x * W, cB.y * H);
            ctx!.strokeStyle = hexAlpha(HEX.rift500, tensionAlpha);
            ctx!.lineWidth = 1.2;
            ctx!.stroke();
            ctx!.setLineDash([]);
          }
        }
      }

      // Draw dots
      for (const dot of dots) {
        const nodeBreath = breathe * (0.75 + 0.25 * Math.sin(time * 1.2 + dot.phase));
        const alpha = dot.alpha * nodeBreath;
        // Glow
        const glowR = dot.r * (cohT * 4.5 + fragT * 2.5);
        const glow = ctx!.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, glowR);
        glow.addColorStop(0, dotColor(dot, coh, alpha * 0.9));
        glow.addColorStop(0.45, dotColor(dot, coh, alpha * 0.28));
        glow.addColorStop(1, dotColor(dot, coh, 0));
        ctx!.beginPath();
        ctx!.arc(dot.x, dot.y, glowR, 0, Math.PI * 2);
        ctx!.fillStyle = glow;
        ctx!.fill();

        // Core
        ctx!.beginPath();
        ctx!.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx!.fillStyle = dotColor(dot, coh, alpha);
        ctx!.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas!);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []); // no lang dep — canvas reacts to cohesionRef only

  // ── Derived state labels ─────────────────────────────────────────────────
  const cohLabel = cohesion > 0.4
    ? { en: "Widening circle", zh: "圆在扩大" }
    : cohesion < -0.3
    ? { en: "Circle fragmenting", zh: "圆在碎裂" }
    : { en: "Fragile balance", zh: "脆弱的平衡" };

  const cohColor = cohesion > 0.35
    ? "text-trust-400"
    : cohesion < -0.2
    ? "text-rift-400"
    : "text-warmth-400";

  // ── Render ───────────────────────────────────────────────────────────────
  const erodeForces = FRAGMENTATION_FORCES.filter((f) => f.dir === "erode");
  const buildForces = FRAGMENTATION_FORCES.filter((f) => f.dir === "build");

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Canvas */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #150a14 0%, #0d0710 100%)",
          height: "clamp(240px, 38vw, 420px)",
          boxShadow: "0 0 60px -20px rgba(255,93,125,0.18), inset 0 1px 0 rgba(255,180,194,0.07)",
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ width: "100%", height: "100%", display: "block" }}
        />
        {/* Cohesion status overlay */}
        <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none">
          <span
            className={`label-mono text-[0.65rem] tracking-widest px-3 py-1 rounded-full border ${cohColor}`}
            style={{ background: "rgba(13,7,16,0.70)", borderColor: "rgba(255,255,255,0.06)" }}
          >
            <T v={cohLabel} />
          </span>
        </div>
      </div>

      {/* Live meters */}
      <div className="grid grid-cols-3 gap-3">
        <Meter
          label={{ en: "Moral-circle radius", zh: "道德圆半径" }}
          value={moralCircle}
          color={cohesion > 0 ? "trust" : "rift"}
          lang={lang}
        />
        <Meter
          label={{ en: "Trust level", zh: "信任程度" }}
          value={trust}
          color={cohesion > 0 ? "warmth" : "rift"}
          lang={lang}
        />
        <Meter
          label={{ en: "Fragmentation", zh: "碎裂程度" }}
          value={fragPercent}
          color={fragPercent > 55 ? "love" : "rift"}
          lang={lang}
          invert
        />
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="label-mono text-[0.6rem] text-bone-500 tracking-widest mr-1">
          <T v={{ en: "PRESETS", zh: "预设场景" }} />
        </span>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => setPreset(p.id)}
            className={`label-mono text-[0.7rem] px-3 py-1 rounded-full border transition-all ${
              p.id === "fear"
                ? "border-rift-500/50 text-rift-300 hover:bg-rift-500/10"
                : "border-trust-500/50 text-trust-300 hover:bg-trust-500/10"
            }`}
          >
            <T v={p.label} />
          </button>
        ))}
        <button
          onClick={() => setSliders({ ...defaultSliders })}
          className="label-mono text-[0.7rem] px-3 py-1 rounded-full border border-bone-500/20 text-bone-500 hover:text-bone-300 transition-all"
        >
          <T v={{ en: "Reset", zh: "重置" }} />
        </button>
      </div>

      {/* Force sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
        {/* Erode forces */}
        <div className="flex flex-col gap-1">
          <span className="label-mono text-[0.6rem] text-rift-400 tracking-widest mb-1">
            <T v={{ en: "ERODE COHESION", zh: "侵蚀凝聚" }}/>
          </span>
          {erodeForces.map((force) => (
            <ForceSlider
              key={force.id}
              force={force}
              value={sliders[force.id] ?? 50}
              onChange={(v) => setSliders((s) => ({ ...s, [force.id]: v }))}
              open={openTooltip === force.id}
              onToggle={() => setOpenTooltip((o) => (o === force.id ? null : force.id))}
              lang={lang}
            />
          ))}
        </div>
        {/* Build forces */}
        <div className="flex flex-col gap-1">
          <span className="label-mono text-[0.6rem] text-trust-400 tracking-widest mb-1">
            <T v={{ en: "BUILD COHESION", zh: "构建凝聚" }} />
          </span>
          {buildForces.map((force) => (
            <ForceSlider
              key={force.id}
              force={force}
              value={sliders[force.id] ?? 50}
              onChange={(v) => setSliders((s) => ({ ...s, [force.id]: v }))}
              open={openTooltip === force.id}
              onToggle={() => setOpenTooltip((o) => (o === force.id ? null : force.id))}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Helper: compute cohesion from sliders ──────────────────────────────────
function computeCohesion(sliders: Record<string, number>): number {
  let buildScore = 0;
  let erodeScore = 0;
  let buildMax = 0;
  let erodeMax = 0;
  for (const f of FRAGMENTATION_FORCES) {
    const s = (sliders[f.id] ?? 50) / 100;
    const contribution = f.weight * s;
    if (f.dir === "build") {
      buildScore += contribution;
      buildMax += f.weight;
    } else {
      erodeScore += contribution;
      erodeMax += f.weight;
    }
  }
  const buildNorm = buildMax > 0 ? buildScore / buildMax : 0;
  const erodeNorm = erodeMax > 0 ? erodeScore / erodeMax : 0;
  return Math.max(-1, Math.min(1, buildNorm - erodeNorm));
}

// ── Sub-component: live meter bar ──────────────────────────────────────────
type MeterColor = "trust" | "warmth" | "love" | "rift" | "bond";

function Meter({
  label,
  value,
  color,
  lang,
  invert = false,
}: {
  label: { en: string; zh: string };
  value: number;
  color: MeterColor;
  lang: "en" | "zh";
  invert?: boolean;
}) {
  const COLORS: Record<MeterColor, { bar: string; text: string }> = {
    trust: { bar: "#3fceac", text: "text-trust-300" },
    warmth: { bar: "#f6b352", text: "text-warmth-300" },
    love: { bar: "#ff5d7d", text: "text-love-400" },
    rift: { bar: "#6b7a9a", text: "text-rift-300" },
    bond: { bar: "#a98bf5", text: "text-bond-300" },
  };
  const { bar, text } = COLORS[color];

  return (
    <div
      className="rounded-xl p-3 flex flex-col gap-2"
      style={{ background: "rgba(21,10,20,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
    >
      <span className={`label-mono text-[0.58rem] tracking-widest ${text} ${lang === "zh" ? "zh" : ""}`}>
        {label[lang]}
      </span>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.06)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${value}%`,
            background: invert
              ? `linear-gradient(90deg, ${bar}88, ${bar})`
              : `linear-gradient(90deg, ${bar}, ${bar}cc)`,
          }}
        />
      </div>
      <span className={`font-mono text-[0.72rem] ${text}`}>
        {value}
        <span className="text-bone-500 text-[0.6rem]">%</span>
      </span>
    </div>
  );
}

// ── Sub-component: force slider ────────────────────────────────────────────
function ForceSlider({
  force,
  value,
  onChange,
  open,
  onToggle,
  lang,
}: {
  force: Force;
  value: number;
  onChange: (v: number) => void;
  open: boolean;
  onToggle: () => void;
  lang: "en" | "zh";
}) {
  const isErode = force.dir === "erode";
  const trackColor = isErode ? "#6b7a9a" : "#3fceac";
  const textColor = isErode ? "text-rift-300" : "text-trust-300";
  const borderColor = isErode ? "border-rift-500/20" : "border-trust-500/20";

  return (
    <div className={`py-2 border-b ${borderColor}`}>
      <div className="flex items-center gap-2 mb-1">
        <button
          onClick={onToggle}
          className={`label-mono text-[0.67rem] flex-1 text-left ${textColor} ${lang === "zh" ? "zh" : ""} hover:opacity-80 transition-opacity`}
          aria-expanded={open}
        >
          {force.label[lang]}
          <span className={`ml-1.5 text-bone-500/40 font-mono text-[0.6rem]`}>{open ? "▲" : "▼"}</span>
        </button>
        <span className={`font-mono text-[0.7rem] w-7 text-right ${textColor}`}>{value}</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(90deg, ${trackColor} ${value}%, rgba(255,255,255,0.08) ${value}%)`,
          accentColor: trackColor,
        }}
      />
      {open && (
        <p
          className={`mt-2 text-[0.68rem] leading-relaxed text-bone-500 font-serif ${lang === "zh" ? "zh" : ""} lang-fade`}
          key={lang}
        >
          {force.effect[lang]}
        </p>
      )}
    </div>
  );
}
