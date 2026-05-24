"use client";

import { useEffect, useRef } from "react";

// Palette hex values from the design-system contract
const PALETTE = [
  "#ff5d7d", // love.500
  "#ff85a0", // love.400
  "#f6b352", // warmth.500
  "#fac97c", // warmth.400
  "#a98bf5", // bond.500
  "#c0aaf8", // bond.400
  "#3fceac", // trust.500
  "#6fdcc3", // trust.400
];

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
  phase: number; // for individual breathing phase offset
}

interface ResonancePulse {
  fromIdx: number;
  toIdx: number;
  t: number;       // 0 → 1 progress
  speed: number;
  color: string;
}

export default function ResonanceField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let rafId: number;
    let nodes: Node[] = [];
    let pulses: ResonancePulse[] = [];
    const LINK_DIST = 160;
    const NODE_COUNT = 72;
    let time = 0;

    // Respect prefers-reduced-motion
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx0 = canvas.getContext("2d");
    if (!ctx0) return;
    const ctx: CanvasRenderingContext2D = ctx0;

    const dpr = window.devicePixelRatio || 1;

    function resize() {
      const w = canvas!.offsetWidth;
      const h = canvas!.offsetHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.scale(dpr, dpr);
      initNodes(w, h);
    }

    function initNodes(w: number, h: number) {
      nodes = Array.from({ length: NODE_COUNT }, () => {
        const speed = prefersReduced ? 0.08 : 0.22 + Math.random() * 0.28;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 2.0 + Math.random() * 2.5,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          alpha: 0.55 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
        };
      });
      pulses = [];
    }

    function spawnPulse() {
      // Find a pair of nodes that are close enough to be linked
      const candidates: Array<[number, number]> = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST * 0.75) {
            candidates.push([i, j]);
          }
        }
      }
      if (candidates.length === 0) return;
      const [fi, ti] = candidates[Math.floor(Math.random() * candidates.length)];
      pulses.push({
        fromIdx: fi,
        toIdx: ti,
        t: 0,
        speed: 0.006 + Math.random() * 0.006,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    }

    function draw() {
      const w = canvas!.offsetWidth;
      const h = canvas!.offsetHeight;

      // Very low alpha wash so we get soft motion trails
      ctx!.fillStyle = "rgba(13,7,16,0.18)";
      ctx!.fillRect(0, 0, w, h);

      time += prefersReduced ? 0.003 : 0.008;

      // Global breathing: subtle brightness pulse
      const breathe = 0.85 + 0.15 * Math.sin(time * 0.7);

      // Update & draw nodes
      for (const node of nodes) {
        // Move
        node.x += node.vx;
        node.y += node.vy;
        // Soft wrap with padding
        const pad = 40;
        if (node.x < -pad) node.x = w + pad;
        if (node.x > w + pad) node.x = -pad;
        if (node.y < -pad) node.y = h + pad;
        if (node.y > h + pad) node.y = -pad;

        // Individual breathing alpha
        const nodeBreath = breathe * (0.7 + 0.3 * Math.sin(time * 1.1 + node.phase));
        const alpha = node.alpha * nodeBreath;

        // Draw node glow
        const glow = ctx!.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.r * 5);
        glow.addColorStop(0, hexAlpha(node.color, alpha));
        glow.addColorStop(0.4, hexAlpha(node.color, alpha * 0.35));
        glow.addColorStop(1, hexAlpha(node.color, 0));
        ctx!.beginPath();
        ctx!.arc(node.x, node.y, node.r * 5, 0, Math.PI * 2);
        ctx!.fillStyle = glow;
        ctx!.fill();

        // Core dot
        ctx!.beginPath();
        ctx!.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx!.fillStyle = hexAlpha(node.color, alpha);
        ctx!.fill();
      }

      // Draw links between close nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const fade = (1 - dist / LINK_DIST);
            const linkAlpha = fade * fade * 0.28 * breathe;
            const lg = ctx!.createLinearGradient(a.x, a.y, b.x, b.y);
            lg.addColorStop(0, hexAlpha(a.color, linkAlpha));
            lg.addColorStop(1, hexAlpha(b.color, linkAlpha));
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.strokeStyle = lg;
            ctx!.lineWidth = 0.8;
            ctx!.stroke();
          }
        }
      }

      // Draw & update pulses
      pulses = pulses.filter((p) => p.t <= 1.0);
      for (const pulse of pulses) {
        pulse.t += pulse.speed;
        const from = nodes[pulse.fromIdx];
        const to = nodes[pulse.toIdx];
        if (!from || !to) continue;
        const px = from.x + (to.x - from.x) * pulse.t;
        const py = from.y + (to.y - from.y) * pulse.t;

        // Fade in and out
        const pulseAlpha = pulse.t < 0.25
          ? (pulse.t / 0.25)
          : pulse.t > 0.75
          ? (1 - (pulse.t - 0.75) / 0.25)
          : 1.0;

        const pg = ctx!.createRadialGradient(px, py, 0, px, py, 8);
        pg.addColorStop(0, hexAlpha(pulse.color, 0.9 * pulseAlpha));
        pg.addColorStop(0.5, hexAlpha(pulse.color, 0.4 * pulseAlpha));
        pg.addColorStop(1, hexAlpha(pulse.color, 0));
        ctx!.beginPath();
        ctx!.arc(px, py, 8, 0, Math.PI * 2);
        ctx!.fillStyle = pg;
        ctx!.fill();
      }

      // Occasionally spawn a resonance pulse
      if (!prefersReduced && Math.random() < 0.012) {
        spawnPulse();
      } else if (prefersReduced && Math.random() < 0.003) {
        spawnPulse();
      }

      rafId = requestAnimationFrame(draw);
    }

    // Initial size
    resize();

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas!);

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}

/** Convert hex color + 0-1 alpha to rgba string */
function hexAlpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}
