"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang, T, t } from "./lang";
import { NEURO_SYSTEMS, NeuroSystem } from "./content";

/* ---- colour palette (mirrors design-system contract) ---- */
const COLORS = {
  oxytocin:   "#ff5d7d", // love-500
  mirror:     "#a98bf5", // bond-500
  dopamine:   "#f6b352", // warmth-500
  vagus:      "#3fceac", // trust-500
  contagion:  "#ff85a0", // love-400
  cortex:     "#c0aaf8", // bond-400
} as Record<string, string>;

function systemColor(id: string): string {
  return COLORS[id] ?? "#ff85a0";
}

/* ---- canvas dimensions (responsive) ---- */
const CANVAS_H = 340;

/* Node positions (left brain = "self", right brain = "other")
   Percentage of canvas width/height so they scale naturally */
const NODE_POSITIONS: Record<string, { lx: number; ly: number; rx: number; ry: number }> = {
  oxytocin:  { lx: 0.25, ly: 0.35, rx: 0.75, ry: 0.35 },
  mirror:    { lx: 0.20, ly: 0.52, rx: 0.80, ry: 0.52 },
  dopamine:  { lx: 0.30, ly: 0.68, rx: 0.70, ry: 0.68 },
  vagus:     { lx: 0.22, ly: 0.22, rx: 0.78, ry: 0.22 },
  contagion: { lx: 0.32, ly: 0.44, rx: 0.68, ry: 0.44 },
  cortex:    { lx: 0.28, ly: 0.78, rx: 0.72, ry: 0.78 },
};

interface Particle {
  id: number;
  systemId: string;
  t: number;       // 0 → 1 progress along the arc
  dir: 1 | -1;     // left→right or right→left
  speed: number;
}

let particleCounter = 0;

export default function EmpathyBrain() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [activeId, setActiveId] = useState<string>(NEURO_SYSTEMS[0].id);
  const [dims, setDims] = useState({ w: 640, h: CANVAS_H });
  const containerRef = useRef<HTMLDivElement>(null);

  /* Resize observer */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setDims({ w: Math.max(300, w), h: CANVAS_H });
    });
    ro.observe(el);
    const w = el.getBoundingClientRect().width;
    if (w > 0) setDims({ w, h: CANVAS_H });
    return () => ro.disconnect();
  }, []);

  /* Spawn particles for all systems */
  useEffect(() => {
    particlesRef.current = NEURO_SYSTEMS.flatMap((s) =>
      Array.from({ length: 3 }, (_, i) => ({
        id: particleCounter++,
        systemId: s.id,
        t: i / 3,
        dir: (i % 2 === 0 ? 1 : -1) as 1 | -1,
        speed: 0.0012 + Math.random() * 0.0008,
      }))
    );
  }, []);

  /* Main draw loop */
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

    function getNodePos(sysId: string, side: "l" | "r") {
      const pos = NODE_POSITIONS[sysId] ?? { lx: 0.25, ly: 0.5, rx: 0.75, ry: 0.5 };
      if (side === "l") return { x: pos.lx * w, y: pos.ly * h };
      return { x: pos.rx * w, y: pos.ry * h };
    }

    function arcPoint(lx: number, ly: number, rx: number, ry: number, t: number) {
      // Cubic bezier arc rising above the midpoint
      const mid = { x: (lx + rx) / 2, y: Math.min(ly, ry) - h * 0.22 };
      const c1 = { x: lx + (mid.x - lx) * 0.6, y: mid.y };
      const c2 = { x: rx - (rx - mid.x) * 0.6, y: mid.y };
      const u = 1 - t;
      return {
        x: u*u*u*lx + 3*u*u*t*c1.x + 3*u*t*t*c2.x + t*t*t*rx,
        y: u*u*u*ly + 3*u*u*t*c1.y + 3*u*t*t*c2.y + t*t*t*ry,
      };
    }

    /* Draw a stylised brain silhouette */
    function drawBrain(bx: number, by: number, scale: number, flip: boolean, active: boolean, alpha: number) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(bx, by);
      if (flip) ctx.scale(-1, 1);

      // Outer shape
      const glow = active ? "rgba(255,133,160,0.35)" : "rgba(169,139,245,0.12)";
      ctx.shadowColor = glow;
      ctx.shadowBlur = active ? 28 : 12;

      ctx.beginPath();
      ctx.moveTo(-50 * scale, 10 * scale);
      ctx.bezierCurveTo(-54 * scale, -28 * scale, -28 * scale, -58 * scale, -4 * scale, -58 * scale);
      ctx.bezierCurveTo(8 * scale, -58 * scale, 18 * scale, -48 * scale, 22 * scale, -42 * scale);
      ctx.bezierCurveTo(30 * scale, -50 * scale, 48 * scale, -50 * scale, 52 * scale, -30 * scale);
      ctx.bezierCurveTo(58 * scale, -12 * scale, 48 * scale, 10 * scale, 40 * scale, 22 * scale);
      ctx.bezierCurveTo(30 * scale, 38 * scale, 10 * scale, 42 * scale, -10 * scale, 38 * scale);
      ctx.bezierCurveTo(-28 * scale, 34 * scale, -44 * scale, 26 * scale, -50 * scale, 10 * scale);
      ctx.closePath();

      const grad = ctx.createLinearGradient(-50 * scale, -58 * scale, 52 * scale, 42 * scale);
      grad.addColorStop(0, active ? "rgba(255,93,125,0.18)" : "rgba(169,139,245,0.08)");
      grad.addColorStop(1, active ? "rgba(169,139,245,0.22)" : "rgba(63,206,172,0.06)");
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = active ? "rgba(255,133,160,0.6)" : "rgba(169,139,245,0.3)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Brain folds (inner squiggles)
      ctx.shadowBlur = 0;
      ctx.globalAlpha = alpha * 0.4;
      ctx.strokeStyle = active ? "rgba(255,133,160,0.5)" : "rgba(169,139,245,0.25)";
      ctx.lineWidth = 1;

      const folds = [
        [[-20*scale, -30*scale], [-5*scale, -40*scale], [10*scale, -30*scale]],
        [[-30*scale, -10*scale], [-15*scale, -18*scale], [0*scale, -10*scale], [15*scale, -16*scale]],
        [[-30*scale, 12*scale], [-12*scale, 6*scale], [4*scale, 14*scale]],
        [[8*scale, -48*scale], [14*scale, -36*scale], [8*scale, -24*scale]],
      ];
      folds.forEach(pts => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i-1];
          const curr = pts[i];
          ctx.quadraticCurveTo(
            (prev[0] + curr[0]) / 2,
            (prev[1] + curr[1]) / 2,
            curr[0], curr[1]
          );
        }
        ctx.stroke();
      });

      // Stem (brain stem / neck connection)
      ctx.globalAlpha = alpha * 0.35;
      ctx.strokeStyle = active ? "rgba(255,133,160,0.4)" : "rgba(169,139,245,0.2)";
      ctx.lineWidth = 5 * scale;
      ctx.beginPath();
      ctx.moveTo(-8 * scale, 38 * scale);
      ctx.bezierCurveTo(-10 * scale, 52 * scale, -6 * scale, 60 * scale, -4 * scale, 68 * scale);
      ctx.stroke();

      ctx.restore();
    }

    /* Draw arc (link between nodes) */
    function drawArc(
      lx: number, ly: number, rx: number, ry: number,
      color: string, active: boolean, alpha: number
    ) {
      const mid = { x: (lx + rx) / 2, y: Math.min(ly, ry) - h * 0.22 };
      const c1 = { x: lx + (mid.x - lx) * 0.6, y: mid.y };
      const c2 = { x: rx - (rx - mid.x) * 0.6, y: mid.y };

      ctx.save();
      ctx.globalAlpha = alpha * (active ? 0.7 : 0.18);
      ctx.strokeStyle = color;
      ctx.lineWidth = active ? 2.5 : 1;
      ctx.setLineDash(active ? [] : [4, 6]);
      ctx.shadowColor = color;
      ctx.shadowBlur = active ? 18 : 4;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, rx, ry);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    /* Draw glowing node */
    function drawNode(x: number, y: number, color: string, active: boolean, alpha: number) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowColor = color;
      ctx.shadowBlur = active ? 24 : 10;

      // outer glow ring
      ctx.beginPath();
      ctx.arc(x, y, active ? 12 : 7, 0, Math.PI * 2);
      ctx.fillStyle = `${color}22`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, active ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      if (active) {
        ctx.globalAlpha = alpha * 0.4;
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fillStyle = `${color}18`;
        ctx.fill();
      }
      ctx.restore();
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, w, h);

      // Background subtle radial gradient
      const bgGrad = ctx.createRadialGradient(cx, h * 0.45, 0, cx, h * 0.45, w * 0.65);
      bgGrad.addColorStop(0, "rgba(255,93,125,0.04)");
      bgGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Mid divider line (faint)
      ctx.save();
      ctx.globalAlpha = 0.08;
      ctx.strokeStyle = "#fdf4f1";
      ctx.setLineDash([3, 8]);
      ctx.beginPath();
      ctx.moveTo(cx, h * 0.06);
      ctx.lineTo(cx, h * 0.94);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // --- Draw arcs for all systems ---
      NEURO_SYSTEMS.forEach((sys) => {
        const isActive = sys.id === activeId;
        const lPos = getNodePos(sys.id, "l");
        const rPos = getNodePos(sys.id, "r");
        const color = systemColor(sys.id);
        drawArc(lPos.x, lPos.y, rPos.x, rPos.y, color, isActive, 1);
      });

      // --- Brain silhouettes ---
      const leftBrainX = w * 0.22;
      const rightBrainX = w * 0.78;
      const brainY = h * 0.5;
      const bScale = Math.min(1, w / 640) * 0.95;

      drawBrain(leftBrainX, brainY, bScale, false, activeId !== "", 0.9);
      drawBrain(rightBrainX, brainY, bScale, true, activeId !== "", 0.9);

      // "Self" / "Other" labels
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = "#fdf4f1";
      ctx.font = `${Math.max(10, 11 * bScale)}px 'IBM Plex Mono', monospace`;
      ctx.textAlign = "center";
      ctx.fillText(lang === "zh" ? "自我" : "SELF", leftBrainX, h * 0.94);
      ctx.fillText(lang === "zh" ? "他者" : "OTHER", rightBrainX, h * 0.94);
      ctx.restore();

      // --- Particles moving along arcs ---
      const activeSystems = NEURO_SYSTEMS.filter(s => s.id === activeId);
      const visibleParticles = particlesRef.current.filter(p =>
        p.systemId === activeId || true // show all but dim inactive
      );

      visibleParticles.forEach((p) => {
        const lPos = getNodePos(p.systemId, "l");
        const rPos = getNodePos(p.systemId, "r");
        const isActive = p.systemId === activeId;
        const pt = p.dir === 1
          ? arcPoint(lPos.x, lPos.y, rPos.x, rPos.y, p.t)
          : arcPoint(rPos.x, rPos.y, lPos.x, lPos.y, p.t);
        const color = systemColor(p.systemId);
        const alpha = isActive ? 0.9 : 0.15;
        const size = isActive ? 3.5 : 1.8;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.shadowColor = color;
        ctx.shadowBlur = isActive ? 14 : 4;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.restore();

        // Advance particle
        p.t += p.speed;
        if (p.t > 1) p.t = 0;
      });

      // --- Nodes on both brains ---
      NEURO_SYSTEMS.forEach((sys) => {
        const isActive = sys.id === activeId;
        const lPos = getNodePos(sys.id, "l");
        const rPos = getNodePos(sys.id, "r");
        const color = systemColor(sys.id);
        drawNode(lPos.x, lPos.y, color, isActive, isActive ? 1 : 0.4);
        drawNode(rPos.x, rPos.y, color, isActive, isActive ? 1 : 0.4);
      });

      // --- Heartbeat pulse ring (active system) ---
      const activeSys = NEURO_SYSTEMS.find(s => s.id === activeId);
      if (activeSys) {
        const lPos = getNodePos(activeId, "l");
        const pulse = (Math.sin(time * 0.002) + 1) / 2;
        const pulseR = 14 + pulse * 12;
        ctx.save();
        ctx.globalAlpha = 0.25 * (1 - pulse * 0.6);
        ctx.strokeStyle = systemColor(activeId);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(lPos.x, lPos.y, pulseR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        const rPos = getNodePos(activeId, "r");
        ctx.save();
        ctx.globalAlpha = 0.25 * (1 - pulse * 0.6);
        ctx.strokeStyle = systemColor(activeId);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rPos.x, rPos.y, pulseR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [activeId, dims, lang]);

  /* Hover hit-testing: find nearest node to pointer */
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const { w, h } = dims;

    let best = { id: "", dist: Infinity };
    NEURO_SYSTEMS.forEach((sys) => {
      const pos = NODE_POSITIONS[sys.id];
      const lx = pos.lx * w, ly = pos.ly * h;
      const rx = pos.rx * w, ry = pos.ry * h;
      const dl = Math.hypot(mx - lx, my - ly);
      const dr = Math.hypot(mx - rx, my - ry);
      const d = Math.min(dl, dr);
      if (d < best.dist) best = { id: sys.id, dist: d };
    });
    if (best.dist < 32) setActiveId(best.id);
  }, [dims]);

  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const { w, h } = dims;

    let best = { id: "", dist: Infinity };
    NEURO_SYSTEMS.forEach((sys) => {
      const pos = NODE_POSITIONS[sys.id];
      const lx = pos.lx * w, ly = pos.ly * h;
      const rx = pos.rx * w, ry = pos.ry * h;
      const dl = Math.hypot(mx - lx, my - ly);
      const dr = Math.hypot(mx - rx, my - ry);
      const d = Math.min(dl, dr);
      if (d < best.dist) best = { id: sys.id, dist: d };
    });
    if (best.dist < 40) setActiveId(best.id);
  }, [dims]);

  const activeSys = NEURO_SYSTEMS.find(s => s.id === activeId) ?? NEURO_SYSTEMS[0];

  return (
    <div className="w-full select-none" ref={containerRef}>
      {/* Canvas */}
      <div className="relative w-full overflow-hidden rounded-xl border border-love-500/15 bg-void-950/70">
        <canvas
          ref={canvasRef}
          width={dims.w}
          height={dims.h}
          className="w-full cursor-crosshair touch-none"
          onPointerMove={handlePointerMove}
          onClick={handleClick}
          aria-label={lang === "zh" ? "社会脑共情图" : "Social brain empathy diagram"}
        />
        {/* Eyebrow caption */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
          <span className="label-mono text-[0.62rem] text-bone-500/50">
            {lang === "zh" ? "触碰或悬停节点以探索" : "hover or tap a node to explore"}
          </span>
        </div>
      </div>

      {/* System selector pills */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {NEURO_SYSTEMS.map((sys) => {
          const color = systemColor(sys.id);
          const isActive = sys.id === activeId;
          return (
            <button
              key={sys.id}
              onClick={() => setActiveId(sys.id)}
              className={`rounded-full border px-3 py-1 text-xs font-mono transition-all duration-200 ${
                isActive
                  ? "border-transparent bg-void-800 text-bone-50 shadow-sm"
                  : "border-void-700 text-bone-500 hover:text-bone-300"
              }`}
              style={isActive ? { boxShadow: `0 0 10px ${color}55`, borderColor: `${color}60`, color } : {}}
            >
              <span key={lang} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                {sys.label[lang]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div className="card mt-5 rounded-xl border border-void-700/60 bg-void-900/70 p-5 backdrop-blur">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div
              className="display mb-1 text-lg leading-tight"
              style={{ color: systemColor(activeSys.id) }}
            >
              <span key={`label-${lang}`} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                {activeSys.label[lang]}
              </span>
            </div>
            <p className={`mt-2 text-sm leading-relaxed text-bone-300 ${lang === "zh" ? "zh" : ""}`}>
              <span key={`role-${lang}`} className="lang-fade">
                {activeSys.role[lang]}
              </span>
            </p>
          </div>
          {/* Intensity bar */}
          <div className="flex shrink-0 flex-col items-end gap-1 pt-1">
            <span className="label-mono text-[0.62rem] text-bone-500/60">
              {lang === "zh" ? "强度" : "intensity"}
            </span>
            <div className="relative h-2 w-24 overflow-hidden rounded-full bg-void-700">
              <div
                className="absolute left-0 top-0 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${activeSys.intensity}%`,
                  background: `linear-gradient(to right, ${systemColor(activeSys.id)}88, ${systemColor(activeSys.id)})`,
                  boxShadow: `0 0 8px ${systemColor(activeSys.id)}66`,
                }}
              />
            </div>
            <span
              className="label-mono text-sm"
              style={{ color: systemColor(activeSys.id) }}
            >
              {activeSys.intensity}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2">
          <span className="label-mono mt-0.5 shrink-0 text-[0.6rem] uppercase tracking-widest text-bone-500/50">
            {lang === "zh" ? "触发" : "trigger"}
          </span>
          <span className={`text-sm italic text-bone-400 ${lang === "zh" ? "zh" : ""}`}>
            <span key={`trigger-${lang}`} className="lang-fade">
              {activeSys.trigger[lang]}
            </span>
          </span>
        </div>

        {/* Caption */}
        <div className="mt-5 border-t border-void-700/50 pt-4">
          <p className="label-mono text-[0.65rem] text-bone-500/45 leading-relaxed">
            {lang === "zh"
              ? "一个神经系统如何伸入另一个 — 共情作为共享的硬件"
              : "how one nervous system reaches into another — empathy as shared hardware"}
          </p>
        </div>
      </div>
    </div>
  );
}
