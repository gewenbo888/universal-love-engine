"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang, T, t } from "./lang";
import { MODEL_AXES, CIV_PROFILES, type ModelAxis, type CivProfile } from "./content";

/* ── Hex colours (raw, for canvas / inline SVG) ──────────────────── */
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
};

/* Axis ring colours — one tint per axis for glowing vertices */
const AXIS_COLORS = [
  C.love400,
  C.warmth400,
  C.bond400,
  C.trust400,
  C.warmth500,
  C.bond500,
  C.love300,
];

/* ── Smooth interpolation helper ─────────────────────────────────── */
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

/* ── Radar geometry helpers ──────────────────────────────────────── */
function polarToXY(angle: number, r: number, cx: number, cy: number) {
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
}
function axisAngle(i: number, n: number) {
  // start from top (−π/2), go clockwise
  return -Math.PI / 2 + (2 * Math.PI * i) / n;
}

const N = MODEL_AXES.length; // 7

/* ══════════════════════════════════════════════════════════════════ */
export default function CompassionModel() {
  const { lang } = useLang();

  /* selected profile index */
  const [selectedIdx, setSelectedIdx] = useState(3); // "open society"

  /* animated values (7 numbers, 0-100) */
  const animRef = useRef<number | null>(null);
  const fromValuesRef = useRef<number[]>(CIV_PROFILES[3].values.slice());
  const toValuesRef = useRef<number[]>(CIV_PROFILES[3].values.slice());
  const progressRef = useRef(1); // 1 = complete
  const displayValuesRef = useRef<number[]>(CIV_PROFILES[3].values.slice());

  /* hovered axis index */
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);

  /* SVG container size */
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(480);

  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      setSize(Math.min(Math.max(w, 280), 560));
    });
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  /* Trigger morph animation whenever selectedIdx changes */
  useEffect(() => {
    const target = CIV_PROFILES[selectedIdx].values;
    fromValuesRef.current = displayValuesRef.current.slice();
    toValuesRef.current = target.slice();
    progressRef.current = 0;
    const DURATION = 600;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      progressRef.current = Math.min(elapsed / DURATION, 1);
      const t = easeInOut(progressRef.current);
      displayValuesRef.current = fromValuesRef.current.map((from, i) =>
        lerp(from, toValuesRef.current[i], t)
      );
      setRenderKey((k) => k + 1); // trigger SVG re-render
      if (progressRef.current < 1) {
        animRef.current = requestAnimationFrame(tick);
      }
    }
    if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(tick);
    return () => {
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, [selectedIdx]);

  /* Force SVG re-render during animation */
  const [renderKey, setRenderKey] = useState(0);

  /* Derived geometry */
  const profile = CIV_PROFILES[selectedIdx];
  const vals = displayValuesRef.current;
  const score = Math.round(vals.reduce((s, v) => s + v, 0) / N);

  /* SVG dimensions */
  const pad = size * 0.18;
  const cx = size / 2;
  const cy = size / 2;
  const R = (size - 2 * pad) / 2; // max radius

  /* Ring radii at 25/50/75/100 */
  const rings = [0.25, 0.5, 0.75, 1.0];

  /* Compute polygon points for a set of values */
  function polyPoints(vs: number[]) {
    return vs.map((v, i) => {
      const angle = axisAngle(i, N);
      const r = (v / 100) * R;
      return polarToXY(angle, r, cx, cy);
    });
  }

  /* Axis endpoints (at R) */
  const axisEnds = MODEL_AXES.map((_, i) => polarToXY(axisAngle(i, N), R, cx, cy));

  /* Polygon SVG path */
  function pointsToPath(pts: { x: number; y: number }[]) {
    return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";
  }

  const polyPts = polyPoints(vals);
  const polyPath = pointsToPath(polyPts);

  /* Gradient id stable across renders */
  const gradId = "cmodel-fill";
  const strokeGradId = "cmodel-stroke";

  /* Mouse / touch hover detection on axis vertices */
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      const svg = e.currentTarget;
      const rect = svg.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      let closest: number | null = null;
      let minD = 24; // px threshold
      polyPts.forEach((p, i) => {
        const d = Math.hypot(mx - p.x, my - p.y);
        if (d < minD) {
          minD = d;
          closest = i;
        }
      });
      // Also check axis label zones (further out)
      axisEnds.forEach((p, i) => {
        const d = Math.hypot(mx - p.x, my - p.y);
        if (d < 36 && (closest === null || d < minD)) {
          minD = d;
          closest = i;
        }
      });
      setHoveredAxis(closest);
    },
    [polyPts, axisEnds]
  );

  const handleMouseLeave = useCallback(() => setHoveredAxis(null), []);

  return (
    <div className="flex flex-col items-center gap-6 px-2 py-4 w-full">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="text-center space-y-1">
        <p className="label-mono text-love-400 text-xs tracking-widest uppercase">
          <T v={{ en: "The 7-Axis Meta-Model", zh: "七轴元模型" }} />
        </p>
        <h2 className="display text-2xl md:text-3xl text-bone-50 leading-tight">
          <T v={{ en: "Civilizational Compassion", zh: "文明慈悲" }} />
        </h2>
        <p className="text-bone-500 text-sm max-w-md mx-auto font-serif">
          <T
            v={{
              en: "Seven forces that widen or narrow the circle of who counts.",
              zh: "七种力量，扩大或收窄「谁算数」之圆。",
            }}
          />
        </p>
      </div>

      {/* ── Profile selector chips ──────────────────────────────── */}
      <div className="flex flex-wrap gap-2 justify-center">
        {CIV_PROFILES.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setSelectedIdx(i)}
            className={`px-3 py-1.5 rounded-full border text-xs transition-all duration-200 font-mono ${
              i === selectedIdx
                ? "border-love-500/60 bg-love-500/15 text-love-300 shadow-loveglow"
                : "border-void-600 bg-void-800/60 text-bone-500 hover:border-love-500/30 hover:text-bone-300"
            }`}
          >
            <span key={lang} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
              {p.label[lang]}
            </span>
          </button>
        ))}
      </div>

      {/* ── Main radar SVG + tooltip panel ─────────────────────── */}
      <div className="w-full max-w-[560px] flex flex-col items-center gap-4">
        <div ref={containerRef} className="w-full relative">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="w-full h-auto select-none"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ touchAction: "none" }}
          >
            <defs>
              {/* Radial fill gradient: rose → amber → violet */}
              <radialGradient id={gradId} cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor={C.love500} stopOpacity="0.38" />
                <stop offset="45%" stopColor={C.warmth500} stopOpacity="0.22" />
                <stop offset="100%" stopColor={C.bond500} stopOpacity="0.15" />
              </radialGradient>
              {/* Stroke gradient */}
              <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={C.love400} />
                <stop offset="50%" stopColor={C.warmth400} />
                <stop offset="100%" stopColor={C.bond400} />
              </linearGradient>
              {/* Glow filter for polygon edge */}
              <filter id="cmodel-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {/* Subtle drop shadow for polygon fill */}
              <filter id="cmodel-shadow" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* ── Concentric grid rings ─────────────────────────── */}
            {rings.map((frac, ri) => {
              const ringR = frac * R;
              const pts = MODEL_AXES.map((_, i) => polarToXY(axisAngle(i, N), ringR, cx, cy));
              const path = pointsToPath(pts);
              return (
                <path
                  key={ri}
                  d={path}
                  fill="none"
                  stroke={ri === rings.length - 1 ? C.void600 : C.void700}
                  strokeWidth={ri === rings.length - 1 ? 1 : 0.7}
                  strokeDasharray={ri < rings.length - 1 ? "3 5" : undefined}
                  opacity={0.5}
                />
              );
            })}

            {/* ── Ring labels (25/50/75/100) ────────────────────── */}
            {rings.map((frac, ri) => {
              const lbl = `${Math.round(frac * 100)}`;
              const p = polarToXY(axisAngle(0, N) - 0.15, frac * R, cx, cy);
              return (
                <text
                  key={ri}
                  x={p.x}
                  y={p.y}
                  fill={C.rift500}
                  fontSize={Math.round(size * 0.022)}
                  fontFamily="IBM Plex Mono, monospace"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  opacity={0.55}
                >
                  {lbl}
                </text>
              );
            })}

            {/* ── Axis spokes ───────────────────────────────────── */}
            {axisEnds.map((end, i) => (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke={AXIS_COLORS[i]}
                strokeWidth={0.8}
                strokeDasharray="3 6"
                opacity={hoveredAxis === i ? 0.7 : 0.3}
                style={{ transition: "opacity 0.2s" }}
              />
            ))}

            {/* ── Filled polygon ────────────────────────────────── */}
            <path
              key={`fill-${renderKey}`}
              d={polyPath}
              fill={`url(#${gradId})`}
              opacity={0.85}
            />

            {/* ── Glowing polygon stroke ────────────────────────── */}
            <path
              key={`stroke-${renderKey}`}
              d={polyPath}
              fill="none"
              stroke={`url(#${strokeGradId})`}
              strokeWidth={2.2}
              strokeLinejoin="round"
              filter="url(#cmodel-glow)"
              opacity={0.9}
            />

            {/* ── Axis vertex dots ──────────────────────────────── */}
            {polyPts.map((p, i) => (
              <g key={i}>
                {/* Glow ring behind dot */}
                <circle cx={p.x} cy={p.y} r={hoveredAxis === i ? 9 : 5.5} fill={AXIS_COLORS[i]} opacity={0.18} style={{ transition: "r 0.2s, opacity 0.2s" }} />
                {/* Core dot */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hoveredAxis === i ? 5.5 : 3.5}
                  fill={AXIS_COLORS[i]}
                  opacity={0.9}
                  style={{ transition: "r 0.2s" }}
                />
                {/* Value text near vertex when hovered */}
                {hoveredAxis === i && (
                  <text
                    x={p.x + (p.x > cx ? 12 : -12)}
                    y={p.y + (p.y > cy ? 12 : -6)}
                    fill={AXIS_COLORS[i]}
                    fontSize={Math.round(size * 0.032)}
                    fontFamily="IBM Plex Mono, monospace"
                    textAnchor={p.x > cx ? "start" : "end"}
                    dominantBaseline="middle"
                    fontWeight="700"
                  >
                    {Math.round(vals[i])}
                  </text>
                )}
              </g>
            ))}

            {/* ── Axis labels around perimeter ──────────────────── */}
            {MODEL_AXES.map((axis, i) => {
              const angle = axisAngle(i, N);
              const labelR = R + size * 0.075;
              const lp = polarToXY(angle, labelR, cx, cy);
              const isRight = lp.x > cx + 10;
              const isLeft = lp.x < cx - 10;
              const anchor = isRight ? "start" : isLeft ? "end" : "middle";

              const isHovered = hoveredAxis === i;
              const labelText = lang === "zh" ? axis.label.zh : axis.label.en;
              const shortText = lang === "zh" ? axis.short.zh : axis.short.en;
              const useShort = size < 380;

              return (
                <g key={i} style={{ cursor: "pointer" }}>
                  <text
                    x={lp.x}
                    y={lp.y}
                    fill={isHovered ? AXIS_COLORS[i] : C.bone300}
                    fontSize={Math.round(size * (useShort ? 0.038 : 0.03))}
                    fontFamily={lang === "zh" ? "Noto Serif SC, serif" : "Fraunces, ui-serif, serif"}
                    textAnchor={anchor}
                    dominantBaseline="middle"
                    fontWeight={isHovered ? "700" : "400"}
                    style={{ transition: "fill 0.2s, font-weight 0.2s" }}
                  >
                    {useShort ? shortText : labelText}
                  </text>
                </g>
              );
            })}

            {/* ── Centre score ──────────────────────────────────── */}
            <text
              x={cx}
              y={cy - size * 0.02}
              fill={C.love400}
              fontSize={Math.round(size * 0.072)}
              fontFamily="Fraunces, ui-serif, serif"
              textAnchor="middle"
              dominantBaseline="middle"
              opacity={0.92}
            >
              {score}
            </text>
            <text
              x={cx}
              y={cy + size * 0.055}
              fill={C.bone500}
              fontSize={Math.round(size * 0.026)}
              fontFamily="IBM Plex Mono, monospace"
              textAnchor="middle"
              dominantBaseline="middle"
              opacity={0.7}
            >
              / 100
            </text>
          </svg>

          {/* ── Hover tooltip (positioned absolute over SVG) ────── */}
          {hoveredAxis !== null && (
            <div
              className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 card px-4 py-3 rounded-xl max-w-xs text-center animate-rise"
              style={{
                background: `linear-gradient(135deg, ${C.void800}ee, ${C.void700}dd)`,
                border: `1px solid ${AXIS_COLORS[hoveredAxis]}44`,
                boxShadow: `0 0 24px -4px ${AXIS_COLORS[hoveredAxis]}44`,
                zIndex: 20,
              }}
            >
              <div
                className="text-xs font-mono font-semibold mb-1"
                style={{ color: AXIS_COLORS[hoveredAxis] }}
              >
                <span key={lang} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
                  {MODEL_AXES[hoveredAxis].label[lang]}
                </span>
                <span className="ml-2 opacity-70 text-bone-300">
                  {Math.round(vals[hoveredAxis])}
                </span>
              </div>
              <p className={`text-bone-300 text-xs leading-snug font-serif ${lang === "zh" ? "zh" : ""}`}>
                <span key={lang} className="lang-fade">
                  {MODEL_AXES[hoveredAxis].def[lang]}
                </span>
              </p>
            </div>
          )}
        </div>

        {/* ── Score bar ──────────────────────────────────────────── */}
        <div className="w-full max-w-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="label-mono text-bone-500 text-xs">
              <T v={{ en: "Civilizational Compassion Score", zh: "文明慈悲总分" }} />
            </span>
            <span className="font-mono text-love-300 text-sm font-bold">{score}</span>
          </div>
          <div className="relative h-2 rounded-full bg-void-700 overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full rounded-full transition-all duration-700"
              style={{
                width: `${score}%`,
                background: `linear-gradient(to right, ${C.love500}, ${C.warmth500}, ${C.bond400})`,
                boxShadow: `0 0 10px 1px ${C.love500}66`,
              }}
            />
          </div>
        </div>

        {/* ── Profile note ───────────────────────────────────────── */}
        <div
          className="card rounded-2xl px-5 py-4 w-full max-w-sm text-center"
          style={{
            background: `linear-gradient(135deg, ${C.void800}cc, ${C.void700}99)`,
            border: `1px solid ${C.love500}20`,
          }}
        >
          <div className="display text-love-300 text-base mb-1.5">
            <span key={lang} className={`lang-fade ${lang === "zh" ? "zh" : ""}`}>
              {profile.label[lang]}
            </span>
          </div>
          <p className={`text-bone-300 text-sm leading-relaxed font-serif ${lang === "zh" ? "zh" : ""}`}>
            <span key={lang} className="lang-fade">
              {profile.note[lang]}
            </span>
          </p>
        </div>

        {/* ── Per-axis legend ────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 w-full max-w-sm">
          {MODEL_AXES.map((axis, i) => {
            const pct = Math.round(vals[i]);
            return (
              <div
                key={axis.id}
                className="flex items-center gap-2 cursor-default"
                onMouseEnter={() => setHoveredAxis(i)}
                onMouseLeave={() => setHoveredAxis(null)}
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: AXIS_COLORS[i], boxShadow: `0 0 5px 1px ${AXIS_COLORS[i]}66` }}
                />
                <span
                  className={`text-xs truncate flex-1 ${hoveredAxis === i ? "text-bone-100" : "text-bone-500"} transition-colors`}
                  style={{ fontFamily: lang === "zh" ? "Noto Serif SC, serif" : undefined }}
                >
                  <span key={lang} className="lang-fade">
                    {axis.label[lang]}
                  </span>
                </span>
                <span className="font-mono text-xs" style={{ color: AXIS_COLORS[i], minWidth: 24, textAlign: "right" }}>
                  {pct}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
