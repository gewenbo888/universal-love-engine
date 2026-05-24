"use client";

import { useState, useRef, useEffect, useId, useCallback } from "react";
import { TRADITIONS, Tradition } from "./content";
import { useLang, T, t } from "./lang";

// ── Palette ──────────────────────────────────────────────────────────────────
const HEX = {
  love500:    "#ff5d7d",
  love400:    "#ff85a0",
  love300:    "#ffb1c2",
  warmth500:  "#f6b352",
  warmth400:  "#fac97c",
  warmth300:  "#ffe1ab",
  trust500:   "#3fceac",
  trust400:   "#6fdcc3",
  bond500:    "#a98bf5",
  bond400:    "#c0aaf8",
  bond300:    "#d8cbfb",
  rift500:    "#6b7a9a",
  bone50:     "#fdf4f1",
  bone100:    "#f8eae5",
  bone300:    "#dcc6c6",
  bone500:    "#a98a92",
  void950:    "#0d0710",
  void900:    "#130a18",
  void800:    "#1e1026",
};

// ── Moral circle stages ───────────────────────────────────────────────────────
// 8 rings: innermost warm (love) → outermost cool violet (bond)
const STAGES = [
  { id: "self",    en: "Self",                zh: "自我",       color: HEX.love500,   rFrac: 0.075 },
  { id: "kin",     en: "Kin",                 zh: "血亲",       color: HEX.love400,   rFrac: 0.155 },
  { id: "tribe",   en: "Tribe / in-group",    zh: "部落/内群",  color: HEX.warmth500, rFrac: 0.248 },
  { id: "nation",  en: "Nation & believers",  zh: "民族/信众",  color: HEX.warmth400, rFrac: 0.348 },
  { id: "human",   en: "All humanity",        zh: "全人类",     color: HEX.trust500,  rFrac: 0.455 },
  { id: "animal",  en: "Sentient animals",    zh: "有情动物",   color: HEX.trust400,  rFrac: 0.565 },
  { id: "future",  en: "Future generations",  zh: "未来世代",   color: HEX.bond500,   rFrac: 0.668 },
  { id: "minds",   en: "All conscious minds", zh: "一切意识",   color: HEX.bond300,   rFrac: 0.770 },
] as const;

// How far each tradition's circle reaches (ring index 0-7, inclusive end)
// and whether it is "graded" (fading) or "flat" (uniform brightness)
const TRADITION_REACH: Record<string, { end: number; graded: boolean }> = {
  confucian:    { end: 4, graded: true  },   // all humanity, but graded outward
  mohist:       { end: 4, graded: false },   // all humanity, flat/equal
  buddhist:     { end: 5, graded: false },   // all sentient beings
  christian:    { end: 4, graded: false },   // all humanity, unconditional
  stoic:        { end: 4, graded: true  },   // cosmopolitan, concentric
  humanitarian: { end: 4, graded: false },   // species-wide dignity
};

// ── SVG layout constants ──────────────────────────────────────────────────────
const VB = 340;       // viewBox size (square)
const CX = VB / 2;   // center x
const CY = VB / 2;   // center y
const MAX_R = 130;    // outermost ring radius

function hexAlpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function CompassionCircle() {
  const { lang } = useLang();
  const uid = useId();
  const [activeTradId, setActiveTradId] = useState<string>("buddhist");
  const [prevTradId, setPrevTradId]     = useState<string | null>(null);
  const [animProg, setAnimProg]         = useState<number>(1);
  const rafRef                          = useRef<number | null>(null);
  const startRef                        = useRef<number | null>(null);

  // Animate the highlight extent when switching traditions
  const selectTradition = useCallback((id: string) => {
    if (id === activeTradId) return;
    setPrevTradId(activeTradId);
    setActiveTradId(id);
    setAnimProg(0);
    startRef.current = null;

    const ANIM_MS = 500;
    function step(now: number) {
      if (startRef.current === null) startRef.current = now;
      const p = Math.min((now - startRef.current) / ANIM_MS, 1);
      // ease-out cubic
      const e = 1 - Math.pow(1 - p, 3);
      setAnimProg(e);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setPrevTradId(null);
      }
    }
    rafRef.current = requestAnimationFrame(step);
  }, [activeTradId]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const activeTrad = TRADITIONS.find((t) => t.id === activeTradId)!;
  const reach      = TRADITION_REACH[activeTradId];

  // Breathing animation: pulsing scale for rings
  const breathRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full select-none" ref={breathRef}>
      {/* Header caption */}
      <p className="label-mono text-[0.62rem] tracking-widest text-rift-500 mb-4">
        <T v={{
          en: "moral progress = the widening set of beings whose suffering counts",
          zh: "道德进步 = 「其苦难算数」的存在集合的扩大",
        }} />
      </p>

      {/* Main layout: circle + info panel */}
      <div className="flex flex-col md:flex-row gap-6 items-start">

        {/* ── SVG Circle ───────────────────────────────────────────────────── */}
        <div className="flex-shrink-0 w-full md:w-auto mx-auto md:mx-0"
             style={{ maxWidth: 340 }}>
          <svg
            viewBox={`0 0 ${VB} ${VB}`}
            preserveAspectRatio="xMidYMid meet"
            style={{ width: "100%", display: "block" }}
            role="img"
            aria-label={t({ en: "Expanding moral circle", zh: "扩展的道德之圆" }, lang)}
          >
            <defs>
              {/* Subtle void background radial gradient */}
              <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor={HEX.void800} stopOpacity="0.8" />
                <stop offset="100%" stopColor={HEX.void950} stopOpacity="1"   />
              </radialGradient>

              {/* Glow filter */}
              <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Soft glow filter for active rings */}
              <filter id={`${uid}-softglow`} x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Background circle */}
            <circle cx={CX} cy={CY} r={MAX_R + 28}
              fill={`url(#${uid}-bg)`} />

            {/* Rings — drawn outer to inner so labels are above fills */}
            {[...STAGES].reverse().map((stage, revIdx) => {
              const stageIdx = STAGES.length - 1 - revIdx;
              const r = stage.rFrac * MAX_R * (1 / STAGES[STAGES.length-1].rFrac);
              // Clamp to actual radius
              const radius = stage.rFrac * MAX_R / STAGES[STAGES.length-1].rFrac;

              const isHighlighted = stageIdx <= reach.end;
              const gradientAlpha = reach.graded
                ? 0.18 + 0.54 * (1 - stageIdx / reach.end) // fade outward for graded
                : 0.36; // flat brightness for universal

              // Animate alpha based on whether newly highlighted
              const fillAlpha = isHighlighted
                ? gradientAlpha * (prevTradId !== null ? animProg : 1)
                : 0.045;
              const strokeAlpha = isHighlighted
                ? (reach.graded ? 0.55 + 0.35 * (1 - stageIdx / reach.end) : 0.65) * animProg
                : 0.12;

              // Use a per-ring actual radius
              const rActual = stage.rFrac * MAX_R / STAGES[STAGES.length-1].rFrac;

              return (
                <g key={stage.id}>
                  {/* Fill annulus (gap ring) — just circle minus inner, drawn outer→inner so inner covers */}
                  <circle
                    cx={CX} cy={CY}
                    r={rActual}
                    fill={hexAlpha(stage.color, fillAlpha)}
                    stroke={hexAlpha(stage.color, strokeAlpha)}
                    strokeWidth={isHighlighted ? 1.4 : 0.8}
                    style={{ transition: "fill 0.5s, stroke 0.5s" }}
                    filter={isHighlighted && !reach.graded ? `url(#${uid}-softglow)` : undefined}
                  />
                </g>
              );
            })}

            {/* White fill over center to create annulus effect for inner rings */}
            {/* Redraw with void fill from inside so we see only ring edges */}
            {STAGES.slice(0, -1).map((stage, i) => {
              const nextStage = STAGES[i + 1];
              // The gap between this ring's inner edge and next ring
              // Actually just redraw the inside with a void to punch out
              const r = stage.rFrac * MAX_R / STAGES[STAGES.length-1].rFrac;
              return (
                <circle
                  key={`void-${stage.id}`}
                  cx={CX} cy={CY}
                  r={r * 0.88}
                  fill={`url(#${uid}-bg)`}
                  style={{ pointerEvents: "none" }}
                />
              );
            })}

            {/* Breathing ring effect: outermost pulsing circle */}
            <circle
              cx={CX} cy={CY}
              r={MAX_R + 8}
              fill="none"
              stroke={hexAlpha(HEX.bond300, 0.08)}
              strokeWidth="1"
              className="breathe-soft"
            />
            <circle
              cx={CX} cy={CY}
              r={MAX_R + 16}
              fill="none"
              stroke={hexAlpha(HEX.bond500, 0.05)}
              strokeWidth="1"
              className="breathe"
            />

            {/* Ring labels — radial text at midpoint of each ring */}
            {STAGES.map((stage, i) => {
              const prevR = i === 0 ? 0 : STAGES[i-1].rFrac * MAX_R / STAGES[STAGES.length-1].rFrac;
              const thisR = stage.rFrac * MAX_R / STAGES[STAGES.length-1].rFrac;
              const midR  = (prevR + thisR) / 2;
              const isHighlighted = i <= reach.end;
              const textAlpha = isHighlighted ? 0.85 : 0.3;

              // Position label at 30° from horizontal (upper-right arc)
              const angle = -Math.PI / 3;
              const lx = CX + midR * Math.cos(angle);
              const ly = CY + midR * Math.sin(angle);

              const label = lang === "zh" ? stage.zh : stage.en;
              const isLong = label.length > 12;

              return (
                <text
                  key={stage.id}
                  x={lx} y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={isLong ? 5.5 : 6.5}
                  fontFamily="'IBM Plex Mono', monospace"
                  fill={hexAlpha(stage.color, textAlpha)}
                  style={{ transition: "fill 0.4s", pointerEvents: "none" }}
                >
                  {label}
                </text>
              );
            })}

            {/* Center self dot with heartbeat */}
            <circle
              cx={CX} cy={CY} r={5}
              fill={HEX.love500}
              fillOpacity="0.9"
              className="heartbeat"
              filter={`url(#${uid}-glow)`}
            />

            {/* Active tradition reach boundary: glowing arc at the edge */}
            <circle
              cx={CX} cy={CY}
              r={(STAGES[reach.end].rFrac * MAX_R / STAGES[STAGES.length-1].rFrac) + 2}
              fill="none"
              stroke={hexAlpha(STAGES[reach.end].color, 0.5 * animProg)}
              strokeWidth="1.8"
              strokeDasharray="6 4"
              className="flow"
              style={{ transition: "r 0.5s, stroke 0.5s" }}
            />
          </svg>
        </div>

        {/* ── Right panel: tradition info ───────────────────────────────────── */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Tradition chip row */}
          <div className="flex flex-wrap gap-2">
            {TRADITIONS.map((trad) => {
              const isActive = trad.id === activeTradId;
              return (
                <button
                  key={trad.id}
                  onClick={() => selectTradition(trad.id)}
                  aria-pressed={isActive}
                  className={[
                    "label-mono text-[0.65rem] px-3 py-1.5 rounded-full transition-all duration-300",
                    "border",
                    isActive
                      ? "border-love-400/60 bg-love-500/15 text-love-300 shadow-[0_0_12px_rgba(255,93,125,0.2)]"
                      : "border-rift-500/30 bg-void-900/60 text-bone-500 hover:border-bone-300/30 hover:text-bone-300",
                  ].join(" ")}
                >
                  <span className={lang === "zh" ? "zh" : ""}>{trad.label[lang]}</span>
                </button>
              );
            })}
          </div>

          {/* Active tradition detail panel */}
          <div
            className="card rounded-xl p-5 space-y-3"
            style={{
              background: "rgba(19,10,24,0.75)",
              border: "1px solid rgba(255,93,125,0.14)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Term */}
            <div className="flex items-baseline gap-3 flex-wrap">
              <span
                className="display text-2xl love-text"
                key={`term-${activeTradId}-${lang}`}
              >
                {activeTrad.term[lang]}
              </span>
              <span
                className={`label-mono text-[0.6rem] text-bone-500/50 uppercase tracking-widest ${lang === "zh" ? "zh" : ""}`}
                key={`label-${activeTradId}-${lang}`}
              >
                {activeTrad.label[lang]}
              </span>
            </div>

            {/* Visual reach indicator */}
            <div className="flex items-center gap-2">
              <span className="label-mono text-[0.58rem] text-rift-500 shrink-0">
                <T v={{ en: "circle reaches", zh: "圆达至" }} />
              </span>
              <div className="flex gap-1 items-center">
                {STAGES.map((stage, i) => {
                  const filled = i <= reach.end;
                  return (
                    <div
                      key={stage.id}
                      style={{
                        width: 8 + i * 1.5,
                        height: 8 + i * 1.5,
                        borderRadius: "50%",
                        background: filled ? hexAlpha(stage.color, reach.graded ? 0.9 - i * 0.08 : 0.8) : "transparent",
                        border: `1px solid ${hexAlpha(stage.color, filled ? 0.6 : 0.15)}`,
                        transition: "all 0.4s",
                        flexShrink: 0,
                      }}
                    />
                  );
                })}
              </div>
              <span
                className={`label-mono text-[0.58rem] lang-fade ${lang === "zh" ? "zh" : ""}`}
                key={`end-${activeTradId}-${lang}`}
                style={{ color: STAGES[reach.end].color }}
              >
                {STAGES[reach.end][lang === "zh" ? "zh" : "en"]}
              </span>
            </div>

            {/* Scope badge: graded vs flat */}
            <div className="flex items-center gap-2">
              <span className="label-mono text-[0.58rem] text-rift-500 shrink-0">
                <T v={{ en: "structure", zh: "结构" }} />
              </span>
              <span
                className="label-mono text-[0.62rem] px-2 py-0.5 rounded-full"
                style={{
                  background: reach.graded
                    ? hexAlpha(HEX.warmth500, 0.15)
                    : hexAlpha(HEX.trust500, 0.15),
                  color: reach.graded ? HEX.warmth400 : HEX.trust400,
                  border: `1px solid ${reach.graded ? hexAlpha(HEX.warmth500, 0.35) : hexAlpha(HEX.trust500, 0.35)}`,
                }}
              >
                <T v={reach.graded
                  ? { en: "graded / concentric", zh: "差等 / 同心圆" }
                  : { en: "flat / universal",   zh: "均等 / 普遍" }
                } />
              </span>
            </div>

            {/* Claim */}
            <div>
              <p className="label-mono text-[0.58rem] text-rift-500 mb-1 uppercase tracking-widest">
                <T v={{ en: "claim", zh: "主张" }} />
              </p>
              <p
                className={`font-serif text-sm leading-relaxed text-bone-100 lang-fade ${lang === "zh" ? "zh" : ""}`}
                key={`claim-${activeTradId}-${lang}`}
              >
                {activeTrad.claim[lang]}
              </p>
            </div>

            {/* Scope */}
            <div>
              <p className="label-mono text-[0.58rem] text-rift-500 mb-1 uppercase tracking-widest">
                <T v={{ en: "scope", zh: "范围" }} />
              </p>
              <p
                className={`font-serif text-xs leading-relaxed text-bone-300 lang-fade ${lang === "zh" ? "zh" : ""}`}
                key={`scope-${activeTradId}-${lang}`}
              >
                {activeTrad.scope[lang]}
              </p>
            </div>
          </div>

          {/* Rule */}
          <div className="rule-warm" />

          {/* Footer note */}
          <p className="label-mono text-[0.6rem] text-bone-500/50">
            <T v={{
              en: "Each tradition draws the circle at a different edge — and disagrees sharply on why.",
              zh: "每一传统在不同的边缘划出圆——并在「为何」上尖锐地分歧。",
            }} />
          </p>
        </div>
      </div>
    </div>
  );
}
