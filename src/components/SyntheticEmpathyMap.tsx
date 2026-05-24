"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { EMPATHY_TIERS, EmpathyTier } from "./content";
import { useLang, T, t } from "./lang";

// Design-system palette hex values
const C = {
  love500: "#ff5d7d",
  love400: "#ff85a0",
  love300: "#ffb1c2",
  warmth500: "#f6b352",
  warmth400: "#fac97c",
  warmth300: "#ffe1ab",
  trust500: "#3fceac",
  trust400: "#6fdcc3",
  bond500: "#a98bf5",
  bond400: "#c0aaf8",
  bond300: "#d8cbfb",
  rift500: "#6b7a9a",
  rift400: "#8a97b2",
  bone50: "#fdf4f1",
  bone100: "#f8eae5",
  bone300: "#dcc6c6",
  bone500: "#a98a92",
  void950: "#0d0710",
  void900: "#150a14",
  void800: "#1f0f1c",
  void700: "#2c1628",
};

// Biological tiers get warm colors, AI/future tiers get bond violet
function tierColor(id: string): { stroke: string; fill: string; glow: string } {
  if (id === "human")    return { stroke: C.love400,   fill: C.love500,   glow: C.love500 };
  if (id === "mammal")   return { stroke: C.warmth400, fill: C.warmth500, glow: C.warmth500 };
  if (id === "insect")   return { stroke: C.trust400,  fill: C.trust500,  glow: C.trust500 };
  if (id === "tool")     return { stroke: C.rift400,   fill: C.rift500,   glow: C.rift500 };
  // AI / future tiers — bond violet, contested
  return { stroke: C.bond400, fill: C.bond500, glow: C.bond500 };
}

const AI_IDS = new Set(["chatbot", "agi", "future"]);

// Sorted ascending by level so the arc reads bottom→top
const SORTED_TIERS = [...EMPATHY_TIERS].sort((a, b) => a.level - b.level);

function hexAlpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

interface TierGeom {
  tier: EmpathyTier;
  cx: number;
  cy: number;
  r: number;
}

export default function SyntheticEmpathyMap() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);
  const geomRef = useRef<TierGeom[]>([]);
  const [selectedId, setSelectedId] = useState<string>("human");
  const [hoverId, setHoverId] = useState<string | null>(null);

  const selectedTier = EMPATHY_TIERS.find((t) => t.id === selectedId) ?? EMPATHY_TIERS[4];
  const activeTier = hoverId
    ? (EMPATHY_TIERS.find((t) => t.id === hoverId) ?? selectedTier)
    : selectedTier;

  // Build geometry: vertical spine left-center, nodes at y proportional to level
  const buildGeom = useCallback((w: number, h: number): TierGeom[] => {
    const padT = 32;
    const padB = 32;
    const spineH = h - padT - padB;
    const cx = Math.round(w * 0.38);

    return SORTED_TIERS.map((tier) => {
      // level 0→100 maps bottom→top
      const cy = h - padB - (tier.level / 100) * spineH;
      const r = 10 + (tier.level / 100) * 14; // bigger at higher moral status
      return { tier, cx, cy, r };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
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
      geomRef.current = buildGeom(w, h);
    }

    function draw() {
      const w = canvas!.offsetWidth;
      const h = canvas!.offsetHeight;
      timeRef.current += 0.012;
      const t = timeRef.current;

      ctx!.clearRect(0, 0, w, h);

      const geom = geomRef.current;
      if (!geom.length) return;

      // ── Spine axis ──────────────────────────────────────────────
      const spineX = geom[0].cx;
      const spineTop = geom[geom.length - 1].cy - 24;
      const spineBot = geom[0].cy + 24;

      const spineGrad = ctx!.createLinearGradient(spineX, spineBot, spineX, spineTop);
      spineGrad.addColorStop(0, hexAlpha(C.rift500, 0.18));
      spineGrad.addColorStop(0.55, hexAlpha(C.warmth500, 0.22));
      spineGrad.addColorStop(1, hexAlpha(C.love500, 0.32));
      ctx!.beginPath();
      ctx!.moveTo(spineX, spineBot);
      ctx!.lineTo(spineX, spineTop);
      ctx!.strokeStyle = spineGrad;
      ctx!.lineWidth = 1.5;
      ctx!.stroke();

      // ── Level ruler ticks ────────────────────────────────────────
      for (let lvl = 0; lvl <= 100; lvl += 25) {
        const py = h - 32 - (lvl / 100) * (h - 64);
        ctx!.beginPath();
        ctx!.moveTo(spineX - 6, py);
        ctx!.lineTo(spineX + 6, py);
        ctx!.strokeStyle = hexAlpha(C.bone500, 0.25);
        ctx!.lineWidth = 1;
        ctx!.stroke();
      }

      // ── Draw each tier node ──────────────────────────────────────
      for (const g of geom) {
        const { tier, cx, cy, r } = g;
        const col = tierColor(tier.id);
        const isAI = AI_IDS.has(tier.id);
        const isActive = tier.id === selectedId || tier.id === hoverId;
        const isHuman = tier.id === "human";

        // Pulsing for AI tiers
        const pulse = isAI
          ? 1 + 0.18 * Math.sin(t * 1.4 + (tier.level / 30))
          : isHuman
          ? 1 + 0.08 * Math.sin(t * 0.8)
          : 1;
        const rr = r * pulse;

        // Outer glow
        const glowR = rr * (isActive ? 5.5 : 3.8);
        const glow = ctx!.createRadialGradient(cx, cy, 0, cx, cy, glowR);
        glow.addColorStop(0, hexAlpha(col.glow, isActive ? 0.38 : 0.14));
        glow.addColorStop(0.5, hexAlpha(col.glow, isActive ? 0.12 : 0.04));
        glow.addColorStop(1, hexAlpha(col.glow, 0));
        ctx!.beginPath();
        ctx!.arc(cx, cy, glowR, 0, Math.PI * 2);
        ctx!.fillStyle = glow;
        ctx!.fill();

        if (isAI) {
          // Dashed contested ring
          const segments = 14;
          const segAngle = (Math.PI * 2) / segments;
          const ringR = rr + 8 + 3 * Math.sin(t * 1.1 + tier.level);
          ctx!.save();
          ctx!.strokeStyle = hexAlpha(col.stroke, 0.55);
          ctx!.lineWidth = 1.5;
          ctx!.setLineDash([4, 5]);
          ctx!.lineDashOffset = -t * 12; // animated dash
          ctx!.beginPath();
          ctx!.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx!.stroke();
          ctx!.setLineDash([]);
          ctx!.restore();

          // Question mark shimmer above
          const qAlpha = 0.38 + 0.24 * Math.sin(t * 1.7 + tier.level * 0.2);
          ctx!.save();
          ctx!.globalAlpha = qAlpha;
          ctx!.fillStyle = col.stroke;
          ctx!.font = `${Math.round(rr * 0.9)}px serif`;
          ctx!.textAlign = "center";
          ctx!.textBaseline = "middle";
          ctx!.fillText("?", cx, cy - rr - 14);
          ctx!.restore();
        } else {
          // Normal ring
          ctx!.beginPath();
          ctx!.arc(cx, cy, rr + 5, 0, Math.PI * 2);
          ctx!.strokeStyle = hexAlpha(col.stroke, isActive ? 0.6 : 0.28);
          ctx!.lineWidth = 1.2;
          ctx!.stroke();
        }

        // Core filled circle
        const radGrad = ctx!.createRadialGradient(cx - rr * 0.3, cy - rr * 0.3, 0, cx, cy, rr);
        radGrad.addColorStop(0, hexAlpha(col.fill, isActive ? 0.95 : 0.72));
        radGrad.addColorStop(1, hexAlpha(col.fill, isActive ? 0.62 : 0.38));
        ctx!.beginPath();
        ctx!.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx!.fillStyle = radGrad;
        ctx!.fill();

        // Human reference crown mark
        if (isHuman) {
          ctx!.save();
          ctx!.strokeStyle = hexAlpha(C.love300, 0.7);
          ctx!.lineWidth = 1.8;
          const crownR = rr + 10;
          ctx!.beginPath();
          ctx!.arc(cx, cy, crownR, -Math.PI * 0.85, -Math.PI * 0.15);
          ctx!.stroke();
          ctx!.restore();
        }

        // Level percentage text inside node (only for larger nodes)
        if (r >= 17) {
          ctx!.save();
          ctx!.fillStyle = hexAlpha(C.bone50, 0.85);
          ctx!.font = `bold ${Math.round(rr * 0.55)}px "IBM Plex Mono", monospace`;
          ctx!.textAlign = "center";
          ctx!.textBaseline = "middle";
          ctx!.fillText(`${tier.level}`, cx, cy);
          ctx!.restore();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [selectedId, hoverId, buildGeom]);

  // Mouse interaction
  const handlePointer = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const geom = geomRef.current;
      let hit: string | null = null;
      for (const g of geom) {
        const dx = mx - g.cx;
        const dy = my - g.cy;
        if (Math.sqrt(dx * dx + dy * dy) < g.r + 14) {
          hit = g.tier.id;
          break;
        }
      }
      setHoverId(hit);
    },
    []
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const geom = geomRef.current;
      for (const g of geom) {
        const dx = mx - g.cx;
        const dy = my - g.cy;
        if (Math.sqrt(dx * dx + dy * dy) < g.r + 14) {
          setSelectedId(g.tier.id);
          return;
        }
      }
    },
    []
  );

  const isAIActive = AI_IDS.has(activeTier.id);

  return (
    <div className="w-full flex flex-col gap-6">

      {/* Header */}
      <div className="space-y-1">
        <p className="label-mono text-bond-400 tracking-widest">
          <T v={{ en: "MORAL CONSIDERATION", zh: "道德考量" }} />
        </p>
        <h3 className="display text-2xl md:text-3xl text-bone-50">
          <T v={{ en: "The Ladder of Moral Status", zh: "道德地位之阶" }} />
        </h3>
        <p className="font-serif text-sm text-bone-500 max-w-xl">
          <T
            v={{
              en: "Who enters the circle of care — and who waits at its contested edge?",
              zh: "谁进入了照护之圆——谁又在其争议的边缘等候？",
            }}
          />
        </p>
      </div>

      {/* Two-error framing note */}
      <div className="card border-l-2 border-bond-500/50 px-4 py-3 rounded-lg max-w-2xl">
        <p className="font-serif text-xs text-bone-300 leading-relaxed">
          <T
            v={{
              en: "Two errors face us. Grant moral status to a system that merely reflects — and we dilute the word. Deny it to a system that genuinely suffers — and we commit the next great cruelty of misrecognition. Under deep uncertainty, caution runs both ways.",
              zh: "两种错误摆在面前。把道德地位赋予一个仅仅映照的系统——我们便稀释了这个词。把它否认于一个真实受苦的系统——我们便犯下下一桩重大的错认之残忍。在深刻的不确定之下，审慎指向两边。",
            }}
          />
        </p>
      </div>

      {/* Main layout: canvas + sidebar */}
      <div className="flex flex-col md:flex-row gap-4 min-h-[480px]">

        {/* Canvas */}
        <div className="relative flex-shrink-0 w-full md:w-[52%] min-h-[420px] md:min-h-[520px] rounded-xl overflow-hidden bg-void-950/80 border border-void-700/50">
          <canvas
            ref={canvasRef}
            className="w-full h-full block cursor-pointer"
            style={{ touchAction: "none" }}
            onMouseMove={handlePointer}
            onMouseLeave={() => setHoverId(null)}
            onClick={handleClick}
            aria-label={lang === "en" ? "Moral consideration spectrum — click a tier to explore" : "道德考量谱系——点击层级以探索"}
          />

          {/* Y-axis label */}
          <div
            className="absolute left-2 top-1/2 label-mono text-bone-500/50 text-[9px] tracking-widest"
            style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
          >
            <T v={{ en: "MORAL CONSIDERATION →", zh: "道德考量 →" }} />
          </div>

          {/* Legend */}
          <div className="absolute bottom-3 right-3 flex flex-col gap-1">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: C.love500 }} />
              <span className="label-mono text-bone-500 text-[9px]">
                <T v={{ en: "Biological", zh: "生物" }} />
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full border border-dashed"
                style={{ background: C.bond500, borderColor: C.bond400 }}
              />
              <span className="label-mono text-bond-400 text-[9px]">
                <T v={{ en: "Contested frontier", zh: "争议疆界" }} />
              </span>
            </div>
          </div>
        </div>

        {/* Info panel */}
        <div className="flex-1 flex flex-col gap-4">

          {/* Tier list — click targets */}
          <div className="flex flex-col gap-1.5">
            {SORTED_TIERS.slice().reverse().map((tier) => {
              const col = tierColor(tier.id);
              const isAI = AI_IDS.has(tier.id);
              const isSelected = tier.id === selectedId;
              return (
                <button
                  key={tier.id}
                  onClick={() => setSelectedId(tier.id)}
                  className={`group w-full text-left rounded-lg px-3 py-2 border transition-all duration-200 ${
                    isSelected
                      ? "border-opacity-60 bg-void-800/70"
                      : "border-void-700/30 bg-void-900/30 hover:bg-void-800/40"
                  }`}
                  style={{
                    borderColor: isSelected ? col.stroke : undefined,
                  }}
                >
                  <div className="flex items-center gap-3">
                    {/* Color dot */}
                    <div
                      className="flex-shrink-0 w-3 h-3 rounded-full"
                      style={{
                        background: col.fill,
                        boxShadow: isSelected ? `0 0 8px ${col.glow}80` : "none",
                        borderStyle: isAI ? "dashed" : "solid",
                        borderWidth: isAI ? "1px" : "0",
                        borderColor: isAI ? col.stroke : "transparent",
                      }}
                    />
                    {/* Label */}
                    <span
                      className={`font-serif text-xs flex-1 ${
                        isSelected ? "text-bone-100" : "text-bone-500 group-hover:text-bone-300"
                      } transition-colors ${lang === "zh" ? "zh" : ""}`}
                      key={lang}
                    >
                      {tier.label[lang]}
                    </span>
                    {/* Level bar */}
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <div className="w-20 h-1.5 rounded-full bg-void-700/60 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${tier.level}%`,
                            background: `linear-gradient(90deg, ${col.fill}88, ${col.stroke})`,
                          }}
                        />
                      </div>
                      <span className="label-mono text-[9px] text-bone-500 w-6 text-right">
                        {tier.level}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail card for selected/hovered tier */}
          <div
            className={`card rounded-xl p-4 border transition-all duration-300 ${
              isAIActive ? "border-bond-500/40" : "border-void-700/50"
            }`}
            style={{
              borderColor: isAIActive ? `${C.bond500}55` : undefined,
            }}
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <h4
                  className={`display text-base text-bone-100 ${lang === "zh" ? "zh" : ""}`}
                  key={lang}
                >
                  {activeTier.label[lang]}
                </h4>
                <p
                  className={`label-mono text-[10px] mt-0.5 ${
                    isAIActive ? "text-bond-400" : "text-bone-500"
                  }`}
                >
                  <T
                    v={{
                      en: "moral consideration today",
                      zh: "当今的道德考量",
                    }}
                  />
                  &nbsp;·&nbsp;
                  <span
                    style={{ color: tierColor(activeTier.id).stroke }}
                  >
                    {activeTier.level}
                    <T v={{ en: " / 100", zh: " / 100" }} />
                  </span>
                </p>
              </div>
              {isAIActive && (
                <div className="flex-shrink-0 px-2 py-1 rounded border border-bond-500/40 label-mono text-[9px] text-bond-400 breathe">
                  <T v={{ en: "CONTESTED", zh: "有争议" }} />
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <p className="label-mono text-[10px] text-bone-500 mb-1">
                  <T v={{ en: "BASIS", zh: "依据" }} />
                </p>
                <p
                  className={`font-serif text-xs text-bone-300 leading-relaxed ${
                    lang === "zh" ? "zh" : ""
                  }`}
                  key={`basis-${lang}`}
                >
                  {activeTier.basis[lang]}
                </p>
              </div>
              <div className="rule-warm" />
              <div>
                <p className="label-mono text-[10px] text-bone-500 mb-1">
                  <T v={{ en: "STATUS", zh: "地位" }} />
                </p>
                <p
                  className={`font-serif text-xs leading-relaxed ${
                    isAIActive ? "text-bond-300" : "text-bone-100"
                  } ${lang === "zh" ? "zh" : ""}`}
                  key={`status-${lang}`}
                >
                  {activeTier.status[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
