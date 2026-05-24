"use client";

import { useState, useEffect, useRef, useId } from "react";
import { SACRIFICES, Sacrifice } from "./content";
import { useLang, T, t } from "./lang";

// ── Palette ──────────────────────────────────────────────────────────────────
const HEX = {
  love500:   "#ff5d7d",
  love400:   "#ff85a0",
  love300:   "#ffb1c2",
  warmth500: "#f6b352",
  warmth400: "#fac97c",
  warmth300: "#ffe1ab",
  trust500:  "#3fceac",
  trust400:  "#6fdcc3",
  bond500:   "#a98bf5",
  bond400:   "#c0aaf8",
  rift500:   "#6b7a9a",
  bone50:    "#fdf4f1",
  bone100:   "#f8eae5",
  bone300:   "#dcc6c6",
  bone500:   "#a98a92",
  void950:   "#0d0710",
  void900:   "#130a18",
  void800:   "#1e1026",
};

function hexAlpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

// ── Per-archetype accent colors ───────────────────────────────────────────────
const ARCHETYPE_COLORS: Record<string, { main: string; soft: string; glow: string }> = {
  parent:    { main: HEX.love500,   soft: HEX.love300,   glow: hexAlpha(HEX.love500,   0.28) },
  rescuer:   { main: HEX.warmth500, soft: HEX.warmth300, glow: hexAlpha(HEX.warmth500, 0.28) },
  forgiver:  { main: HEX.trust500,  soft: HEX.trust400,  glow: hexAlpha(HEX.trust500,  0.28) },
  caregiver: { main: HEX.bond500,   soft: HEX.bond400,   glow: hexAlpha(HEX.bond500,   0.28) },
  martyr:    { main: HEX.love400,   soft: HEX.warmth400, glow: hexAlpha(HEX.love400,   0.28) },
};

// Stage metadata (presentational labels only)
const STAGE_META = [
  { key: "drive",   enLabel: "Drive",   zhLabel: "冲动", enSub: "the impulse",        zhSub: "内驱之力" },
  { key: "cost",    enLabel: "Cost",    zhLabel: "代价", enSub: "what is spent",      zhSub: "所耗之物" },
  { key: "meaning", enLabel: "Meaning", zhLabel: "意义", enSub: "what is gained",     zhSub: "所得之物" },
] as const;

// ── Self-merging SVG: one circle expanding into two overlapping circles ───────
// Renders in a small fixed box; `meaningLevel` 0.0 → 1.0 drives the overlap
function SelfMergeSVG({ color, meaningLevel }: { color: string; meaningLevel: number }) {
  const uid = useId();
  const W = 90;
  const H = 54;
  const r = 18;
  // Self circle center stays left; other circle starts hidden and moves left
  const selfCx  = W * 0.36;
  const otherCx = selfCx + r * 2.2 * (1 - meaningLevel * 0.72); // moves toward self
  const cy = H / 2;

  const alpha1 = 0.55 + 0.35 * meaningLevel;
  const alpha2 = 0.15 + 0.75 * meaningLevel;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: W, height: H, flexShrink: 0, overflow: "visible" }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-self`} cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor={color} stopOpacity={`${(alpha1 * 0.9).toFixed(2)}`} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-other`} cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor={color} stopOpacity={`${(alpha2 * 0.9).toFixed(2)}`} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-glow`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Other (beloved) circle — fades in as meaning rises */}
      <circle
        cx={otherCx} cy={cy} r={r + meaningLevel * 5}
        fill={`url(#${uid}-other)`}
        stroke={hexAlpha(color, 0.25 * alpha2)}
        strokeWidth="0.8"
        style={{ transition: "all 0.6s ease-out" }}
      />
      <circle
        cx={otherCx} cy={cy} r={r * 0.45 + meaningLevel * 3}
        fill={hexAlpha(color, 0.35 * alpha2)}
        style={{ transition: "all 0.6s ease-out" }}
        filter={`url(#${uid}-glow)`}
      />

      {/* Self circle */}
      <circle
        cx={selfCx} cy={cy} r={r}
        fill={`url(#${uid}-self)`}
        stroke={hexAlpha(color, 0.4)}
        strokeWidth="1"
      />
      <circle
        cx={selfCx} cy={cy} r={r * 0.45}
        fill={hexAlpha(color, 0.55)}
        filter={`url(#${uid}-glow)`}
        className="heartbeat"
      />

      {/* Tiny label: "self" */}
      <text
        x={selfCx} y={cy + r + 8}
        textAnchor="middle"
        fontSize="5.5"
        fontFamily="'IBM Plex Mono', monospace"
        fill={hexAlpha(color, 0.5)}
      >
        self
      </text>
    </svg>
  );
}

// ── Flow connector arrow between stages ──────────────────────────────────────
function FlowConnector({ color }: { color: string }) {
  return (
    <div className="flex items-center justify-center shrink-0 mx-1" aria-hidden="true">
      <svg viewBox="0 0 28 16" style={{ width: 28, height: 16, overflow: "visible" }}>
        <defs>
          <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill={hexAlpha(color, 0.6)} />
          </marker>
        </defs>
        <line
          x1="2" y1="8"
          x2="22" y2="8"
          stroke={hexAlpha(color, 0.45)}
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#arr)"
          className="flow"
        />
      </svg>
    </div>
  );
}

// ── Stage card ────────────────────────────────────────────────────────────────
interface StageCardProps {
  stageKey: "drive" | "cost" | "meaning";
  value: string;
  color: string;
  lang: "en" | "zh";
  isActive: boolean;
  stageIndex: number;
}

function StageCard({ stageKey, value, color, lang: currentLang, isActive, stageIndex }: StageCardProps) {
  const meta = STAGE_META[stageIndex];
  const label   = currentLang === "zh" ? meta.zhLabel : meta.enLabel;
  const subLine = currentLang === "zh" ? meta.zhSub   : meta.enSub;

  // Stage-specific background tint
  const bgAlpha  = isActive ? 0.18 : 0.08;
  const brdAlpha = isActive ? 0.55 : 0.15;

  return (
    <div
      className="flex-1 min-w-0 rounded-xl p-4 transition-all duration-400"
      style={{
        background: hexAlpha(color, bgAlpha),
        border: `1px solid ${hexAlpha(color, brdAlpha)}`,
        boxShadow: isActive ? `0 0 18px ${hexAlpha(color, 0.18)}` : "none",
      }}
    >
      {/* Stage eyebrow */}
      <div className="flex items-center gap-2 mb-2">
        <span
          className="label-mono text-[0.6rem] tracking-widest uppercase"
          style={{ color: hexAlpha(color, 0.8) }}
        >
          {label}
        </span>
        <span
          className="label-mono text-[0.52rem] tracking-wide"
          style={{ color: hexAlpha(color, 0.42) }}
        >
          {subLine}
        </span>
      </div>
      {/* Content */}
      <p
        className={`font-serif text-xs leading-relaxed transition-all duration-400 ${currentLang === "zh" ? "zh" : ""}`}
        style={{
          color: hexAlpha(HEX.bone100, isActive ? 0.92 : 0.45),
        }}
        key={value.slice(0, 20)}
      >
        {value}
      </p>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function SacrificeMeaning() {
  const { lang } = useLang();
  const [activeIdx, setActiveIdx]   = useState<number>(0);
  const [meaningAnim, setMeaningAnim] = useState<number>(0.85);
  const rafRef   = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const prevIdx  = useRef<number>(0);

  const activeSacrifice = SACRIFICES[activeIdx];
  const color = ARCHETYPE_COLORS[activeSacrifice.id] ?? ARCHETYPE_COLORS.parent;

  // Animate the meaning level when switching archetypes
  function selectArchetype(idx: number) {
    if (idx === activeIdx) return;
    prevIdx.current = activeIdx;
    setActiveIdx(idx);
    setMeaningAnim(0);
    startRef.current = null;

    const ANIM_MS = 600;
    function step(now: number) {
      if (startRef.current === null) startRef.current = now;
      const p = Math.min((now - startRef.current) / ANIM_MS, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setMeaningAnim(e * 0.88);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    }
    rafRef.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    // Initial animation on mount
    startRef.current = null;
    const ANIM_MS = 800;
    function step(now: number) {
      if (startRef.current === null) startRef.current = now;
      const p = Math.min((now - startRef.current) / ANIM_MS, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setMeaningAnim(e * 0.88);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    }
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="w-full select-none space-y-5">
      {/* Header caption */}
      <p className="label-mono text-[0.62rem] tracking-widest text-rift-500">
        <T v={{
          en: "love reverses the logic of self-interest",
          zh: "爱颠倒了自利的逻辑",
        }} />
      </p>

      {/* Archetype node row */}
      <div className="flex gap-2 sm:gap-3 flex-wrap">
        {SACRIFICES.map((sacrifice, i) => {
          const isActive = i === activeIdx;
          const c = ARCHETYPE_COLORS[sacrifice.id] ?? ARCHETYPE_COLORS.parent;

          return (
            <button
              key={sacrifice.id}
              onClick={() => selectArchetype(i)}
              aria-pressed={isActive}
              className="flex flex-col items-center gap-1.5 group transition-all duration-300"
              style={{ minWidth: 64 }}
            >
              {/* Node circle */}
              <div
                className="relative flex items-center justify-center rounded-full transition-all duration-400"
                style={{
                  width:  isActive ? 52 : 44,
                  height: isActive ? 52 : 44,
                  background: hexAlpha(c.main, isActive ? 0.25 : 0.1),
                  border: `1.5px solid ${hexAlpha(c.main, isActive ? 0.7 : 0.25)}`,
                  boxShadow: isActive ? `0 0 20px ${c.glow}, 0 0 6px ${c.glow}` : "none",
                }}
              >
                {/* Pulsing ring on active */}
                {isActive && (
                  <div
                    className="absolute inset-0 rounded-full node-pulse"
                    style={{
                      border: `1px solid ${hexAlpha(c.main, 0.4)}`,
                    }}
                  />
                )}
                {/* Inner glow dot */}
                <div
                  className={isActive ? "heartbeat" : ""}
                  style={{
                    width:  isActive ? 14 : 10,
                    height: isActive ? 14 : 10,
                    borderRadius: "50%",
                    background: hexAlpha(c.main, isActive ? 0.9 : 0.5),
                    boxShadow: isActive ? `0 0 10px ${c.glow}` : "none",
                    transition: "all 0.3s",
                  }}
                />
              </div>

              {/* Label */}
              <span
                className={`label-mono text-[0.6rem] text-center leading-tight transition-colors duration-300 ${lang === "zh" ? "zh" : ""}`}
                style={{
                  color: isActive ? c.main : hexAlpha(HEX.bone500, 0.6),
                  maxWidth: 72,
                }}
              >
                {sacrifice.label[lang]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Flow: Drive → Cost → Meaning */}
      <div
        className="rounded-2xl p-4 sm:p-5 transition-all duration-500"
        style={{
          background: "rgba(19,10,24,0.7)",
          border: `1px solid ${hexAlpha(color.main, 0.18)}`,
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Archetype title row */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <SelfMergeSVG color={color.main} meaningLevel={meaningAnim} />
          <div>
            <h3
              className={`display text-xl font-semibold lang-fade ${lang === "zh" ? "zh" : ""}`}
              key={`title-${activeIdx}-${lang}`}
              style={{ color: color.main }}
            >
              {activeSacrifice.label[lang]}
            </h3>
            <p className="label-mono text-[0.58rem] text-rift-500 mt-0.5">
              <T v={{ en: "archetype of sacrifice", zh: "牺牲的原型" }} />
            </p>
          </div>
        </div>

        {/* Three-stage flow */}
        <div className="flex items-stretch gap-0.5 sm:gap-1">
          {/* Drive */}
          <StageCard
            stageKey="drive"
            stageIndex={0}
            value={activeSacrifice.drive[lang]}
            color={HEX.love500}
            lang={lang}
            isActive={true}
          />

          <FlowConnector color={hexAlpha(HEX.warmth500, 0.9)} />

          {/* Cost */}
          <StageCard
            stageKey="cost"
            stageIndex={1}
            value={activeSacrifice.cost[lang]}
            color={HEX.warmth500}
            lang={lang}
            isActive={true}
          />

          <FlowConnector color={hexAlpha(HEX.trust500, 0.9)} />

          {/* Meaning */}
          <StageCard
            stageKey="meaning"
            stageIndex={2}
            value={activeSacrifice.meaning[lang]}
            color={HEX.trust500}
            lang={lang}
            isActive={true}
          />
        </div>

        {/* Self-expansion note */}
        <div className="mt-4 flex items-start gap-2">
          <div
            className="shrink-0 mt-0.5"
            style={{
              width: 6, height: 6,
              borderRadius: "50%",
              background: hexAlpha(color.main, 0.7 + 0.3 * meaningAnim),
              boxShadow: `0 0 8px ${color.glow}`,
              transition: "all 0.5s",
            }}
          />
          <p
            className="label-mono text-[0.6rem] leading-relaxed"
            style={{ color: hexAlpha(HEX.bone500, 0.55) }}
          >
            <T v={{
              en: "the boundary of the self loosens — one's own good comes to include another's",
              zh: "自我的边界松动——一己之善，开始包含另一者之善",
            }} />
          </p>
        </div>
      </div>

      {/* Meaning meter: visual bar showing self-expansion */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="label-mono text-[0.58rem] text-rift-500">
            <T v={{ en: "self contracted", zh: "自我收缩" }} />
          </span>
          <span className="label-mono text-[0.58rem]" style={{ color: hexAlpha(HEX.trust400, 0.8) }}>
            <T v={{ en: "self expanded by love", zh: "自我因爱而扩大" }} />
          </span>
        </div>
        <div
          className="relative h-2 rounded-full overflow-hidden"
          style={{ background: hexAlpha(HEX.void800, 0.9), border: `1px solid ${hexAlpha(HEX.rift500, 0.2)}` }}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full transition-all duration-700"
            style={{
              width: `${Math.round(meaningAnim * 100)}%`,
              background: `linear-gradient(90deg, ${HEX.love500}, ${HEX.warmth500}, ${HEX.trust500})`,
              boxShadow: `0 0 10px ${color.glow}`,
            }}
          />
        </div>
      </div>

      {/* Divider */}
      <div className="rule-warm" />

      {/* Footer thought */}
      <p className="label-mono text-[0.6rem] text-bone-500/45 leading-relaxed">
        <T v={{
          en: "sacrifice is the costly signal that a bond is real — and the act through which a self discovers it is larger than its own skin.",
          zh: "牺牲是「这条纽带为真」的、代价高昂的信号——也是一个自我借以发现「自己大于自己这具皮囊」的行为。",
        }} />
      </p>
    </div>
  );
}
