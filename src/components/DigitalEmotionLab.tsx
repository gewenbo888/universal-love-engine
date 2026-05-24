"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { DIGITAL_EMOTION, DigitalItem } from "./content";
import { useLang, T, t } from "./lang";

// ── Palette ────────────────────────────────────────────────────────────────
const HEX = {
  love500: "#ff5d7d",
  love400: "#ff85a0",
  warmth500: "#f6b352",
  warmth400: "#fac97c",
  warmth300: "#ffe1ab",
  trust500: "#3fceac",
  trust400: "#6fdcc3",
  bond500: "#a98bf5",
  rift500: "#6b7a9a",
  rift400: "#8a97b2",
  rift300: "#aab4c9",
  bone50: "#fdf4f1",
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

// Map valence (-100..+100) to a color along the rift→warmth/love spectrum
function valenceColor(valence: number, alpha = 1.0): string {
  if (valence >= 0) {
    // 0 → bone, +100 → warmth500
    const t = valence / 100;
    const r = Math.round(lerp(0xdc, 0xf6, t));
    const g = Math.round(lerp(0xc6, 0xb3, t));
    const b = Math.round(lerp(0xc6, 0x52, t));
    return `rgba(${r},${g},${b},${alpha})`;
  } else {
    // 0 → bone300, -100 → rift500
    const t = (-valence) / 100;
    const r = Math.round(lerp(0xdc, 0x6b, t));
    const g = Math.round(lerp(0xc6, 0x7a, t));
    const b = Math.round(lerp(0xc6, 0x9a, t));
    return `rgba(${r},${g},${b},${alpha})`;
  }
}

// ── Component ──────────────────────────────────────────────────────────────
export default function DigitalEmotionLab() {
  const { lang } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState<string>(DIGITAL_EMOTION[3].id); // outrage, most negative
  const [hovered, setHovered] = useState<string | null>(null);

  const activeId = hovered ?? selected;
  const activeItem = DIGITAL_EMOTION.find((d) => d.id === activeId) ?? DIGITAL_EMOTION[0];

  // Net valence (average)
  const netValence = useMemo(() => {
    const sum = DIGITAL_EMOTION.reduce((s, d) => s + d.valence, 0);
    return Math.round(sum / DIGITAL_EMOTION.length);
  }, []);

  const verdictLabel = useMemo((): { en: string; zh: string } => {
    if (netValence > 20) return { en: "the net pull, today, leans toward connection", zh: "今日的净拉力，倾向于连接" };
    if (netValence < -20) return { en: "the net pull, today, leans toward isolation", zh: "今日的净拉力，倾向于孤立" };
    return { en: "the net pull, today, sits in uncertain tension", zh: "今日的净拉力，悬于不确定的张力之中" };
  }, [netValence]);

  // ── Canvas axis animation ────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx0 = canvas.getContext("2d");
    if (!ctx0) return;
    const ctx: CanvasRenderingContext2D = ctx0;

    let rafId: number;
    const dpr = window.devicePixelRatio || 1;
    let time = 0;
    let W = 0;
    let H = 0;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      W = canvas!.offsetWidth;
      H = canvas!.offsetHeight;
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      ctx!.scale(dpr, dpr);
    }

    function draw() {
      if (!canvas) return;
      ctx!.clearRect(0, 0, W, H);
      time += prefersReduced ? 0.004 : 0.016;

      const PAD = 36;
      const axisY = H * 0.54;
      const axisLeft = PAD;
      const axisRight = W - PAD;
      const axisLen = axisRight - axisLeft;

      // ── Background gradient for the axis track ──────────────────────────
      const axisGrad = ctx!.createLinearGradient(axisLeft, 0, axisRight, 0);
      axisGrad.addColorStop(0, hexAlpha(HEX.rift500, 0.25));
      axisGrad.addColorStop(0.5, hexAlpha(HEX.bone300, 0.07));
      axisGrad.addColorStop(1, hexAlpha(HEX.warmth500, 0.25));
      ctx!.beginPath();
      ctx!.moveTo(axisLeft, axisY);
      ctx!.lineTo(axisRight, axisY);
      ctx!.strokeStyle = axisGrad;
      ctx!.lineWidth = 2;
      ctx!.stroke();

      // ── Center zero line ────────────────────────────────────────────────
      const zeroX = axisLeft + axisLen * 0.5;
      ctx!.beginPath();
      ctx!.moveTo(zeroX, axisY - 14);
      ctx!.lineTo(zeroX, axisY + 14);
      ctx!.strokeStyle = hexAlpha(HEX.bone500, 0.30);
      ctx!.lineWidth = 1;
      ctx!.stroke();

      // ── Net valence marker on axis ──────────────────────────────────────
      const netX = axisLeft + axisLen * ((netValence + 100) / 200);
      const breathe = 0.7 + 0.3 * Math.sin(time * 0.8);
      // Glow under net marker
      const netGrad = ctx!.createRadialGradient(netX, axisY, 0, netX, axisY, 22);
      const netColor = netValence >= 0 ? HEX.warmth500 : HEX.rift400;
      netGrad.addColorStop(0, hexAlpha(netColor, 0.22 * breathe));
      netGrad.addColorStop(1, hexAlpha(netColor, 0));
      ctx!.beginPath();
      ctx!.arc(netX, axisY, 22, 0, Math.PI * 2);
      ctx!.fillStyle = netGrad;
      ctx!.fill();
      // Net dot
      ctx!.beginPath();
      ctx!.arc(netX, axisY, 4, 0, Math.PI * 2);
      ctx!.fillStyle = hexAlpha(netColor, 0.85 * breathe);
      ctx!.fill();

      // ── Individual item markers ─────────────────────────────────────────
      for (let i = 0; i < DIGITAL_EMOTION.length; i++) {
        const item = DIGITAL_EMOTION[i];
        const itemX = axisLeft + axisLen * ((item.valence + 100) / 200);
        const isActive = item.id === activeId;
        const bob = prefersReduced ? 0 : Math.sin(time * 1.1 + i * 1.04) * 3.5;
        const markerY = axisY - 24 - bob;

        // Stem
        ctx!.beginPath();
        ctx!.moveTo(itemX, axisY - 4);
        ctx!.lineTo(itemX, markerY + 7);
        ctx!.strokeStyle = valenceColor(item.valence, isActive ? 0.55 : 0.22);
        ctx!.lineWidth = 1;
        ctx!.stroke();

        // Marker circle
        const mColor = valenceColor(item.valence);
        const mR = isActive ? 7.5 : 5;
        if (isActive) {
          // Outer glow ring
          const mGlow = ctx!.createRadialGradient(itemX, markerY, 0, itemX, markerY, mR * 2.8);
          mGlow.addColorStop(0, valenceColor(item.valence, 0.28));
          mGlow.addColorStop(1, valenceColor(item.valence, 0));
          ctx!.beginPath();
          ctx!.arc(itemX, markerY, mR * 2.8, 0, Math.PI * 2);
          ctx!.fillStyle = mGlow;
          ctx!.fill();
        }
        ctx!.beginPath();
        ctx!.arc(itemX, markerY, mR, 0, Math.PI * 2);
        ctx!.fillStyle = mColor;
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
  }, [activeId, netValence]);

  // ── Interaction: map click/hover to item ──────────────────────────────────
  function xForItem(item: DigitalItem, width: number): number {
    const PAD = 36;
    const axisLen = width - PAD * 2;
    return PAD + axisLen * ((item.valence + 100) / 200);
  }

  function handleCanvasInteraction(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const W = canvas.offsetWidth;
    let closest: DigitalItem | null = null;
    let closestDist = Infinity;
    for (const item of DIGITAL_EMOTION) {
      const ix = xForItem(item, W);
      const dist = Math.abs(mx - ix);
      if (dist < closestDist) {
        closestDist = dist;
        closest = item;
      }
    }
    if (closest && closestDist < 32) {
      if (e.type === "click") setSelected(closest.id);
      if (e.type === "mousemove") setHovered(closest.id);
    }
  }

  return (
    <div className="w-full flex flex-col gap-5">
      {/* Axis label row */}
      <div className="flex justify-between items-center px-0">
        <span className="label-mono text-[0.6rem] text-rift-400 tracking-widest">
          <T v={{ en: "← CORRODES CONNECTION", zh: "← 侵蚀连接" }} />
        </span>
        <span className="label-mono text-[0.6rem] text-warmth-400 tracking-widest">
          <T v={{ en: "DEEPENS CONNECTION →", zh: "深化连接 →" }} />
        </span>
      </div>

      {/* Canvas axis */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          height: "clamp(90px, 14vw, 130px)",
          background: "linear-gradient(160deg, #150a14 0%, #0d0710 100%)",
          border: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ width: "100%", height: "100%", display: "block", cursor: "pointer" }}
          onClick={handleCanvasInteraction}
          onMouseMove={handleCanvasInteraction}
          onMouseLeave={() => setHovered(null)}
        />
        {/* Item label positions */}
        <div className="absolute inset-0 pointer-events-none" style={{ top: 0, left: 0, right: 0, bottom: 0 }}>
          {DIGITAL_EMOTION.map((item) => {
            const pct = ((item.valence + 100) / 200) * 100;
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                className="absolute"
                style={{
                  left: `${pct}%`,
                  bottom: "6px",
                  transform: "translateX(-50%)",
                  maxWidth: "80px",
                  textAlign: "center",
                }}
              >
                <span
                  className={`label-mono text-[0.52rem] leading-tight block transition-all ${
                    isActive ? "text-bone-100" : "text-bone-500/50"
                  } ${lang === "zh" ? "zh" : ""}`}
                  style={{ textShadow: "0 1px 4px rgba(13,7,16,0.9)" }}
                >
                  {item.label[lang]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected item panel */}
      <div
        className="rounded-xl p-5 flex flex-col gap-4 transition-all"
        style={{
          background: "rgba(21,10,20,0.85)",
          border: "1px solid rgba(255,255,255,0.055)",
          boxShadow: `0 0 40px -20px ${activeItem.valence >= 0 ? "rgba(246,179,82,0.15)" : "rgba(107,122,154,0.18)"}`,
        }}
      >
        {/* Item title + valence badge */}
        <div className="flex items-start gap-3 flex-wrap">
          <h3
            className={`display text-[1.05rem] font-medium flex-1 ${lang === "zh" ? "zh" : ""} lang-fade`}
            key={lang}
            style={{ color: valenceColor(activeItem.valence, 0.95) }}
          >
            {activeItem.label[lang]}
          </h3>
          <span
            className="label-mono text-[0.65rem] px-2.5 py-0.5 rounded-full border shrink-0"
            style={{
              color: valenceColor(activeItem.valence, 0.9),
              borderColor: valenceColor(activeItem.valence, 0.3),
              background: valenceColor(activeItem.valence, 0.08),
            }}
          >
            {activeItem.valence > 0 ? "+" : ""}
            {activeItem.valence}
          </span>
        </div>

        {/* Double-edged panel: connects ↔ corrodes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            className="rounded-lg p-3.5"
            style={{ background: "rgba(63,206,172,0.06)", border: "1px solid rgba(63,206,172,0.15)" }}
          >
            <span className="label-mono text-[0.58rem] text-trust-400 tracking-widest block mb-2">
              <T v={{ en: "CONNECTS", zh: "连接之处" }} />
            </span>
            <p
              className={`font-serif text-[0.78rem] leading-relaxed text-bone-300 ${lang === "zh" ? "zh" : ""} lang-fade`}
              key={`c-${lang}`}
            >
              {activeItem.connects[lang]}
            </p>
          </div>
          <div
            className="rounded-lg p-3.5"
            style={{ background: "rgba(107,122,154,0.07)", border: "1px solid rgba(107,122,154,0.20)" }}
          >
            <span className="label-mono text-[0.58rem] text-rift-400 tracking-widest block mb-2">
              <T v={{ en: "CORRODES", zh: "侵蚀之处" }} />
            </span>
            <p
              className={`font-serif text-[0.78rem] leading-relaxed text-bone-300 ${lang === "zh" ? "zh" : ""} lang-fade`}
              key={`r-${lang}`}
            >
              {activeItem.corrodes[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* Item selector chips */}
      <div className="flex flex-wrap gap-2">
        {DIGITAL_EMOTION.map((item) => {
          const isActive = item.id === selected;
          return (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`label-mono text-[0.64rem] px-2.5 py-1 rounded-full border transition-all ${lang === "zh" ? "zh" : ""}`}
              style={{
                color: isActive ? valenceColor(item.valence, 0.95) : HEX.bone500,
                borderColor: isActive
                  ? valenceColor(item.valence, 0.4)
                  : "rgba(255,255,255,0.07)",
                background: isActive ? valenceColor(item.valence, 0.09) : "transparent",
              }}
            >
              {item.label[lang]}
              <span
                className="ml-1.5 font-mono text-[0.58rem] opacity-70"
              >
                {item.valence > 0 ? "+" : ""}
                {item.valence}
              </span>
            </button>
          );
        })}
      </div>

      {/* Net verdict */}
      <div
        className="rounded-xl px-5 py-4 flex items-center gap-4"
        style={{
          background: "rgba(21,10,20,0.6)",
          border: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="flex flex-col gap-0.5 flex-1">
          <span className="label-mono text-[0.58rem] text-bone-500 tracking-widest">
            <T v={{ en: "NET DIGITAL VALENCE", zh: "数字情感净值" }} />
          </span>
          <p
            className={`font-serif text-[0.76rem] text-bone-300 italic ${lang === "zh" ? "zh" : ""} lang-fade`}
            key={`v-${lang}`}
          >
            <T v={verdictLabel} />
          </p>
        </div>
        <div className="flex flex-col items-end shrink-0">
          <span
            className="font-mono text-xl font-bold"
            style={{ color: valenceColor(netValence, 0.9) }}
          >
            {netValence > 0 ? "+" : ""}
            {netValence}
          </span>
          <span className="label-mono text-[0.55rem] text-bone-500">
            <T v={{ en: "avg. valence", zh: "均值" }} />
          </span>
        </div>
      </div>
    </div>
  );
}
