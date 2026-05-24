"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useLang, T } from "./lang";
import { LENSES, ANALYST_QUESTIONS, type AnalystQ } from "./content";

/* ── colour palette cycling across the six lenses ── */
const LENS_ACCENTS: {
  label: string;
  labelDark: string;
  border: string;
  glow: string;
  dot: string;
}[] = [
  {
    label: "text-love-400",
    labelDark: "text-love-300",
    border: "border-love-500/30",
    glow: "shadow-love-500/10",
    dot: "bg-love-500",
  },
  {
    label: "text-warmth-400",
    labelDark: "text-warmth-300",
    border: "border-warmth-500/30",
    glow: "shadow-warmth-500/10",
    dot: "bg-warmth-500",
  },
  {
    label: "text-trust-400",
    labelDark: "text-trust-300",
    border: "border-trust-500/30",
    glow: "shadow-trust-500/10",
    dot: "bg-trust-500",
  },
  {
    label: "text-bond-400",
    labelDark: "text-bond-300",
    border: "border-bond-500/30",
    glow: "shadow-bond-500/10",
    dot: "bg-bond-500",
  },
  {
    label: "text-love-400",
    labelDark: "text-love-300",
    border: "border-love-500/30",
    glow: "shadow-love-500/10",
    dot: "bg-love-500",
  },
  {
    label: "text-warmth-400",
    labelDark: "text-warmth-300",
    border: "border-warmth-500/30",
    glow: "shadow-warmth-500/10",
    dot: "bg-warmth-500",
  },
];

/* ── small decorative rule above each lens card ── */
function LensRule({ accent }: { accent: (typeof LENS_ACCENTS)[0] }) {
  return (
    <div className={`h-px w-10 mb-4 rounded-full opacity-60 ${accent.dot}`} />
  );
}

/* ── stagger state: each card gets a visibility index ── */
type CardState = "hidden" | "visible";

export default function CompassionAnalyst() {
  const { lang } = useLang();

  /* selected question index */
  const [qIdx, setQIdx] = useState(0);
  /* focused lens id — null = six-up grid */
  const [focusedLens, setFocusedLens] = useState<string | null>(null);
  /* per-card reveal state */
  const [cardStates, setCardStates] = useState<CardState[]>(
    LENSES.map(() => "hidden")
  );
  /* text input */
  const [inputVal, setInputVal] = useState("");
  /* whether input was submitted (shows a soft acknowledgement) */
  const [inputFeedback, setInputFeedback] = useState(false);

  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  /* stagger the cards in whenever the question changes */
  const staggerReveal = useCallback(() => {
    /* cancel any in-flight timers */
    timerRefs.current.forEach(clearTimeout);
    timerRefs.current = [];

    /* reset all to hidden */
    setCardStates(LENSES.map(() => "hidden"));

    /* unfocus so we start fresh */
    setFocusedLens(null);

    /* reveal each card 80 ms apart */
    LENSES.forEach((_, i) => {
      const t = setTimeout(() => {
        setCardStates((prev) => {
          const next = [...prev] as CardState[];
          next[i] = "visible";
          return next;
        });
      }, 80 * i + 60);
      timerRefs.current.push(t);
    });
  }, []);

  /* trigger stagger on mount + question change */
  useEffect(() => {
    staggerReveal();
    return () => {
      timerRefs.current.forEach(clearTimeout);
    };
  }, [qIdx, staggerReveal]);

  /* clean up on unmount */
  useEffect(() => {
    return () => {
      timerRefs.current.forEach(clearTimeout);
    };
  }, []);

  const selectedQ: AnalystQ = ANALYST_QUESTIONS[qIdx];

  /* pick the closest curated question by naive keyword overlap */
  function pickClosestQuestion(input: string): number {
    if (!input.trim()) return 0;
    const lower = input.toLowerCase();
    let best = 0;
    let bestScore = -1;
    ANALYST_QUESTIONS.forEach((aq, i) => {
      const qWords = aq.q.en.toLowerCase().split(/\s+/);
      const score = qWords.filter((w) => lower.includes(w)).length;
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    });
    return best;
  }

  function handleInputSubmit(e: React.FormEvent) {
    e.preventDefault();
    const closest = pickClosestQuestion(inputVal);
    setQIdx(closest);
    setInputFeedback(true);
    setTimeout(() => setInputFeedback(false), 3200);
  }

  const isZh = lang === "zh";

  return (
    <section className="w-full py-20 px-4">
      {/* ── section heading ── */}
      <div className="max-w-4xl mx-auto mb-14 text-center">
        {/* eyebrow label */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-8 bg-love-500/40 rounded-full" />
          <span className="label-mono text-love-400 text-xs tracking-widest uppercase">
            <T v={{ en: "AI Layer · Compassion Analyst", zh: "AI 层 · 慈悲分析师" }} />
          </span>
          <span className="h-px w-8 bg-love-500/40 rounded-full" />
        </div>

        <h2
          className={`display text-3xl md:text-4xl lg:text-5xl font-light text-bone-50 leading-tight mb-5 ${isZh ? "zh" : ""} lang-fade`}
          key={lang + "-title"}
        >
          <T v={{ en: "Six Heights, One Question", zh: "六种高度，一个问题" }} />
        </h2>

        <p
          className={`font-serif text-bone-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8 ${isZh ? "zh" : ""} lang-fade`}
          key={lang + "-sub"}
        >
          <T
            v={{
              en: "Each question is read through six irreducible perspectives — not as competing slogans, but as six elevations from which the same truth looks different. No lens is the whole view.",
              zh: "每一个问题都被六种不可化约的视角阅读——不是相互竞争的口号，而是六种不同高度，同一个真相在那里呈现出不同的面貌。没有哪一个镜头是全部的视野。",
            }}
          />
        </p>

        {/* lens legend strip */}
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-2">
          {LENSES.map((lens, i) => {
            const acc = LENS_ACCENTS[i];
            return (
              <span
                key={lens.id}
                className={`label-mono text-[0.65rem] tracking-wide ${acc.label} opacity-70`}
              >
                <T v={lens.label} />
              </span>
            );
          })}
        </div>
      </div>

      {/* ── question selector ── */}
      <div className="max-w-3xl mx-auto mb-14">
        {/* label */}
        <p className="label-mono text-bone-500 text-xs tracking-widest mb-5 text-center uppercase">
          <T v={{ en: "Curated example analyses", zh: "精选示例分析" }} />
        </p>

        {/* question chips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {ANALYST_QUESTIONS.map((aq, i) => {
            const isActive = i === qIdx;
            return (
              <button
                key={i}
                onClick={() => setQIdx(i)}
                className={`
                  group relative text-left px-5 py-4 rounded-2xl border transition-all duration-300
                  ${
                    isActive
                      ? "border-love-500/50 bg-love-500/8 shadow-lg shadow-love-500/8"
                      : "border-void-700/60 bg-void-900/40 hover:border-love-500/25 hover:bg-void-800/60"
                  }
                `}
              >
                {/* active pip */}
                <span
                  className={`absolute top-3.5 right-4 w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "bg-love-400 opacity-100" : "bg-void-600 opacity-0 group-hover:opacity-40"
                  }`}
                />
                <span
                  className={`
                    display text-sm md:text-base font-light leading-snug block transition-colors duration-300
                    ${isActive ? "text-bone-50" : "text-bone-300 group-hover:text-bone-100"}
                    ${isZh ? "zh" : ""} lang-fade
                  `}
                  key={lang + "-q" + i}
                >
                  {aq.q[lang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* soft free-text input */}
        <form
          onSubmit={handleInputSubmit}
          className="relative flex items-center gap-0 rounded-2xl border border-void-700/50 bg-void-900/30 overflow-hidden transition-all duration-300 focus-within:border-love-500/30 focus-within:bg-void-900/50"
        >
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={
              isZh ? "向慈悲分析师提问……" : "Ask the Compassion Analyst…"
            }
            className={`flex-1 bg-transparent px-5 py-3.5 text-sm text-bone-200 placeholder:text-bone-500/50 outline-none font-serif ${isZh ? "zh" : ""}`}
          />
          <button
            type="submit"
            disabled={!inputVal.trim()}
            className="px-5 py-3.5 text-xs label-mono text-bone-500 hover:text-love-300 disabled:opacity-30 transition-colors duration-200"
          >
            <T v={{ en: "ASK", zh: "提问" }} />
          </button>
        </form>

        {/* input feedback */}
        {inputFeedback && (
          <p className="text-center mt-3 text-xs label-mono text-warmth-400/80 animate-pulse">
            <T
              v={{
                en: "Matching to the closest curated analysis…",
                zh: "正匹配至最近的精选分析……",
              }}
            />
          </p>
        )}
      </div>

      {/* ── active question display ── */}
      <div className="max-w-4xl mx-auto mb-10">
        <div className="flex items-start gap-4 px-5 py-5 rounded-2xl bg-void-900/60 border border-love-500/15">
          <span className="mt-0.5 shrink-0 w-6 h-6 rounded-full border border-love-500/40 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-love-400" />
          </span>
          <p
            className={`display text-xl md:text-2xl font-light text-bone-50 leading-snug ${isZh ? "zh" : ""} lang-fade`}
            key={lang + "-activeq"}
          >
            {selectedQ.q[lang]}
          </p>
        </div>
      </div>

      {/* ── lens grid ── */}
      <div
        className={`max-w-4xl mx-auto grid gap-4 transition-all duration-300 ${
          focusedLens
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {LENSES.map((lens, i) => {
          const acc = LENS_ACCENTS[i];
          const answer = selectedQ.answers[lens.id];
          const isVisible = cardStates[i] === "visible";
          const isFocused = focusedLens === lens.id;
          const isDimmed = focusedLens !== null && !isFocused;

          return (
            <div
              key={lens.id}
              className={`
                group relative flex flex-col rounded-2xl border p-6 cursor-pointer
                transition-all duration-500 ease-out
                ${acc.border}
                ${isFocused ? `bg-void-800/80 shadow-2xl ${acc.glow} shadow-[0_0_40px_0px]` : "bg-void-900/50 hover:bg-void-800/60"}
                ${isDimmed ? "opacity-30 scale-[0.98]" : "opacity-100 scale-100"}
                ${isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}
                ${focusedLens === null && isVisible ? "" : ""}
                ${isFocused ? "lg:col-span-3 md:col-span-2 col-span-1" : ""}
              `}
              style={{
                transitionDelay: isVisible ? "0ms" : `${i * 40}ms`,
              }}
              onClick={() =>
                setFocusedLens(isFocused ? null : lens.id)
              }
              role="button"
              tabIndex={0}
              aria-expanded={isFocused}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFocusedLens(isFocused ? null : lens.id);
                }
              }}
            >
              {/* top accent rule */}
              <LensRule accent={acc} />

              {/* lens label + role */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`label-mono text-xs tracking-wider font-medium ${acc.label}`}
                  >
                    <T v={lens.label} />
                  </span>
                  <span
                    className={`w-1 h-1 rounded-full opacity-50 ${acc.dot}`}
                  />
                  <span className="label-mono text-xs text-bone-500/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p
                  className={`text-xs text-bone-500 leading-relaxed ${isZh ? "zh" : ""} lang-fade`}
                  key={lang + "-role-" + lens.id}
                >
                  {lens.role[lang]}
                </p>
              </div>

              {/* divider */}
              <div className="h-px bg-void-700/60 w-full mb-4" />

              {/* answer prose */}
              {answer && (
                <p
                  className={`font-serif text-bone-200 text-sm leading-relaxed flex-1 ${
                    isFocused ? "text-base md:text-[1.05rem] leading-loose" : ""
                  } ${isZh ? "zh" : ""} lang-fade`}
                  key={lang + "-ans-" + lens.id}
                >
                  {answer[lang]}
                </p>
              )}

              {/* focus toggle hint */}
              <div
                className={`mt-5 flex items-center gap-1.5 transition-opacity duration-300 ${
                  isFocused ? "opacity-70" : "opacity-0 group-hover:opacity-40"
                }`}
              >
                <span
                  className={`label-mono text-[0.6rem] tracking-widest ${acc.label} opacity-60`}
                >
                  {isFocused ? (
                    <T v={{ en: "↑ COLLAPSE", zh: "↑ 收起" }} />
                  ) : (
                    <T v={{ en: "↓ EXPAND", zh: "↓ 展开" }} />
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── return to grid button when a lens is focused ── */}
      {focusedLens && (
        <div className="max-w-4xl mx-auto mt-6 flex justify-center">
          <button
            onClick={() => setFocusedLens(null)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-void-700/50 bg-void-900/40 hover:border-love-500/30 hover:bg-void-800/60 transition-all duration-300 group"
          >
            <span className="w-3 h-3 grid grid-cols-2 gap-0.5 opacity-60 group-hover:opacity-90 transition-opacity">
              {[0, 1, 2, 3].map((n) => (
                <span
                  key={n}
                  className="rounded-[1px] bg-bone-300"
                />
              ))}
            </span>
            <span className="label-mono text-xs text-bone-400 group-hover:text-bone-200 transition-colors">
              <T v={{ en: "All six lenses", zh: "六个镜头" }} />
            </span>
          </button>
        </div>
      )}

      {/* ── closing note ── */}
      <div className="max-w-2xl mx-auto mt-16 text-center">
        <div className="h-px bg-gradient-to-r from-transparent via-love-500/20 to-transparent mb-8" />
        <p
          className={`font-serif text-bone-500 text-sm leading-relaxed italic ${isZh ? "zh" : ""} lang-fade`}
          key={lang + "-footer"}
        >
          <T
            v={{
              en: "These analyses are curated thought experiments, not pronouncements. Each lens offers a partial truth. Real understanding lives in the tension between them.",
              zh: "这些分析是精心策划的思想实验，而非权威裁断。每一个镜头都提供一份局部的真相。真正的理解，栖居于它们之间的张力之中。",
            }}
          />
        </p>
      </div>
    </section>
  );
}
