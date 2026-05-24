"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang, T, t } from "./lang";
import { EPOCHS, MODEL_AXES, type Epoch, type ModelAxis } from "./content";

/* ── Raw hex palette ─────────────────────────────────────────────── */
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
  rift500: "#6b7a9a",
  rift400: "#8a97b2",
  rift300: "#aab4c9",
  bone50: "#fdf4f1",
  bone100: "#f8eae5",
  bone300: "#dcc6c6",
  bone500: "#a98a92",
  void950: "#0d0710",
  void900: "#150a14",
  void800: "#1f0f1c",
  void700: "#2c1628",
  void600: "#3b2037",
  void500: "#4d2c47",
};

const AXIS_COLORS = [
  C.love400,
  C.warmth400,
  C.bond400,
  C.trust400,
  C.warmth500,
  C.bond500,
  C.love300,
];

/* Epoch palette — a warm gradient across the 8 epochs */
const EPOCH_COLORS = [
  "#ff9a72", // biology  — warm peach
  "#ffb1c2", // family   — rose
  "#f6b352", // society  — amber
  "#fac97c", // religion — gold
  "#6fdcc3", // civ      — jade
  "#c0aaf8", // digital  — violet
  "#a98bf5", // ai       — deep violet
  "#ff85a0", // planetary — love
];

/* ── Lerp / easing helpers ───────────────────────────────────────── */
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

/* ── Mean score ──────────────────────────────────────────────────── */
function score(values: number[]) {
  return Math.round(values.reduce((s, v) => s + v, 0) / values.length);
}

/* ── Sparkline path helper ───────────────────────────────────────── */
function sparklinePath(scores: number[], width: number, height: number) {
  const n = scores.length;
  const min = Math.min(...scores) - 5;
  const max = Math.max(...scores) + 5;
  const range = max - min || 1;
  const pts = scores.map((s, i) => {
    const x = (i / (n - 1)) * width;
    const y = height - ((s - min) / range) * height;
    return { x, y };
  });
  // Smooth cubic bezier through points
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cpx = (prev.x + curr.x) / 2;
    d += ` C ${cpx.toFixed(1)} ${prev.y.toFixed(1)} ${cpx.toFixed(1)} ${curr.y.toFixed(1)} ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }
  return { path: d, pts };
}

/* ══════════════════════════════════════════════════════════════════ */
export default function RecursiveLoveEngine() {
  const { lang } = useLang();

  /* Active epoch + play state */
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const playTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* Animated bar values */
  const fromValsRef = useRef<number[]>(EPOCHS[0].values.slice());
  const toValsRef = useRef<number[]>(EPOCHS[0].values.slice());
  const displayValsRef = useRef<number[]>(EPOCHS[0].values.slice());
  const animRafRef = useRef<number | null>(null);
  const [renderKey, setRenderKey] = useState(0);

  /* Trigger morph when active epoch changes */
  useEffect(() => {
    const target = EPOCHS[activeIdx].values;
    fromValsRef.current = displayValsRef.current.slice();
    toValsRef.current = target.slice();
    const DURATION = 700;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const p = Math.min(elapsed / DURATION, 1);
      const te = easeInOut(p);
      displayValsRef.current = fromValsRef.current.map((from, i) =>
        lerp(from, toValsRef.current[i], te)
      );
      setRenderKey((k) => k + 1);
      if (p < 1) {
        animRafRef.current = requestAnimationFrame(tick);
      }
    }
    if (animRafRef.current !== null) cancelAnimationFrame(animRafRef.current);
    animRafRef.current = requestAnimationFrame(tick);
    return () => {
      if (animRafRef.current !== null) cancelAnimationFrame(animRafRef.current);
    };
  }, [activeIdx]);

  /* Auto-advance */
  useEffect(() => {
    if (playing) {
      playTimerRef.current = setInterval(() => {
        setActiveIdx((prev) => (prev + 1) % EPOCHS.length);
      }, 1600);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [playing]);

  /* Cleanup on unmount */
  useEffect(() => {
    return () => {
      if (animRafRef.current !== null) cancelAnimationFrame(animRafRef.current);
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, []);

  const epoch = EPOCHS[activeIdx];
  const vals = displayValsRef.current;
  const epochScore = Math.round(vals.reduce((s, v) => s + v, 0) / vals.length);
  const epochColor = EPOCH_COLORS[activeIdx];
  const allScores = EPOCHS.map((e) => score(e.values));

  /* Sparkline geometry */
  const sparkW = 320;
  const sparkH = 42;
  const { path: sparkPath, pts: sparkPts } = sparklinePath(allScores, sparkW, sparkH);

  return (
    <div className="flex flex-col items-center gap-6 px-2 py-4 w-full">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="text-center space-y-1">
        <p className="label-mono text-warmth-400 text-xs tracking-widest uppercase">
          <T v={{ en: "8-Epoch Simulation", zh: "八纪元模拟" }} />
        </p>
        <h2 className="display text-2xl md:text-3xl text-bone-50 leading-tight">
          <T v={{ en: "Recursive Love Engine", zh: "递归之爱引擎" }} />
        </h2>
        <p className="text-bone-500 text-sm max-w-md mx-auto font-serif">
          <T
            v={{
              en: "The same seven forces, recursing forward across eight scales of mind.",
              zh: "同一七种力量，在八个心智尺度上向前递归。",
            }}
          />
        </p>
      </div>

      {/* ── Epoch spine / stepper ──────────────────────────────── */}
      <div className="w-full max-w-2xl">
        {/* Desktop: horizontal scroll stepper */}
        <div className="relative flex items-center justify-between gap-0 overflow-x-auto pb-2 px-1 scrollbar-hide">
          {/* Connecting flow line */}
          <div
            className="absolute top-5 left-8 right-8 h-px pointer-events-none"
            style={{
              background: `linear-gradient(to right, ${C.love500}33, ${C.warmth500}66, ${C.bond400}33)`,
            }}
          />
          {/* Animated segment up to activeIdx */}
          <div
            className="absolute top-5 left-8 h-px pointer-events-none transition-all duration-700"
            style={{
              background: `linear-gradient(to right, ${C.love400}cc, ${epochColor}bb)`,
              width: `calc(${(activeIdx / (EPOCHS.length - 1)) * 100}% - 2rem)`,
              boxShadow: `0 0 6px 1px ${epochColor}44`,
            }}
          />

          {EPOCHS.map((ep, i) => {
            const active = i === activeIdx;
            const past = i < activeIdx;
            const epColor = EPOCH_COLORS[i];
            return (
              <button
                key={ep.id}
                onClick={() => {
                  setActiveIdx(i);
                  setPlaying(false);
                }}
                title={ep.label[lang]}
                className="relative flex flex-col items-center gap-1.5 flex-shrink-0 z-10"
                style={{ minWidth: 52, padding: "0 4px" }}
              >
                {/* Node circle */}
                <div
                  className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300"
                  style={{
                    borderColor: active ? epColor : past ? `${epColor}66` : C.void600,
                    background: active
                      ? `radial-gradient(circle at 40% 40%, ${epColor}44, ${epColor}18)`
                      : past
                      ? `${epColor}18`
                      : C.void800,
                    boxShadow: active ? `0 0 18px -2px ${epColor}66` : "none",
                    transform: active ? "scale(1.15)" : "scale(1)",
                  }}
                >
                  <span
                    className="font-mono text-[0.6rem] font-bold"
                    style={{ color: active ? epColor : past ? `${epColor}99` : C.rift400 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                {/* Label below node */}
                <span
                  className={`text-center leading-tight ${lang === "zh" ? "zh" : ""} lang-fade`}
                  style={{
                    fontSize: lang === "zh" ? "0.6rem" : "0.58rem",
                    color: active ? epColor : past ? C.bone300 : C.rift400,
                    fontFamily: lang === "zh"
                      ? "Noto Serif SC, serif"
                      : "Fraunces, ui-serif, serif",
                    maxWidth: 52,
                    transition: "color 0.3s",
                  }}
                >
                  <span key={lang}>{ep.label[lang]}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Play / Pause controls ──────────────────────────────── */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-200 text-xs font-mono"
          style={{
            borderColor: playing ? C.love500 : C.void600,
            background: playing ? `${C.love500}18` : C.void800,
            color: playing ? C.love300 : C.bone500,
            boxShadow: playing ? `0 0 14px -4px ${C.love500}44` : "none",
          }}
        >
          {playing ? (
            <>
              <PauseIcon />
              <T v={{ en: "Pause", zh: "暂停" }} />
            </>
          ) : (
            <>
              <PlayIcon />
              <T v={{ en: "Play", zh: "播放" }} />
            </>
          )}
        </button>
        <span className="text-bone-500 text-xs font-mono">
          {activeIdx + 1} / {EPOCHS.length}
        </span>
        <button
          onClick={() => {
            setPlaying(false);
            setActiveIdx(0);
          }}
          className="text-xs font-mono text-rift-400 hover:text-bone-300 transition-colors px-2 py-1 rounded border border-void-600 hover:border-void-500"
        >
          ↺
        </button>
      </div>

      {/* ── Main active epoch card ─────────────────────────────── */}
      <div
        className="w-full max-w-2xl rounded-2xl overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${C.void800}f0, ${C.void700}cc)`,
          border: `1px solid ${epochColor}28`,
          boxShadow: `0 0 40px -12px ${epochColor}44, inset 0 1px 0 ${epochColor}18`,
        }}
      >
        {/* Card header */}
        <div
          className="px-6 py-4 border-b flex items-start justify-between gap-4"
          style={{ borderColor: `${epochColor}18` }}
        >
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full breathe-soft"
                style={{ background: epochColor, boxShadow: `0 0 6px 2px ${epochColor}66` }}
              />
              <span className="label-mono text-xs" style={{ color: epochColor }}>
                <span key={lang} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                  {epoch.scale[lang]}
                </span>
              </span>
            </div>
            <h3
              className="display text-xl md:text-2xl"
              style={{ color: C.bone50 }}
            >
              <span key={lang} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                {epoch.label[lang]}
              </span>
            </h3>
          </div>
          {/* Epoch score badge */}
          <div
            className="flex-shrink-0 w-14 h-14 rounded-full border-2 grid place-items-center"
            style={{
              borderColor: epochColor,
              background: `${epochColor}14`,
            }}
          >
            <span className="font-mono text-lg font-bold" style={{ color: epochColor }}>
              {epochScore}
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="px-6 py-5 grid md:grid-cols-2 gap-6">
          {/* Left: text content */}
          <div className="space-y-4">
            {/* Summary */}
            <div>
              <p className="label-mono text-xs text-bone-500 mb-1.5">
                <T v={{ en: "Summary", zh: "概述" }} />
              </p>
              <p
                className={`text-bone-300 text-sm leading-relaxed font-serif ${lang === "zh" ? "zh" : ""}`}
              >
                <span key={lang} className="lang-fade">{epoch.summary[lang]}</span>
              </p>
            </div>

            {/* Carrier */}
            <div>
              <p className="label-mono text-xs text-bone-500 mb-1.5">
                <T v={{ en: "Carrier", zh: "载体" }} />
              </p>
              <p
                className={`text-sm font-mono ${lang === "zh" ? "zh" : ""}`}
                style={{ color: epochColor }}
              >
                <span key={lang} className="lang-fade">{epoch.carrier[lang]}</span>
              </p>
            </div>

            {/* Risk */}
            <div
              className="rounded-xl px-4 py-3"
              style={{
                background: `linear-gradient(135deg, ${C.rift500}14, ${C.love500}0a)`,
                border: `1px solid ${C.rift500}28`,
              }}
            >
              <p className="label-mono text-xs mb-1.5" style={{ color: C.rift300 }}>
                <T v={{ en: "Risk", zh: "风险" }} />
              </p>
              <p
                className={`text-sm leading-snug font-serif ${lang === "zh" ? "zh" : ""}`}
                style={{ color: C.rift300 }}
              >
                <span key={lang} className="lang-fade">{epoch.risk[lang]}</span>
              </p>
            </div>
          </div>

          {/* Right: 7 animated bars */}
          <div className="space-y-2.5">
            <p className="label-mono text-xs text-bone-500 mb-3">
              <T v={{ en: "7-Force Profile", zh: "七力剖面" }} />
            </p>
            {MODEL_AXES.map((axis, i) => {
              const pct = Math.round(vals[i]);
              const axColor = AXIS_COLORS[i];
              return (
                <div key={axis.id} className="space-y-0.5">
                  <div className="flex justify-between items-center">
                    <span
                      className={`text-xs ${lang === "zh" ? "zh" : ""}`}
                      style={{
                        color: C.bone300,
                        fontFamily: lang === "zh"
                          ? "Noto Serif SC, serif"
                          : "IBM Plex Mono, monospace",
                        fontSize: "0.68rem",
                      }}
                    >
                      <span key={lang} className="lang-fade">
                        {axis.short[lang]}
                      </span>
                    </span>
                    <span className="font-mono text-xs" style={{ color: axColor }}>
                      {pct}
                    </span>
                  </div>
                  <div className="relative h-1.5 rounded-full bg-void-700 overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(to right, ${axColor}99, ${axColor})`,
                        boxShadow: `0 0 6px 1px ${axColor}44`,
                        transition: "width 0.05s linear",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Sparkline: compassion score across all 8 epochs ────── */}
      <div
        className="w-full max-w-2xl rounded-2xl px-5 py-5"
        style={{
          background: `linear-gradient(135deg, ${C.void800}cc, ${C.void700}88)`,
          border: `1px solid ${C.void600}`,
        }}
      >
        <p className="label-mono text-xs text-bone-500 mb-4">
          <T v={{ en: "Compassion Score Trajectory", zh: "慈悲分数轨迹" }} />
        </p>
        <div className="relative w-full overflow-hidden" style={{ height: sparkH + 32 }}>
          <svg
            width="100%"
            height={sparkH + 32}
            viewBox={`0 0 ${sparkW} ${sparkH + 32}`}
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="spark-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                {EPOCHS.map((_, i) => (
                  <stop
                    key={i}
                    offset={`${(i / (EPOCHS.length - 1)) * 100}%`}
                    stopColor={EPOCH_COLORS[i]}
                    stopOpacity="0.8"
                  />
                ))}
              </linearGradient>
              <linearGradient id="spark-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={C.love400} stopOpacity="0.25" />
                <stop offset="100%" stopColor={C.love400} stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Area fill */}
            <path
              d={sparkPath + ` L ${sparkW} ${sparkH + 4} L 0 ${sparkH + 4} Z`}
              fill="url(#spark-fill)"
            />
            {/* Line */}
            <path
              d={sparkPath}
              fill="none"
              stroke="url(#spark-grad)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Epoch dots */}
            {sparkPts.map((p, i) => {
              const active = i === activeIdx;
              const epColor = EPOCH_COLORS[i];
              return (
                <g key={i}>
                  {active && (
                    <circle cx={p.x} cy={p.y} r={10} fill={epColor} opacity={0.12} />
                  )}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={active ? 5 : 3.5}
                    fill={epColor}
                    opacity={active ? 1 : 0.6}
                    style={{ transition: "r 0.3s" }}
                  />
                  {/* Score label above dot */}
                  <text
                    x={p.x}
                    y={p.y - 8}
                    fill={active ? epColor : C.bone500}
                    fontSize={active ? 9 : 7.5}
                    fontFamily="IBM Plex Mono, monospace"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontWeight={active ? "700" : "400"}
                    style={{ transition: "font-size 0.3s" }}
                  >
                    {allScores[i]}
                  </text>
                  {/* Epoch label below x-axis */}
                  <text
                    x={p.x}
                    y={sparkH + 22}
                    fill={active ? epColor : C.rift500}
                    fontSize={lang === "zh" ? 7 : 6.5}
                    fontFamily={lang === "zh" ? "Noto Serif SC, serif" : "Fraunces, ui-serif, serif"}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontWeight={active ? "700" : "400"}
                    style={{ transition: "fill 0.3s" }}
                  >
                    {EPOCHS[i].label[lang].slice(0, lang === "zh" ? 2 : 5)}
                  </text>
                </g>
              );
            })}

            {/* Active epoch vertical indicator */}
            {sparkPts[activeIdx] && (
              <line
                x1={sparkPts[activeIdx].x}
                y1={0}
                x2={sparkPts[activeIdx].x}
                y2={sparkH}
                stroke={epochColor}
                strokeWidth={1}
                strokeDasharray="3 4"
                opacity={0.4}
              />
            )}
          </svg>
        </div>
        <p className="text-bone-500 text-xs font-serif mt-2 text-center">
          <T
            v={{
              en: "Score dips at society & digital epochs; rises at religion and planetary scales.",
              zh: "分数在社会与数字纪元低落；在宗教与行星尺度上升。",
            }}
          />
        </p>
      </div>

      {/* ── Epoch mini-grid: all 8 at a glance ─────────────────── */}
      <div className="w-full max-w-2xl">
        <p className="label-mono text-xs text-bone-500 mb-3 text-center">
          <T v={{ en: "All Eight Epochs", zh: "全部八纪元" }} />
        </p>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {EPOCHS.map((ep, i) => {
            const active = i === activeIdx;
            const epColor = EPOCH_COLORS[i];
            const sc = allScores[i];
            return (
              <button
                key={ep.id}
                onClick={() => {
                  setActiveIdx(i);
                  setPlaying(false);
                }}
                className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl border transition-all duration-200"
                style={{
                  borderColor: active ? epColor : C.void600,
                  background: active ? `${epColor}14` : C.void800,
                  boxShadow: active ? `0 0 14px -4px ${epColor}55` : "none",
                }}
              >
                {/* Mini score arc (SVG) */}
                <MiniArc score={sc} color={epColor} active={active} />
                <span
                  className={`text-center leading-tight ${lang === "zh" ? "zh" : ""}`}
                  style={{
                    fontSize: lang === "zh" ? "0.58rem" : "0.55rem",
                    color: active ? epColor : C.bone500,
                    fontFamily: lang === "zh"
                      ? "Noto Serif SC, serif"
                      : "Fraunces, ui-serif, serif",
                    transition: "color 0.3s",
                  }}
                >
                  <span key={lang} className="lang-fade">
                    {ep.label[lang]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Mini arc score badge ─────────────────────────────────────────── */
function MiniArc({ score, color, active }: { score: number; color: string; active: boolean }) {
  const r = 13;
  const circ = 2 * Math.PI * r;
  const pct = score / 100;
  return (
    <svg width={34} height={34} viewBox="0 0 34 34">
      <circle cx={17} cy={17} r={r} fill="none" stroke={`${color}22`} strokeWidth={3} />
      <circle
        cx={17}
        cy={17}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeDasharray={`${circ * pct} ${circ * (1 - pct)}`}
        strokeDashoffset={circ * 0.25}
        strokeLinecap="round"
        opacity={active ? 1 : 0.55}
        style={{ transition: "stroke-dasharray 0.6s" }}
      />
      <text
        x={17}
        y={17}
        fill={active ? color : `${color}cc`}
        fontSize={8}
        fontFamily="IBM Plex Mono, monospace"
        textAnchor="middle"
        dominantBaseline="middle"
        fontWeight="700"
      >
        {score}
      </text>
    </svg>
  );
}

/* ── Icon components ─────────────────────────────────────────────── */
function PlayIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 14 14" fill="currentColor">
      <polygon points="3,2 12,7 3,12" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 14 14" fill="currentColor">
      <rect x="2" y="2" width="4" height="10" rx="1" />
      <rect x="8" y="2" width="4" height="10" rx="1" />
    </svg>
  );
}
