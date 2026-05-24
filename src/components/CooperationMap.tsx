"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { COOP_CHALLENGES, CoopChallenge, COOP_STRATEGIES, Strategy } from "./content";
import { useLang, T, t } from "./lang";

// Design-system palette
const C = {
  love500: "#ff5d7d",
  love400: "#ff85a0",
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

function hexAlpha(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

// Each challenge gets a distinct hue in the warm–trust spectrum
const CHALLENGE_COLORS: Record<string, string> = {
  climate:  C.trust500,
  pandemic: C.warmth500,
  ai:       C.bond500,
  nuclear:  C.love400,
  poverty:  C.warmth400,
  biosphere: C.trust400,
};

// Angular positions for 6 nodes around the globe arc
// We place them roughly in an arc around a stylized hemisphere
const BASE_ANGLES: Record<string, number> = {
  climate:   -80,
  pandemic:  -28,
  ai:         24,
  nuclear:    75,
  poverty:   135,
  biosphere: 210,
};

interface NodeGeom {
  challenge: CoopChallenge;
  x: number;
  y: number;
  r: number;
  color: string;
}

// Edges between challenges that are causally coupled
const EDGES: [string, string][] = [
  ["climate", "biosphere"],
  ["climate", "poverty"],
  ["climate", "pandemic"],
  ["pandemic", "poverty"],
  ["ai", "nuclear"],
  ["ai", "climate"],
  ["nuclear", "pandemic"],
  ["biosphere", "poverty"],
  ["ai", "poverty"],
];

// ─────────────────────────────────────────────────────────────────
// Panel A: Globe cooperation map (Canvas)
// ─────────────────────────────────────────────────────────────────
function GlobeCanvas({
  activeId,
  onHover,
  onClick,
}: {
  activeId: string | null;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);
  const geomRef = useRef<NodeGeom[]>([]);

  const buildGeom = useCallback((w: number, h: number): NodeGeom[] => {
    const cx = w * 0.5;
    const cy = h * 0.52;
    const orbitR = Math.min(w, h) * 0.38;

    return COOP_CHALLENGES.map((ch) => {
      const angleDeg = BASE_ANGLES[ch.id] ?? 0;
      const rad = (angleDeg * Math.PI) / 180;
      const x = cx + orbitR * Math.cos(rad);
      const y = cy + orbitR * Math.sin(rad) * 0.72; // slightly flattened ellipse
      const nodeR = 14 + (ch.scale / 100) * 20;
      return { challenge: ch, x, y, r: nodeR, color: CHALLENGE_COLORS[ch.id] ?? C.trust500 };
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
      timeRef.current += 0.008;
      const T = timeRef.current;

      ctx!.clearRect(0, 0, w, h);

      const geom = geomRef.current;
      if (!geom.length) return;

      const cx = w * 0.5;
      const cy = h * 0.52;
      const orbitR = Math.min(w, h) * 0.38;

      // ── Globe wireframe ──────────────────────────────────────────
      // Main sphere outline
      const sphereR = orbitR * 0.88;
      const sphereGrad = ctx!.createRadialGradient(cx - sphereR * 0.2, cy - sphereR * 0.2, 0, cx, cy, sphereR);
      sphereGrad.addColorStop(0, hexAlpha(C.void700, 0.55));
      sphereGrad.addColorStop(0.5, hexAlpha(C.void800, 0.4));
      sphereGrad.addColorStop(1, hexAlpha(C.void900, 0.1));
      ctx!.beginPath();
      ctx!.arc(cx, cy, sphereR, 0, Math.PI * 2);
      ctx!.fillStyle = sphereGrad;
      ctx!.fill();

      ctx!.beginPath();
      ctx!.arc(cx, cy, sphereR, 0, Math.PI * 2);
      ctx!.strokeStyle = hexAlpha(C.trust500, 0.12);
      ctx!.lineWidth = 1;
      ctx!.stroke();

      // Latitude lines
      for (const lat of [-0.5, 0, 0.45]) {
        const latR = sphereR * Math.sqrt(1 - lat * lat);
        const latY = cy + sphereR * lat * 0.65;
        ctx!.beginPath();
        ctx!.ellipse(cx, latY, latR, latR * 0.28, 0, 0, Math.PI * 2);
        ctx!.strokeStyle = hexAlpha(C.trust500, 0.08);
        ctx!.lineWidth = 0.8;
        ctx!.stroke();
      }

      // Longitude arcs (2 curved vertical lines)
      for (let li = 0; li < 3; li++) {
        const lx = cx + (li - 1) * sphereR * 0.55;
        const arcW = sphereR * 0.22;
        ctx!.beginPath();
        ctx!.moveTo(lx, cy - sphereR);
        ctx!.bezierCurveTo(lx + arcW, cy - sphereR * 0.5, lx + arcW, cy + sphereR * 0.5, lx, cy + sphereR);
        ctx!.strokeStyle = hexAlpha(C.trust500, 0.08);
        ctx!.lineWidth = 0.8;
        ctx!.stroke();
      }

      // ── Coupling edges ──────────────────────────────────────────
      for (const [idA, idB] of EDGES) {
        const a = geom.find((g) => g.challenge.id === idA);
        const b = geom.find((g) => g.challenge.id === idB);
        if (!a || !b) continue;

        const isActive = activeId === idA || activeId === idB;
        const t_anim = 0.5 + 0.5 * Math.sin(T * 0.7 + a.x * 0.01);
        const alpha = isActive ? 0.5 : 0.15 * t_anim;

        // Bezier toward center of globe then back out
        const cp1x = cx + (a.x - cx) * 0.35;
        const cp1y = cy + (a.y - cy) * 0.35;
        const cp2x = cx + (b.x - cx) * 0.35;
        const cp2y = cy + (b.y - cy) * 0.35;

        const lg = ctx!.createLinearGradient(a.x, a.y, b.x, b.y);
        lg.addColorStop(0, hexAlpha(a.color, alpha));
        lg.addColorStop(0.5, hexAlpha(C.bone300, alpha * 0.6));
        lg.addColorStop(1, hexAlpha(b.color, alpha));
        ctx!.beginPath();
        ctx!.moveTo(a.x, a.y);
        ctx!.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, b.x, b.y);
        ctx!.strokeStyle = lg;
        ctx!.lineWidth = isActive ? 1.6 : 0.9;
        ctx!.stroke();

        // Traveling pulse along active edges
        if (isActive) {
          const tp = (T * 0.4) % 1;
          const bx =
            Math.pow(1 - tp, 3) * a.x +
            3 * Math.pow(1 - tp, 2) * tp * cp1x +
            3 * (1 - tp) * tp * tp * cp2x +
            Math.pow(tp, 3) * b.x;
          const by =
            Math.pow(1 - tp, 3) * a.y +
            3 * Math.pow(1 - tp, 2) * tp * cp1y +
            3 * (1 - tp) * tp * tp * cp2y +
            Math.pow(tp, 3) * b.y;
          const pg = ctx!.createRadialGradient(bx, by, 0, bx, by, 7);
          pg.addColorStop(0, hexAlpha(C.bone50, 0.9));
          pg.addColorStop(1, hexAlpha(C.bone50, 0));
          ctx!.beginPath();
          ctx!.arc(bx, by, 7, 0, Math.PI * 2);
          ctx!.fillStyle = pg;
          ctx!.fill();
        }
      }

      // ── Challenge nodes ─────────────────────────────────────────
      for (const g of geom) {
        const { challenge, x, y, r, color } = g;
        const isActive = challenge.id === activeId;
        const breathe = 1 + 0.07 * Math.sin(T * 1.1 + challenge.scale * 0.08);
        const rr = r * breathe;

        // Node glow
        const glowR = rr * (isActive ? 5 : 3.2);
        const glow = ctx!.createRadialGradient(x, y, 0, x, y, glowR);
        glow.addColorStop(0, hexAlpha(color, isActive ? 0.45 : 0.18));
        glow.addColorStop(0.5, hexAlpha(color, isActive ? 0.12 : 0.04));
        glow.addColorStop(1, hexAlpha(color, 0));
        ctx!.beginPath();
        ctx!.arc(x, y, glowR, 0, Math.PI * 2);
        ctx!.fillStyle = glow;
        ctx!.fill();

        // Outer ring
        ctx!.beginPath();
        ctx!.arc(x, y, rr + 4, 0, Math.PI * 2);
        ctx!.strokeStyle = hexAlpha(color, isActive ? 0.65 : 0.28);
        ctx!.lineWidth = isActive ? 1.8 : 1;
        ctx!.stroke();

        // Core
        const cg = ctx!.createRadialGradient(x - rr * 0.3, y - rr * 0.3, 0, x, y, rr);
        cg.addColorStop(0, hexAlpha(color, isActive ? 0.95 : 0.72));
        cg.addColorStop(1, hexAlpha(color, isActive ? 0.55 : 0.34));
        ctx!.beginPath();
        ctx!.arc(x, y, rr, 0, Math.PI * 2);
        ctx!.fillStyle = cg;
        ctx!.fill();

        // Scale number inside node
        ctx!.save();
        ctx!.fillStyle = hexAlpha(C.void950, 0.85);
        ctx!.font = `bold ${Math.round(rr * 0.55)}px "IBM Plex Mono", monospace`;
        ctx!.textAlign = "center";
        ctx!.textBaseline = "middle";
        ctx!.fillText(`${challenge.scale}`, x, y);
        ctx!.restore();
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
  }, [activeId, buildGeom]);

  const handlePointerMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      let hit: string | null = null;
      for (const g of geomRef.current) {
        const dx = mx - g.x;
        const dy = my - g.y;
        if (Math.sqrt(dx * dx + dy * dy) < g.r + 12) {
          hit = g.challenge.id;
          break;
        }
      }
      onHover(hit);
    },
    [onHover]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (const g of geomRef.current) {
        const dx = mx - g.x;
        const dy = my - g.y;
        if (Math.sqrt(dx * dx + dy * dy) < g.r + 12) {
          onClick(g.challenge.id);
          return;
        }
      }
    },
    [onClick]
  );

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block cursor-pointer"
      style={{ touchAction: "none" }}
      onMouseMove={handlePointerMove}
      onMouseLeave={() => onHover(null)}
      onClick={handleClick}
      aria-label="Global cooperation challenges globe — click a challenge to explore"
    />
  );
}

// ─────────────────────────────────────────────────────────────────
// Panel B: Strategy comparison
// ─────────────────────────────────────────────────────────────────
function StrategyPanel() {
  const { lang } = useLang();
  const [active, setActive] = useState<string>("generous");

  const stratColor = (id: string): string => {
    if (id === "generous") return C.trust500;
    if (id === "tft") return C.trust400;
    if (id === "allc") return C.warmth400;
    return C.rift500;
  };

  const activeStrategy = COOP_STRATEGIES.find((s) => s.id === active) ?? COOP_STRATEGIES[3];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        {COOP_STRATEGIES.slice().sort((a, b) => b.robust - a.robust).map((s) => {
          const col = stratColor(s.id);
          const isActive = s.id === active;
          const isWinner = s.id === "generous" || s.id === "tft";
          return (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`w-full text-left rounded-lg px-3 py-2.5 border transition-all duration-200 ${
                isActive
                  ? "bg-void-800/70"
                  : "bg-void-900/30 hover:bg-void-800/40 border-void-700/30"
              }`}
              style={{ borderColor: isActive ? `${col}60` : undefined }}
            >
              <div className="flex items-center gap-3">
                {/* Color swatch */}
                <div
                  className="flex-shrink-0 w-2.5 h-2.5 rounded-full"
                  style={{ background: col, boxShadow: isActive ? `0 0 8px ${col}80` : "none" }}
                />

                <div className="flex-1 min-w-0">
                  {/* Label row */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-serif text-xs ${isActive ? "text-bone-100" : "text-bone-500"} transition-colors truncate ${lang === "zh" ? "zh" : ""}`}
                      key={`label-${s.id}-${lang}`}
                    >
                      {s.label[lang]}
                    </span>
                    {isWinner && (
                      <span
                        className="label-mono text-[8px] px-1.5 py-0.5 rounded border flex-shrink-0"
                        style={{ color: col, borderColor: `${col}50` }}
                      >
                        <T v={{ en: "ROBUST", zh: "稳健" }} />
                      </span>
                    )}
                  </div>

                  {/* Robustness bar */}
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-void-700/60 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${s.robust}%`,
                          background: `linear-gradient(90deg, ${col}88, ${col})`,
                          boxShadow: isWinner ? `0 0 6px ${col}60` : "none",
                        }}
                      />
                    </div>
                    <span className="label-mono text-[9px] text-bone-500 w-6 text-right flex-shrink-0">
                      {s.robust}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detail card */}
      <div
        className="card rounded-xl p-4 border"
        style={{ borderColor: `${stratColor(activeStrategy.id)}40` }}
      >
        <h5
          className={`display text-sm text-bone-100 mb-3 ${lang === "zh" ? "zh" : ""}`}
          key={`strat-h-${lang}`}
        >
          {activeStrategy.label[lang]}
        </h5>
        <div className="space-y-3">
          <div>
            <p className="label-mono text-[10px] text-bone-500 mb-1">
              <T v={{ en: "RULE", zh: "规则" }} />
            </p>
            <p
              className={`font-serif text-xs text-bone-300 leading-relaxed ${lang === "zh" ? "zh" : ""}`}
              key={`rule-${lang}`}
            >
              {activeStrategy.rule[lang]}
            </p>
          </div>
          <div className="rule-warm" />
          <div>
            <p className="label-mono text-[10px] text-bone-500 mb-1">
              <T v={{ en: "OUTCOME", zh: "结果" }} />
            </p>
            <p
              className={`font-serif text-xs text-bone-300 leading-relaxed ${lang === "zh" ? "zh" : ""}`}
              key={`outcome-${lang}`}
            >
              {activeStrategy.outcome[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* Takeaway */}
      <div className="card rounded-xl px-4 py-3 border border-trust-500/30 bg-trust-500/5">
        <p className="font-serif text-xs text-trust-300 leading-relaxed">
          <T
            v={{
              en: "Reciprocity + a little forgiveness is the durable backbone of cooperation. Pure retaliation collapses in noise; pure generosity is exploited. A touch of grace keeps trust alive across the long run.",
              zh: "互惠加上一点宽恕，是合作最耐久的骨干。纯粹的还击在噪声中崩溃；纯粹的慷慨则被利用者榨干。一分宽容，让信任在漫长的博弈中存活。",
            }}
          />
        </p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Root export
// ─────────────────────────────────────────────────────────────────
export default function CooperationMap() {
  const { lang } = useLang();
  const [activeChallenge, setActiveChallenge] = useState<string | null>("climate");
  const [hoverId, setHoverId] = useState<string | null>(null);

  const displayId = hoverId ?? activeChallenge;
  const activeCh = COOP_CHALLENGES.find((c) => c.id === displayId) ?? COOP_CHALLENGES[0];

  const handleHover = useCallback((id: string | null) => setHoverId(id), []);
  const handleClick = useCallback((id: string) => setActiveChallenge(id), []);

  return (
    <div className="w-full flex flex-col gap-8">

      {/* ── Panel A ── */}
      <div className="flex flex-col gap-4">
        <div className="space-y-1">
          <p className="label-mono text-trust-400 tracking-widest">
            <T v={{ en: "PLANETARY COOPERATION", zh: "行星级合作" }} />
          </p>
          <h3 className="display text-2xl md:text-3xl text-bone-50">
            <T v={{ en: "Global Cooperation Challenges", zh: "全球合作挑战" }} />
          </h3>
          <p className="font-serif text-sm text-bone-500 max-w-xl">
            <T
              v={{
                en: "At planetary scale, no single power contains the problem. Every challenge below is coupled to the others — a web of shared fate.",
                zh: "在行星尺度上，没有任何单一权力能将问题容纳。以下每一个挑战，都与其他挑战相互耦合——一张共同命运之网。",
              }}
            />
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          {/* Globe canvas */}
          <div className="relative flex-shrink-0 w-full md:w-[55%] min-h-[340px] md:min-h-[420px] rounded-xl overflow-hidden bg-void-950/80 border border-void-700/40">
            <GlobeCanvas
              activeId={displayId}
              onHover={handleHover}
              onClick={handleClick}
            />
            {/* Scale legend */}
            <div className="absolute bottom-3 right-3 label-mono text-[9px] text-bone-500/60">
              <T v={{ en: "node size = planetary scale", zh: "节点大小 = 行星尺度" }} />
            </div>
          </div>

          {/* Right column: challenge list + detail */}
          <div className="flex-1 flex flex-col gap-3">
            {/* Challenge list */}
            <div className="flex flex-col gap-1.5">
              {COOP_CHALLENGES.slice()
                .sort((a, b) => b.scale - a.scale)
                .map((ch) => {
                  const col = CHALLENGE_COLORS[ch.id] ?? C.trust500;
                  const isActive = ch.id === displayId;
                  return (
                    <button
                      key={ch.id}
                      onMouseEnter={() => setHoverId(ch.id)}
                      onMouseLeave={() => setHoverId(null)}
                      onClick={() => setActiveChallenge(ch.id)}
                      className={`w-full text-left rounded-lg px-3 py-2 border transition-all duration-200 ${
                        isActive
                          ? "bg-void-800/70"
                          : "bg-void-900/30 hover:bg-void-800/40 border-void-700/30"
                      }`}
                      style={{ borderColor: isActive ? `${col}55` : undefined }}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex-shrink-0 w-2.5 h-2.5 rounded-full"
                          style={{
                            background: col,
                            boxShadow: isActive ? `0 0 8px ${col}80` : "none",
                          }}
                        />
                        <span
                          className={`font-serif text-xs flex-1 ${
                            isActive ? "text-bone-100" : "text-bone-500"
                          } transition-colors ${lang === "zh" ? "zh" : ""}`}
                          key={`ch-${ch.id}-${lang}`}
                        >
                          {ch.label[lang]}
                        </span>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <div className="w-16 h-1 rounded-full bg-void-700/60 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${ch.scale}%`,
                                background: `linear-gradient(90deg, ${col}66, ${col})`,
                              }}
                            />
                          </div>
                          <span className="label-mono text-[9px] text-bone-500 w-5 text-right">
                            {ch.scale}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
            </div>

            {/* Detail card */}
            <div
              className="card rounded-xl p-4 border flex-1 transition-all duration-300"
              style={{
                borderColor: `${CHALLENGE_COLORS[activeCh.id] ?? C.trust500}40`,
              }}
            >
              <h4
                className={`display text-base text-bone-100 mb-3 ${lang === "zh" ? "zh" : ""}`}
                key={`ch-h-${lang}`}
              >
                {activeCh.label[lang]}
              </h4>
              <div className="space-y-3">
                <div>
                  <p className="label-mono text-[10px] text-bone-500 mb-1">
                    <T v={{ en: "WHAT'S AT STAKE", zh: "利害所在" }} />
                  </p>
                  <p
                    className={`font-serif text-xs text-bone-300 leading-relaxed ${lang === "zh" ? "zh" : ""}`}
                    key={`stake-${lang}`}
                  >
                    {activeCh.stake[lang]}
                  </p>
                </div>
                <div className="rule-warm" />
                <div>
                  <p className="label-mono text-[10px] text-bone-500 mb-1">
                    <T v={{ en: "WHAT COOPERATION REQUIRES", zh: "合作所需" }} />
                  </p>
                  <p
                    className={`font-serif text-xs text-bone-300 leading-relaxed ${lang === "zh" ? "zh" : ""}`}
                    key={`need-${lang}`}
                  >
                    {activeCh.need[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="rule-warm" />

      {/* ── Panel B ── */}
      <div className="flex flex-col gap-4">
        <div className="space-y-1">
          <p className="label-mono text-warmth-400 tracking-widest">
            <T v={{ en: "ITERATED GAME THEORY", zh: "迭代博弈论" }} />
          </p>
          <h3 className="display text-2xl md:text-3xl text-bone-50">
            <T v={{ en: "How Trust Evolves", zh: "信任如何演化" }} />
          </h3>
          <p className="font-serif text-sm text-bone-500 max-w-xl">
            <T
              v={{
                en: "In repeated games, some strategies survive far better than others. The robustness score (0–100) reflects how well each holds across diverse opponents and environments.",
                zh: "在反复博弈中，某些策略远比其他策略存活得更好。稳健性分数（0–100）反映每一种策略在多元对手与环境中的表现。",
              }}
            />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strategy comparison */}
          <StrategyPanel />

          {/* Animated round indicator */}
          <RoundSimulator />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Animated round-by-round indicator (canvas)
// ─────────────────────────────────────────────────────────────────
const ROUND_COUNT = 8;

// Deterministic "generous tit-for-tat" vs "always defect" mini-history
// C = cooperate, D = defect
const DEMO_HISTORY = {
  generous: ["C","C","C","D","C","C","C","C"],
  alld:     ["D","D","D","D","D","D","D","D"],
};

function RoundSimulator() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);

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
    }

    function draw() {
      const w = canvas!.offsetWidth;
      const h = canvas!.offsetHeight;
      timeRef.current += 0.018;
      const T = timeRef.current;

      ctx!.clearRect(0, 0, w, h);

      // Background card area
      ctx!.fillStyle = hexAlpha(C.void900, 0.6);
      ctx!.fillRect(0, 0, w, h);

      const players = [
        { label: { en: "Generous TfT", zh: "宽容针锋相对" }, moves: DEMO_HISTORY.generous, col: C.trust500 },
        { label: { en: "Always Defect", zh: "永远背叛" }, moves: DEMO_HISTORY.alld, col: C.rift500 },
      ];

      const padX = 16;
      const padY = 20;
      const cols = ROUND_COUNT;
      const cellW = (w - padX * 2) / (cols + 1);
      const rowH = (h - padY * 2) / (players.length + 1.5);

      // Round labels
      for (let r = 0; r < ROUND_COUNT; r++) {
        const x = padX + cellW + r * cellW + cellW * 0.5;
        ctx!.fillStyle = hexAlpha(C.bone500, 0.55);
        ctx!.font = `${Math.round(cellW * 0.32)}px "IBM Plex Mono", monospace`;
        ctx!.textAlign = "center";
        ctx!.textBaseline = "middle";
        ctx!.fillText(`R${r + 1}`, x, padY + rowH * 0.5);
      }

      // Animate round activation: one new round lights up every 1.4s
      const currentRound = Math.floor((T / 1.4) % ROUND_COUNT);

      for (let pi = 0; pi < players.length; pi++) {
        const player = players[pi];
        const rowY = padY + rowH * (pi + 1.4);

        // Player label
        ctx!.fillStyle = hexAlpha(player.col, 0.85);
        ctx!.font = `${Math.round(rowH * 0.28)}px "IBM Plex Mono", monospace`;
        ctx!.textAlign = "left";
        ctx!.textBaseline = "middle";
        ctx!.fillText(lang === "zh" ? player.label.zh : player.label.en, padX, rowY);

        for (let r = 0; r < ROUND_COUNT; r++) {
          const cx2 = padX + cellW + r * cellW + cellW * 0.5;
          const cy2 = rowY;
          const move = player.moves[r];
          const isCurrent = r === currentRound;
          const isPast = r < currentRound;
          const alpha = isPast ? 0.85 : isCurrent ? 0.95 : 0.22;
          const moveCol = move === "C" ? player.col : C.rift500;
          const cellR = cellW * 0.28;

          // Cell background
          const bg = ctx!.createRadialGradient(cx2, cy2, 0, cx2, cy2, cellR * 1.5);
          bg.addColorStop(0, hexAlpha(moveCol, alpha * 0.22));
          bg.addColorStop(1, hexAlpha(moveCol, 0));
          ctx!.beginPath();
          ctx!.arc(cx2, cy2, cellR * 1.5, 0, Math.PI * 2);
          ctx!.fillStyle = bg;
          ctx!.fill();

          // Cell circle
          ctx!.beginPath();
          ctx!.arc(cx2, cy2, cellR, 0, Math.PI * 2);
          ctx!.strokeStyle = hexAlpha(moveCol, alpha);
          ctx!.lineWidth = isCurrent ? 2.2 : 1.2;
          ctx!.stroke();

          if (isCurrent) {
            // Ripple
            const rippleR = cellR + 6 + 4 * Math.sin(T * 3);
            ctx!.beginPath();
            ctx!.arc(cx2, cy2, rippleR, 0, Math.PI * 2);
            ctx!.strokeStyle = hexAlpha(moveCol, 0.3 * (0.5 + 0.5 * Math.sin(T * 3)));
            ctx!.lineWidth = 1;
            ctx!.stroke();
          }

          // Letter C or D
          if (alpha > 0.3) {
            ctx!.fillStyle = hexAlpha(moveCol, alpha);
            ctx!.font = `bold ${Math.round(cellR * 1.1)}px "IBM Plex Mono", monospace`;
            ctx!.textAlign = "center";
            ctx!.textBaseline = "middle";
            ctx!.fillText(move, cx2, cy2);
          }
        }
      }

      // Score tally
      const genScore = DEMO_HISTORY.generous.slice(0, currentRound + 1).reduce((sum, m) => sum + (m === "C" ? 3 : 0), 0);
      const alldScore = DEMO_HISTORY.alld.slice(0, currentRound + 1).reduce((sum, m) => sum + (m === "D" ? 1 : 5), 0);

      const scoreY = padY + rowH * 3.1;
      ctx!.font = `${Math.round(h * 0.058)}px "IBM Plex Mono", monospace`;
      ctx!.textAlign = "left";

      const genLabel = lang === "zh" ? "宽容TfT" : "Gen TfT";
      const alldLabel = lang === "zh" ? "永远背叛" : "Alw. Defect";
      ctx!.fillStyle = hexAlpha(C.trust400, 0.75);
      ctx!.fillText(`${genLabel}: ${genScore}pt`, padX, scoreY);
      ctx!.fillStyle = hexAlpha(C.rift400, 0.75);
      ctx!.fillText(`${alldLabel}: ${alldScore}pt`, padX, scoreY + rowH * 0.65);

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
  }, [lang]);

  return (
    <div className="flex flex-col gap-2">
      <p className="label-mono text-bone-500 text-[10px] tracking-wider">
        <T v={{ en: "LIVE ROUND SIMULATION", zh: "回合模拟" }} />
      </p>
      <div className="rounded-xl overflow-hidden border border-void-700/40" style={{ minHeight: 180 }}>
        <canvas
          ref={canvasRef}
          className="w-full block"
          style={{ height: 180 }}
          aria-label="Animated round-by-round simulation of cooperation strategies"
        />
      </div>
      <p className="font-serif text-[11px] text-bone-500/70 leading-relaxed">
        <T
          v={{
            en: "C = cooperate · D = defect · Generous TfT forgives one betrayal to break the spiral",
            zh: "C = 合作 · D = 背叛 · 宽容针锋相对宽恕一次背叛，以打破螺旋",
          }}
        />
      </p>
    </div>
  );
}
