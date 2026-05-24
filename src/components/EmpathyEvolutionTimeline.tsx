"use client";

import { useState, useRef, useEffect, useId } from "react";
import { EMPATHY_EVOLUTION, EvolutionEvent, Era } from "./content";
import { useLang, T, t, Bi } from "./lang";

// ── Era colour mapping ──────────────────────────────────────────────────────
// molecular → mammal  : love rose → warmth amber  (early biological)
// primate → tribal    : warmth amber → trust jade   (social bonding)
// axial → modern      : trust jade → bond violet    (moral expansion)
// future              : bond violet (speculative)

const ERA_HEX: Record<Era, string> = {
  molecular: "#ff5d7d",  // love.500
  mammal:    "#ff85a0",  // love.400
  primate:   "#f6b352",  // warmth.500
  tribal:    "#fac97c",  // warmth.400
  axial:     "#3fceac",  // trust.500
  modern:    "#6fdcc3",  // trust.400
  future:    "#a98bf5",  // bond.500
};

const ERA_LABEL: Bi[] = [
  { en: "Molecular", zh: "分子" },
  { en: "Mammalian", zh: "哺乳" },
  { en: "Primate",   zh: "灵长" },
  { en: "Tribal",    zh: "部落" },
  { en: "Axial",     zh: "轴心" },
  { en: "Modern",    zh: "现代" },
  { en: "Future",    zh: "未来" },
];
const ERA_ORDER: Era[] = ["molecular","mammal","primate","tribal","axial","modern","future"];

// ── Layout constants ─────────────────────────────────────────────────────────
const VB_W = 900;
const VB_H = 320;
const PAD_L = 28;
const PAD_R = 28;
const PAD_TOP = 24;
const PAD_BOT = 56; // room for stage labels below axis
const AXIS_Y = VB_H - PAD_BOT;
const CURVE_MAX_Y = PAD_TOP + 20;
// reach 0 → AXIS_Y, reach 100 → CURVE_MAX_Y
function reachToY(reach: number): number {
  return AXIS_Y - (reach / 100) * (AXIS_Y - CURVE_MAX_Y);
}

const N = EMPATHY_EVOLUTION.length;
function xOf(i: number): number {
  return PAD_L + (i / (N - 1)) * (VB_W - PAD_L - PAD_R);
}

// ── Smooth SVG path through the reach points ─────────────────────────────────
function buildCurvePath(): string {
  const pts = EMPATHY_EVOLUTION.map((e, i) => ({ x: xOf(i), y: reachToY(e.reach) }));
  // Catmull-Rom → cubic bezier
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const t1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const t2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${t1.x.toFixed(2)} ${t1.y.toFixed(2)}, ${t2.x.toFixed(2)} ${t2.y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

// Build closed area path (curve + close down to axis baseline)
function buildAreaPath(): string {
  const pts = EMPATHY_EVOLUTION.map((e, i) => ({ x: xOf(i), y: reachToY(e.reach) }));
  let d = `M ${pts[0].x} ${AXIS_Y} L ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const t1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const t2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${t1.x.toFixed(2)} ${t1.y.toFixed(2)}, ${t2.x.toFixed(2)} ${t2.y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${AXIS_Y} Z`;
  return d;
}

const CURVE_PATH = buildCurvePath();
const AREA_PATH  = buildAreaPath();

// ── Tooltip clamping: keep it inside the viewBox ──────────────────────────────
function tooltipTransform(
  nodeX: number,
  nodeY: number,
  boxW: number,
  boxH: number,
): { tx: number; ty: number; tailY: number } {
  const margin = 8;
  let tx = nodeX - boxW / 2;
  tx = Math.max(margin, Math.min(VB_W - boxW - margin, tx));
  // Prefer above node; flip below if it would go off the top
  const aboveY = nodeY - boxH - 16;
  const ty = aboveY >= margin ? aboveY : nodeY + 16;
  const tailY = aboveY >= margin ? ty + boxH : ty - 6;
  return { tx, ty, tailY };
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function EmpathyEvolutionTimeline() {
  const { lang } = useLang();
  const uid = useId();
  const gradId = `${uid}-grad`;
  const areaGradId = `${uid}-area`;
  const clipId = `${uid}-clip`;
  const filterGlowId = `${uid}-glow`;

  const [activeIdx, setActiveIdx] = useState(0);
  const [animated, setAnimated] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Trigger draw-in animation once on mount
  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 120);
    return () => clearTimeout(timer);
  }, []);

  const active = EMPATHY_EVOLUTION[activeIdx];
  const nodeX  = xOf(activeIdx);
  const nodeY  = reachToY(active.reach);

  // Tooltip box dimensions (in viewBox units)
  const TT_W = 220;
  const TT_H = 86;
  const { tx, ty, tailY } = tooltipTransform(nodeX, nodeY, TT_W, TT_H);

  return (
    <div className="w-full select-none">
      {/* Axis caption */}
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="label-mono text-[0.62rem] text-rift-500 tracking-widest uppercase">
          <T v={{ en: "breadth of the circle of care →", zh: "照护之圆的宽度 →" }} />
        </span>
        {/* Era legend */}
        <div className="hidden sm:flex items-center gap-2 flex-wrap justify-end">
          {ERA_ORDER.map((era, i) => (
            <span key={era} className="flex items-center gap-1">
              <span
                className="inline-block w-2 h-2 rounded-full"
                style={{ background: ERA_HEX[era] }}
              />
              <span className="label-mono text-[0.58rem] text-bone-500/60">
                {ERA_LABEL[i][lang]}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* SVG Timeline */}
      <div className="relative w-full overflow-hidden rounded-xl"
           style={{ background: "rgba(13,7,16,0.55)", border: "1px solid rgba(255,93,125,0.12)" }}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full"
          style={{ display: "block" }}
          role="img"
          aria-label={t({ en: "Empathy evolution timeline", zh: "共情演化时间线" }, lang)}
        >
          <defs>
            {/* Curve stroke gradient: love → warmth → trust → bond */}
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#ff5d7d" />
              <stop offset="36%"  stopColor="#f6b352" />
              <stop offset="65%"  stopColor="#3fceac" />
              <stop offset="100%" stopColor="#a98bf5" />
            </linearGradient>

            {/* Area fill gradient: same colors, very translucent */}
            <linearGradient id={areaGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#ff5d7d" stopOpacity="0.28" />
              <stop offset="36%"  stopColor="#f6b352" stopOpacity="0.22" />
              <stop offset="65%"  stopColor="#3fceac" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#a98bf5" stopOpacity="0.18" />
            </linearGradient>

            {/* Clip for draw-in animation */}
            <clipPath id={clipId}>
              <rect
                x="0" y="0"
                height={VB_H}
                width={animated ? VB_W : 0}
                style={{ transition: "width 1.8s cubic-bezier(0.16,1,0.3,1)" }}
              />
            </clipPath>

            {/* Glow filter for active node */}
            <filter id={filterGlowId} x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Baseline axis */}
          <line
            x1={PAD_L} y1={AXIS_Y}
            x2={VB_W - PAD_R} y2={AXIS_Y}
            stroke="rgba(169,138,146,0.18)"
            strokeWidth="1"
          />

          {/* Subtle horizontal grid lines */}
          {[25, 50, 75].map((v) => (
            <line
              key={v}
              x1={PAD_L} y1={reachToY(v)}
              x2={VB_W - PAD_R} y2={reachToY(v)}
              stroke="rgba(169,138,146,0.07)"
              strokeWidth="0.7"
              strokeDasharray="4 6"
            />
          ))}

          {/* Area fill (clipped to animate draw-in) */}
          <path
            d={AREA_PATH}
            fill={`url(#${areaGradId})`}
            clipPath={`url(#${clipId})`}
          />

          {/* Main curve stroke */}
          <path
            d={CURVE_PATH}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            clipPath={`url(#${clipId})`}
          />

          {/* Nodes + stage labels */}
          {EMPATHY_EVOLUTION.map((ev, i) => {
            const cx = xOf(i);
            const cy = reachToY(ev.reach);
            const isActive = i === activeIdx;
            const color = ERA_HEX[ev.era];

            return (
              <g key={i}>
                {/* Vertical drop line to axis */}
                <line
                  x1={cx} y1={cy}
                  x2={cx} y2={AXIS_Y}
                  stroke={color}
                  strokeOpacity={isActive ? 0.22 : 0.1}
                  strokeWidth="0.8"
                  strokeDasharray="3 3"
                />

                {/* Stage label below axis */}
                <text
                  x={cx}
                  y={AXIS_Y + 14}
                  textAnchor="middle"
                  fontSize="7.5"
                  fontFamily="'IBM Plex Mono', monospace"
                  fill={isActive ? color : "rgba(169,138,146,0.55)"}
                  style={{ transition: "fill 0.3s" }}
                >
                  {/* Two-line stage label for readability */}
                  {ev.stage[lang].split(" ").map((word, wi) => (
                    <tspan
                      key={wi}
                      x={cx}
                      dy={wi === 0 ? 0 : "1.25em"}
                    >
                      {word}
                    </tspan>
                  ))}
                </text>

                {/* Outer ring for active node */}
                {isActive && (
                  <circle
                    cx={cx} cy={cy} r={12}
                    fill="none"
                    stroke={color}
                    strokeOpacity="0.35"
                    strokeWidth="1"
                    className="node-pulse"
                  />
                )}

                {/* Glow halo */}
                <circle
                  cx={cx} cy={cy} r={isActive ? 9 : 6}
                  fill={color}
                  fillOpacity={isActive ? 0.2 : 0.1}
                  style={{ transition: "r 0.3s, fill-opacity 0.3s" }}
                  filter={isActive ? `url(#${filterGlowId})` : undefined}
                />

                {/* Core dot */}
                <circle
                  cx={cx} cy={cy} r={isActive ? 5.5 : 3.8}
                  fill={color}
                  fillOpacity={isActive ? 1 : 0.7}
                  className={isActive ? "heartbeat" : ""}
                  style={{
                    cursor: "pointer",
                    transition: "r 0.3s, fill-opacity 0.3s",
                  }}
                  onClick={() => setActiveIdx(i)}
                  onMouseEnter={() => setActiveIdx(i)}
                  role="button"
                  tabIndex={0}
                  aria-label={ev.title[lang]}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setActiveIdx(i); }}
                />
              </g>
            );
          })}

          {/* ── Active tooltip panel ───────────────────────────────────────── */}
          <g transform={`translate(${tx},${ty})`} style={{ pointerEvents: "none" }}>
            {/* Panel background */}
            <rect
              x={0} y={0}
              width={TT_W} height={TT_H}
              rx="6" ry="6"
              fill="rgba(22,10,26,0.92)"
              stroke={ERA_HEX[active.era]}
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            {/* Tail marker */}
            <line
              x1={nodeX - tx} y1={tailY > ty ? 0 : TT_H}
              x2={nodeX - tx} y2={tailY > ty ? -10 : TT_H + 10}
              stroke={ERA_HEX[active.era]}
              strokeOpacity="0.4"
              strokeWidth="0.8"
            />

            {/* Era badge */}
            <rect x={8} y={8} width={46} height={12} rx="3"
              fill={ERA_HEX[active.era]} fillOpacity="0.2"
              stroke={ERA_HEX[active.era]} strokeOpacity="0.5" strokeWidth="0.6"
            />
            <text x={31} y={17.5}
              textAnchor="middle"
              fontSize="6.5"
              fontFamily="'IBM Plex Mono', monospace"
              fill={ERA_HEX[active.era]}
            >
              {ERA_ORDER.indexOf(active.era) >= 0
                ? ERA_LABEL[ERA_ORDER.indexOf(active.era)][lang]
                : active.era}
            </text>

            {/* Reach indicator */}
            <text x={TT_W - 8} y={17.5}
              textAnchor="end"
              fontSize="6.5"
              fontFamily="'IBM Plex Mono', monospace"
              fill="rgba(169,138,146,0.7)"
            >
              {lang === "en" ? `reach ${active.reach}` : `宽度 ${active.reach}`}
            </text>

            {/* Title */}
            <text
              x={8} y={30}
              fontSize="10"
              fontFamily="'Fraunces', Georgia, serif"
              fontWeight="600"
              fill={ERA_HEX[active.era]}
              key={`title-${activeIdx}-${lang}`}
            >
              {active.title[lang]}
            </text>

            {/* Detail (word-wrapped via tspan) */}
            <WrappedText
              text={active.detail[lang]}
              x={8}
              y={44}
              maxWidth={TT_W - 16}
              fontSize={7.5}
              fill="rgba(253,244,241,0.72)"
              lineHeight={10.5}
            />
          </g>
        </svg>
      </div>

      {/* Axis label below */}
      <div className="flex items-center gap-2 mt-2 px-1">
        <span className="label-mono text-[0.6rem] text-rift-500/60">0</span>
        <div className="flex-1 h-px" style={{
          background: "linear-gradient(90deg, #ff5d7d33, #f6b35233, #3fceac33, #a98bf533)"
        }} />
        <span className="label-mono text-[0.6rem] text-rift-500/60">100</span>
        <span className="label-mono text-[0.6rem] text-rift-500/60 ml-1">
          <T v={{ en: "max care radius", zh: "照护最大半径" }} />
        </span>
      </div>
    </div>
  );
}

// ── WrappedText helper: naive word-wrap in SVG ────────────────────────────────
interface WTProps {
  text: string;
  x: number;
  y: number;
  maxWidth: number;
  fontSize: number;
  fill: string;
  lineHeight: number;
}

function WrappedText({ text, x, y, maxWidth, fontSize, fill, lineHeight }: WTProps) {
  const charsPerLine = Math.floor(maxWidth / (fontSize * 0.54));
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (test.length > charsPerLine && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  // Cap to 4 lines to keep within the panel
  const capped = lines.slice(0, 4);
  if (lines.length > 4) {
    capped[3] = capped[3].slice(0, -3) + "…";
  }
  return (
    <text fontSize={fontSize} fill={fill} fontFamily="'Spectral', Georgia, serif">
      {capped.map((line, i) => (
        <tspan key={i} x={x} y={y + i * lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}
