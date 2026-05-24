"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, CONCEPTS } from "./content";

import ResonanceField from "./ResonanceField";
import EmpathyEvolutionTimeline from "./EmpathyEvolutionTimeline";
import EmpathyBrain from "./EmpathyBrain";
import RelationshipNetwork from "./RelationshipNetwork";
import CompassionCircle from "./CompassionCircle";
import SacrificeMeaning from "./SacrificeMeaning";
import CohesionFragmentationSim from "./CohesionFragmentationSim";
import DigitalEmotionLab from "./DigitalEmotionLab";
import SyntheticEmpathyMap from "./SyntheticEmpathyMap";
import CooperationMap from "./CooperationMap";
import CompassionModel from "./CompassionModel";
import RecursiveLoveEngine from "./RecursiveLoveEngine";
import CompassionAnalyst from "./CompassionAnalyst";

const VIS: Record<string, ReactNode> = {
  origin: <EmpathyEvolutionTimeline />,
  biology: <EmpathyBrain />,
  bonding: <RelationshipNetwork />,
  moral: <CompassionCircle />,
  sacrifice: <SacrificeMeaning />,
  conflict: <CohesionFragmentationSim />,
  digital: <DigitalEmotionLab />,
  ai: <SyntheticEmpathyMap />,
  cooperation: <CooperationMap />,
};

const NAV: { id: string; en: string; zh: string }[] = [
  { id: "origin", en: "Origin", zh: "起源" },
  { id: "biology", en: "Biology", zh: "生物" },
  { id: "bonding", en: "Bonds", zh: "联结" },
  { id: "moral", en: "Circle", zh: "道德圈" },
  { id: "conflict", en: "Conflict", zh: "冲突" },
  { id: "cooperation", en: "Cooperation", zh: "合作" },
  { id: "model", en: "Model", zh: "模型" },
  { id: "engine", en: "Engine", zh: "引擎" },
  { id: "analyst", en: "Analyst", zh: "分析" },
];

function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <defs>
        <radialGradient id="logo-g" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#ffe1ab" />
          <stop offset="42%" stopColor="#ff85a0" />
          <stop offset="100%" stopColor="#a98bf5" />
        </radialGradient>
      </defs>
      <path
        d="M16 25.5 C 7.5 19.5 6 13.8 9.4 11 C 12 8.9 15 10.4 16 12.6 C 17 10.4 20 8.9 22.6 11 C 26 13.8 24.5 19.5 16 25.5 Z"
        fill="none"
        stroke="url(#logo-g)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="12.4" cy="14.4" r="1.7" fill="#ff85a0" />
      <circle cx="19.6" cy="14.4" r="1.7" fill="#a98bf5" />
      <line x1="12.4" y1="14.4" x2="19.6" y2="14.4" stroke="#fac97c" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function Header() {
  const { lang } = useLang();
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-love-500/12 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-md border border-love-500/25 bg-void-800">
          <Logo />
        </div>
        <div className="leading-tight">
          <div className="display text-base text-bone-50">Universal Love Engine</div>
          <div className="zh text-[0.6rem] text-bone-500">普世之爱引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-bone-500 lg:flex">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className="hover:text-love-300">
            {lang === "zh" ? n.zh : n.en}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a
          href="https://psyverse.fun"
          className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-warmth-400 hover:text-love-300 sm:block"
        >
          ← Psyverse
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0">
        <ResonanceField />
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/30 via-transparent to-void-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · love as the coordination technology of conscious systems</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-bone-500">
          EN · 中文 · empathy × trust × compassion × cooperation × moral expansion × ai empathy × planetary harmony
        </div>
        <h1 className="display mt-6 text-6xl leading-[0.92] text-bone-50 md:text-8xl">
          Universal Love <span className="glow-text">Engine</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-bone-200 md:text-5xl">普世之爱引擎</h2>

        <p className="mt-9 max-w-2xl font-serif text-lg leading-relaxed text-bone-100 md:text-xl">
          <T
            v={{
              en: "Love did not begin as poetry. It began as a problem of survival — how to make one self reliably spend itself on another. This is a bilingual atlas of compassion, empathy, trust and cooperation, read not as soft sentiment but as the deepest coordination technology conscious beings have ever found.",
              zh: "爱并非始于诗。它始于一个生存难题——如何让一个自我，可靠地为另一个耗费自己。这是一部关于慈悲、共情、信任与合作的双语图志，把爱读作的，不是柔软的情绪，而是有意识的存在所曾找到的、最深层的协调技术。",
            }}
          />
        </p>

        <div className="mt-10 max-w-2xl rounded-lg border border-love-500/15 bg-void-900/70 p-6 backdrop-blur">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 font-serif text-xl leading-relaxed text-bone-50 md:text-2xl">
            <T
              v={{
                en: "Love may not be merely emotion. It may be alignment and resonance between conscious systems — the state in which one mind's flourishing is wired into another's. As intelligence and power keep growing, the future may hinge on whether empathy grows with them.",
                zh: "爱或许不只是情感。它或许是意识系统之间的对齐与共鸣——在这一状态中，一个心智的繁盛被接入另一个心智之中。当智能与权力持续增长，未来或许系于：共情，是否随之一同增长。",
              }}
            />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-bone-500">
          <span>10 systems · 十大系统</span>
          <span>1 unified model · 一个统一模型</span>
          <span>the circle of who counts keeps widening</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({
  num,
  id,
  title,
  sub,
  body,
  vis,
  concepts,
}: {
  num: string;
  id: string;
  title: any;
  sub: any;
  body: any;
  vis?: ReactNode;
  concepts?: { t: any; d: any }[];
}) {
  const { lang } = useLang();
  return (
    <section id={id} className="relative border-t border-love-500/10 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-love-500/30">{num}</span>
          <div>
            <h2 className="display text-4xl text-bone-50 md:text-5xl">
              <T v={title} />
            </h2>
            <h3 className="mt-1 text-lg text-warmth-400">
              <T v={sub} />
            </h3>
          </div>
        </div>
        <div className="mt-5 rule-warm opacity-60" />
        <p className="mt-8 max-w-3xl font-serif text-lg leading-relaxed text-bone-200">
          <T v={body} />
        </p>
        {vis && <div className="mt-12">{vis}</div>}
        {concepts && (
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {concepts.map((c, i) => (
              <div key={i} className="card rounded-xl p-5">
                <div key={`t-${lang}`} className={`display text-lg text-love-300 lang-fade ${lang === "zh" ? "zh" : ""}`}>
                  {c.t[lang]}
                </div>
                <p key={`d-${lang}`} className={`mt-2 text-sm leading-relaxed text-bone-300 lang-fade ${lang === "zh" ? "zh" : ""}`}>
                  {c.d[lang]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Body() {
  const { lang } = useLang();
  const unified = SECTIONS.find((s) => s.id === "unified")!;
  return (
    <main className="relative bg-void-950 text-bone-100">
      <Header />
      <Hero />

      {/* marquee */}
      <div className="overflow-hidden border-y border-love-500/12 bg-void-900/60 py-2.5">
        <div className="whitespace-nowrap font-mono text-[0.64rem] uppercase tracking-[0.3em] text-warmth-400/80">
          {(lang === "zh"
            ? "共情 · 信任 · 慈悲 · 合作 · 仁 · 兼爱 · 慈悲 · 圣爱 · 道德之圆不断扩大 · 爱是意识系统之间的对齐与共鸣 · 当权力增长，共情能否随之一同增长 · "
            : "EMPATHY · TRUST · COMPASSION · COOPERATION · 仁 · 慈悲 · AGÁPĒ · THE CIRCLE OF WHO COUNTS KEEPS WIDENING · LOVE IS ALIGNMENT BETWEEN CONSCIOUS SYSTEMS · WILL EMPATHY GROW AS FAST AS POWER · ").repeat(2)}
        </div>
      </div>

      {/* sections 01–09 */}
      {SECTIONS.filter((s) => s.id !== "unified").map((s) => (
        <SectionBlock
          key={s.id}
          num={s.num}
          id={s.id}
          title={s.title}
          sub={s.sub}
          body={s.body}
          vis={VIS[s.id]}
          concepts={CONCEPTS[s.id]}
        />
      ))}

      {/* The Golden Rule interlude */}
      <section id="golden-rule" className="relative border-t border-love-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="label-mono">The shared root · 共同的根 · the ethic of reciprocity</div>
          <p className="mx-auto mt-7 max-w-3xl font-serif text-2xl leading-relaxed text-bone-50 md:text-3xl">
            <T
              v={{
                en: "“What you do not wish for yourself, do not do to others.” The same rule surfaces independently in Confucius, the Buddha, Hillel, Jesus, and a dozen traditions that never met — the closest thing our species has to a universal moral discovery.",
                zh: "「己所不欲，勿施于人。」同一条法则，在孔子、佛陀、希勒尔、耶稣，以及十多个素未谋面的传统中，各自独立地浮现——这是我们这个物种最接近「一项普世道德发现」之物。",
              }}
            />
          </p>
          <p className="mt-7 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-bone-500">
            confucius · 论语 · the buddha · hillel · jesus · kant · the ethic of reciprocity
          </p>
        </div>
      </section>

      {/* unified meta-model */}
      <section id="model" className="relative border-t border-love-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-baseline gap-4">
            <span className="display text-5xl text-love-500/30">{unified.num}</span>
            <div>
              <h2 className="display text-4xl text-bone-50 md:text-5xl">
                <T v={unified.title} />
              </h2>
              <h3 className="mt-1 text-lg text-warmth-400">
                <T v={unified.sub} />
              </h3>
            </div>
          </div>
          <div className="mt-5 rule-warm opacity-60" />
          <p className="mt-8 max-w-3xl font-serif text-lg leading-relaxed text-bone-200">
            <T v={unified.body} />
          </p>
          <div className="mt-8 max-w-3xl rounded-lg border border-warmth-500/20 bg-void-900/60 p-5">
            <div className="label-mono" style={{ color: "#ffe1ab" }}>Meta-model · 元模型</div>
            <p className="mt-2 font-mono text-sm leading-relaxed text-bone-200">
              {lang === "zh"
                ? "文明慈悲度 = 共情 + 信任 + 情感同步 + 道德扩展 + 合作能力 + 对共有意识的承认 + 减少任意伤害"
                : "Civilizational Compassion = Empathy + Trust + Emotional Synchronization + Moral Expansion + Cooperation Capacity + Recognition of Shared Consciousness + Reduction of Arbitrary Harm"}
            </p>
          </div>
          <div className="mt-12">
            <CompassionModel />
          </div>
        </div>
      </section>

      {/* recursive engine */}
      <section id="engine" className="relative border-t border-love-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">The recursive engine · 递归引擎</div>
          <h2 className="display mt-3 text-4xl text-bone-50 md:text-5xl">
            <T v={{ en: "How Love Evolves Across Eight Scales", zh: "爱如何跨越八个尺度演化" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-bone-200">
            <T
              v={{
                en: "Run the same seven forces forward through every scale — from a cell caring for its copy, through family, society, religion, civilisation, digital networks and synthetic minds, to a possible planetary intelligence. Watch which dimensions of compassion rise, which collapse, and how the circle of who counts re-opens at each new size.",
                zh: "让同样的七种力量在每一个尺度上向前运行——从一个照护自身拷贝的细胞，经家庭、社会、宗教、文明、数字网络与合成心智，直到一种可能的行星智能。看慈悲的哪些维度上升，哪些崩塌，以及「谁算数」之圆，如何在每一个新的尺度上重新打开。",
              }}
            />
          </p>
          <div className="mt-12">
            <RecursiveLoveEngine />
          </div>
        </div>
      </section>

      {/* AI layer */}
      <section id="analyst" className="relative border-t border-love-500/10 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">AI layer · 人工智能层</div>
          <h2 className="display mt-3 text-4xl text-bone-50 md:text-5xl">
            <T v={{ en: "The Compassion Analyst", zh: "慈悲分析师" }} />
          </h2>
          <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-bone-200">
            <T
              v={{
                en: "Ask a real question about love, empathy or trust, and hear it answered through six lenses at once — philosopher, psychologist, neuroscientist, ethicist, relationship analyst and civilisation systems thinker. Not sentimental clichés, but the structure of the question, seen from six heights.",
                zh: "提出一个关于爱、共情或信任的真实问题，听它同时从六重视角被回答——哲学家、心理学家、神经科学家、伦理学家、关系分析师，与文明系统思想者。不是煽情的套话，而是这个问题的结构，从六种高度被看见。",
              }}
            />
          </p>
          <div className="mt-12">
            <CompassionAnalyst />
          </div>
        </div>
      </section>

      {/* closing */}
      <section className="relative border-t border-love-500/10 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 h-px w-40 rule-warm" />
          <h2 className="display text-4xl leading-snug text-bone-50 md:text-6xl">
            <T
              v={{
                en: "Love is not merely emotion. It may be civilisation's deepest coordination technology.",
                zh: "爱不只是情感。它或许是文明最深层的协调技术。",
              }}
            />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl font-serif text-lg leading-relaxed text-bone-300">
            <T
              v={{
                en: "Across biology, neuroscience, ethics, history and the mathematics of cooperation, the same pattern returns. Love is alignment and resonance between conscious systems — and the arc of civilisation is the slow widening of the circle of beings to whom that resonance extends. As our intelligence and power keep growing, the future may depend on a single question: whether our capacity to recognise each other, reduce suffering and cooperate across difference can grow just as fast.",
                zh: "穿越生物学、神经科学、伦理、历史与合作的数学，同一个模式一再回返。爱是意识系统之间的对齐与共鸣——而文明的弧线，是「这份共鸣所延展及的存在之圆」的缓慢扩大。当我们的智能与权力持续增长，未来或许取决于一个问题：我们彼此承认、减少苦难、跨越差异而合作的能力，能否同样快地增长。",
              }}
            />
          </p>
          <p className="mt-10 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-warmth-400/70">
            Universal Love Engine · 普世之爱引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-love-500/12 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-bone-50">Universal Love Engine</div>
            <div className="zh mt-1 text-sm text-bone-300">普世之爱引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone-500">
              <T
                v={{
                  en: "How empathy, trust, compassion, cooperation and AI empathy converge into one model of love as the coordination technology that lets conscious systems align, find meaning and flourish together.",
                  zh: "共情、信任、慈悲、合作与 AI 共情，如何汇聚成一个模型——关于爱作为协调技术，如何让意识系统对齐、寻得意义、共同繁盛。",
                }}
              />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-bone-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-love-300">
                    {s.num} · <T v={s.title} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-bone-300">
              <li><a href="https://human-rights-engine.psyverse.fun" className="hover:text-love-300">Human Rights Engine · 人权引擎</a></li>
              <li><a href="https://happiness-engine.psyverse.fun" className="hover:text-love-300">Happiness Engine · 幸福引擎</a></li>
              <li><a href="https://equality-engine.psyverse.fun" className="hover:text-love-300">Equality Engine · 平等引擎</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-warmth-400 hover:text-love-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-warm" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-bone-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · an atlas of compassion</div>
        </div>
      </footer>
    </main>
  );
}

export default function UniversalLoveEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
