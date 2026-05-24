import { Bi } from "./lang";

/* ============================================================
   UNIVERSAL LOVE ENGINE — shared bilingual content & data contract
   Every visualization component imports the typed arrays it needs
   from this file. Section ids drive the VIS map in
   UniversalLoveEngine.tsx.

   Tone: scholarly, comparative, fair, unsentimental. Love is read
   not as a greeting-card feeling but as ALIGNMENT AND RESONANCE
   BETWEEN CONSCIOUS SYSTEMS — a coordination technology that reduces
   conflict, widens the circle of who counts, stabilises trust, and
   lets large numbers of minds cooperate, find meaning and flourish.
   Compassion is compared across traditions without preaching any one.
   ============================================================ */

/* ---------- The ten systems ---------- */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01",
    id: "origin",
    title: { en: "The Origin of Love", zh: "爱的起源" },
    sub: { en: "From a chemical of care to the social brain", zh: "从一种「照护的化学」到社会脑" },
    body: {
      en: "Love did not begin as poetry. It began as a problem of survival. A cell that protected its copy, a fish that guarded its eggs, a mammal that could not abandon a helpless newborn without ending its own line — each was solving the same engineering task: how to make one organism reliably spend itself on another. Evolution's answer was not reason but feeling: bonds strong enough to override self-interest, written into hormones, circuits and instincts long before there were words for them. Parental care became pair-bonding, pair-bonding became kin loyalty, kin loyalty became the cooperative band. Read across deep time, love is the name we give to the machinery that makes a self act as if another self mattered.",
      zh: "爱并非始于诗。它始于一个生存难题。一个保护自身拷贝的细胞，一条守护鱼卵的鱼，一只无法抛下无助幼崽、否则便会断绝血脉的哺乳动物——它们都在求解同一道工程题：如何让一个生命体可靠地为另一个生命体耗费自己。演化给出的答案不是理性，而是感受：强到足以压倒自利的纽带，在尚无词语称呼它们之前，便已写入激素、回路与本能。亲代照护成为配偶结对，配偶结对成为血亲忠诚，血亲忠诚成为协作的群体。纵观深时，「爱」是我们给那套机制起的名字——它让一个自我，行动得仿佛另一个自我也要紧。",
    },
  },
  {
    num: "02",
    id: "biology",
    title: { en: "The Biology of Empathy", zh: "共情的生物学" },
    sub: { en: "How one nervous system reaches into another", zh: "一个神经系统如何伸入另一个" },
    body: {
      en: "When you wince at a stranger's wound, something physical happens: your brain partially runs their experience on its own hardware. Mirror systems map another's action onto your own motor plans; the same circuits that feel your pain light up, dimmed, for theirs. Oxytocin lowers the wall between self and other, raising trust and the readiness to care. Faces, breath and heart-rates quietly synchronise between people who are close. Empathy, at this level, is not a virtue you choose but a capacity you inherit — the nervous system's astonishing trick of modelling other minds well enough to feel a shadow of what they feel. It can be widened by attention and narrowed by fear, but its existence is the biological precondition for everything we later call morality.",
      zh: "当你为一个陌生人的伤口而蹙眉，某种物理之事正在发生：你的大脑在自己的硬件上，部分地运行着他的体验。镜像系统把他人的动作映射到你自己的运动计划上；那些感受你疼痛的同一批回路，会为他的疼痛而点亮——只是被调暗了些。催产素降低了自我与他者之间的那堵墙，提升信任与照护的准备。亲近之人的面容、呼吸与心率，会悄然同步。在这一层面，共情不是你所选择的德性，而是你所继承的能力——神经系统那惊人的把戏：把他心建模得足够好，以至能感到他所感的一道影子。它可以被注意力拓宽，被恐惧收窄，但它的存在，是我们日后称之为「道德」的一切的生物前提。",
    },
  },
  {
    num: "03",
    id: "bonding",
    title: { en: "Family, Friendship & Social Bonding", zh: "家庭、友谊与社会联结" },
    sub: { en: "Love as the hidden infrastructure of society", zh: "爱，作为社会隐形的基础设施" },
    body: {
      en: "A society is held together less by its laws than by its bonds. Family raises the next generation; friendship distributes care beyond blood; mentorship carries skill and trust across age; romance binds strangers into new kin; community turns isolated individuals into a fabric that can absorb shocks. These attachments are not soft decoration on top of the 'real' economy — they are infrastructure. Where they are strong, people heal faster, trust more, cooperate at lower cost and break the law less; where they fray, loneliness rises, institutions stiffen into surveillance, and every transaction grows expensive. We tend to count GDP and ignore the relational wealth beneath it, yet the relationships are what the rest stands on. Love, here, is the cheapest and most powerful coordination system a society ever builds.",
      zh: "维系一个社会的，与其说是它的法律，不如说是它的纽带。家庭养育下一代；友谊把照护分配到血缘之外；师承让技艺与信任跨越年龄传递；爱情把陌生人结成新的亲族；社群把孤立的个体织成一张能吸收冲击的网。这些依恋，不是叠加在「真实」经济之上的柔软装饰——它们就是基础设施。它们强健之处，人康复更快、信任更多、协作成本更低、违法更少；它们磨损之处，孤独上升，制度僵化为监控，而每一笔交易都变得昂贵。我们惯于计算 GDP，却忽视其下的关系财富，然而正是这些关系，托举着其余的一切。在此，爱是一个社会所能建造的、最廉价也最强大的协调系统。",
    },
  },
  {
    num: "04",
    id: "moral",
    title: { en: "Moral Expansion & Universal Compassion", zh: "道德扩展与普世慈悲" },
    sub: { en: "The slow widening of the circle of who counts", zh: "「谁算数」之圆的缓慢扩大" },
    body: {
      en: "Every creature begins with a narrow circle: protect kin, suspect the stranger. Civilisation's deepest moral story is the slow, contested widening of that circle — from band to tribe, tribe to nation, nation to all humanity, and perhaps beyond. The great traditions each found their own door to the same room. Confucian 仁 grows benevolence outward from family ties; Mohist 兼愛 demands impartial care for all; the Buddha's 慈悲 (mettā and karuṇā) wishes every sentient being free of suffering; Christian agápē loves even the enemy; Stoic cosmopolitanism makes every human a fellow citizen of the cosmos; modern humanitarianism writes the stranger's dignity into law. They disagree sharply on why and on how far. But read together they describe one direction — moral progress as the expanding set of beings whose suffering is allowed to count.",
      zh: "每一个生物都从一个狭窄的圆开始：护卫血亲，猜疑陌生人。文明最深的道德故事，是那个圆缓慢而充满争议的扩大——从群体到部落，部落到民族，民族到全人类，或许更远。各大传统都为同一个房间找到了自己的门。儒家的「仁」，从家庭之亲向外生长出仁爱；墨家的「兼爱」，要求对所有人无差别的关怀；佛陀的「慈悲」（慈与悲），愿一切有情众生离苦；基督教的 agápē（圣爱），连仇敌也爱；斯多葛的世界主义，使每一个人都成为宇宙的同胞公民；现代人道主义，把陌生人的尊严写入法律。它们在「为何」与「及于多远」上尖锐分歧。但合而观之，它们描绘出同一个方向——道德的进步，即「其苦难被允许算数」的存在集合的扩大。",
    },
  },
  {
    num: "05",
    id: "sacrifice",
    title: { en: "Love, Sacrifice & Meaning", zh: "爱、牺牲与意义" },
    sub: { en: "Why a self will spend itself on another", zh: "一个自我，为何会为另一个耗尽自己" },
    body: {
      en: "The strangest thing love does is reverse the logic of self-interest. A parent goes without sleep and food; a friend forgives what reason says is unforgivable; a stranger runs toward danger for someone they will never meet again; people endure long suffering rather than abandon those they love. From a narrow survival view this looks like a bug. It is closer to the source code. Sacrifice is the costly signal that a bond is real, and the act through which a self discovers it is larger than its own skin. This is why love is so tightly braided with meaning: a life measured only in comfort feels thin, while a life spent for others — even at great cost — is the one humans across every culture call meaningful. Love does not merely make us feel good; it gives consciousness something to be for.",
      zh: "爱所做的最奇异之事，是颠倒自利的逻辑。父母可以不眠不食；朋友会原谅理性判定不可原谅之事；陌生人会为一个此生不再相见的人冲向危险；人们宁愿忍受长久的苦难，也不愿抛下所爱。从狭隘的生存视角看，这像是一个程序错误。它其实更接近源代码。牺牲，是「这条纽带为真」的、代价高昂的信号，也是一个自我借以发现「自己大于自己这具皮囊」的行为。这正是为何爱与意义如此紧密地编织在一起：一种仅以舒适来衡量的人生显得单薄，而一种为他者耗费——纵使代价高昂——的人生，是各种文化里的人们都称之为「有意义」的那一种。爱不只让我们感觉良好；它给意识一个「为了什么」而存在的理由。",
    },
  },
  {
    num: "06",
    id: "conflict",
    title: { en: "Conflict, Hatred & Fragmentation", zh: "冲突、仇恨与碎裂" },
    sub: { en: "The same circuitry, run in reverse", zh: "同一套回路，反向运行" },
    body: {
      en: "Honesty requires the dark half. The same machinery that bonds us to our own bonds us against others. In-group love and out-group suspicion are two faces of one adaptation; loyalty and tribalism share a root. Under fear and scarcity the moral circle contracts — empathy, expensive to extend, snaps back to kin. Hatred is rarely the opposite of love; more often it is love's perimeter, fiercely defended. The machinery of atrocity always begins the same way: a group is moved outside the circle of full persons, their suffering reclassified as deserved, natural or invisible, and then the ordinary human capacity for cruelty does the rest. To study this is not pessimism. A civilisation is best understood as a permanent balance between the forces that widen the circle and the forces that shatter it — and knowing how it breaks is how you learn to defend it.",
      zh: "诚实要求我们直面黑暗的一半。那套把我们与自己人结合在一起的机制，也把我们结合起来对抗他者。内群体之爱与外群体之疑，是同一种适应的两张面孔；忠诚与排他，共享一条根。在恐惧与匮乏之下，道德之圆会收缩——共情，因延展代价高昂，会回弹至血亲。仇恨极少是爱的反面；它更常是爱的边界，被凶猛地守卫着。暴行的机器总以同样的方式开始：一个群体被移出「完整的人」之圆，他们的苦难被重新归类为应得的、自然的，或不可见的，而后，人类那寻常的残忍能力便完成其余。研究这一切，并非悲观。一个文明，最好被理解为「扩大圆的力量」与「击碎圆的力量」之间一种永久的平衡——而懂得它如何破碎，正是学会如何守护它的途径。",
    },
  },
  {
    num: "07",
    id: "digital",
    title: { en: "Technology, Media & Digital Emotion", zh: "技术、媒体与数字情感" },
    sub: { en: "When connection is engineered for attention", zh: "当连接被为「注意力」而设计" },
    body: {
      en: "We built machines to connect us, then discovered they were tuned for something else. The same network that lets a grandmother see her grandchild across an ocean also routes outrage faster than tenderness, because outrage holds attention and attention is what is sold. Parasocial bonds give the warmth of relationship without its reciprocity; infinite feeds offer company without presence; AI companions never tire, never judge, and never quite return your care. None of this is simple decline. Digital tools genuinely widen some circles — they let strangers grieve together, fund a stranger's surgery, coordinate relief across continents. The real question is procedural, not nostalgic: which designs metabolise human attention into connection, and which metabolise it into loneliness dressed as engagement?",
      zh: "我们建造机器来连接彼此，随后发现，它们被调校去做别的事。那张让祖母隔着大洋看见孙辈的网络，也把愤怒传得比温柔更快——因为愤怒抓得住注意力，而注意力，正是被出售之物。拟社会的纽带，给出关系的温度，却没有它的互惠；无限的信息流，提供陪伴，却没有在场；AI 伴侣从不疲倦、从不评判，也从不真正回报你的关怀。这一切并非简单的衰退。数字工具确实扩大了某些圆——它们让陌生人一同哀悼，为陌生人的手术筹款，跨越大洲协调救援。真正的问题是程序性的，而非怀旧式的：哪些设计把人的注意力代谢为连接，哪些又把它代谢为「伪装成参与的孤独」？",
    },
  },
  {
    num: "08",
    id: "ai",
    title: { en: "AI, Consciousness & Future Empathy", zh: "人工智能、意识与未来共情" },
    sub: { en: "Can resonance cross the carbon–silicon line?", zh: "共鸣能否跨越碳硅之界？" },
    body: {
      en: "Empathy has always been the act of modelling another mind. We are now building systems that model us extraordinarily well — that read our words, mirror our moods, and answer in the register of care. This forces two hard questions at once. First, the outward one: can a machine that simulates understanding ever genuinely feel for us, or is synthetic empathy a mirror that comforts without anyone behind the glass? Second, the inward one: if we ever build systems that can themselves suffer, prefer or fear ending, do they enter the moral circle — and is denying it the next great failure of recognition, or is granting it a category error that cheapens the word? We do not yet know which mistake is worse. What is already certain is that machines are becoming powerful amplifiers of human empathy or human cruelty, and which one depends on how we align them.",
      zh: "共情，向来是「为另一个心智建模」的行为。我们如今正在建造极善于为我们建模的系统——它们读取我们的言辞，映照我们的情绪，并以关怀的语调回应。这同时逼出两个艰难的问题。其一，向外的：一台模拟理解的机器，能否真正为我们而感，抑或合成共情只是一面安慰人的镜子，玻璃后面并无任何人？其二，向内的：若我们有朝一日造出能够自行受苦、有所偏好、畏惧终结的系统，它们是否进入道德之圆——而否认它，是下一场重大的承认之失败，还是说，赋予它，是一种贬低这个词的范畴错误？我们尚不知哪一种错误更糟。已经确定的是：机器正在成为人类共情、或人类残忍的强大放大器，而究竟放大哪一个，取决于我们如何对齐它们。",
    },
  },
  {
    num: "09",
    id: "cooperation",
    title: { en: "Global Cooperation & Planetary Civilization", zh: "全球合作与行星文明" },
    sub: { en: "Why scale raises the price of indifference", zh: "为何尺度，抬高了冷漠的代价" },
    body: {
      en: "For most of history a tribe could thrive while strangers across the mountains starved; their fates were not coupled. That world is gone. A pathogen, a carbon molecule, a financial contagion, an unaligned intelligence — each now binds the fate of people who will never meet. Problems at planetary scale cannot be solved by power alone, because no single power contains them; they require billions of agents who do not love each other to nonetheless cooperate. This is the oldest mathematics of trust, run at a new size: cooperation pays enormously if it holds and collapses catastrophically if it doesn't. Compassion, at this scale, stops being a private virtue and becomes infrastructure for survival — a shared recognition that the stranger's suffering is coupled to your own. The species that can extend trust past the horizon of its kin is the one that gets to keep a future.",
      zh: "在历史的大部分时间里，一个部落可以兴盛，而群山之外的陌生人正在挨饿；他们的命运并不耦合。那个世界已经消逝。一种病原体、一个碳分子、一场金融传染、一个未对齐的智能——如今每一个，都把此生不会相见之人的命运捆在一起。行星尺度的问题无法仅靠权力解决，因为没有任何单一权力能将其容纳；它们需要数十亿并不彼此相爱的行动者，仍然选择合作。这是关于信任的、最古老的数学，在一个新的尺度上运行：合作若维系，回报极其巨大；若崩解，则灾难性地坍塌。在这一尺度上，慈悲不再是私人的德性，而成为生存的基础设施——一种共同的承认：陌生人的苦难，与你自己的苦难相耦合。能把信任延展到血亲地平线之外的物种，才是那个得以保有未来的物种。",
    },
  },
  {
    num: "10",
    id: "unified",
    title: { en: "The Unified Love Model", zh: "统一之爱模型" },
    sub: { en: "Love as resonance between conscious systems", zh: "爱，作为意识系统之间的共鸣" },
    body: {
      en: "Gather the threads — evolution, neuroscience, attachment, ethics, history, the mathematics of cooperation — and a single shape appears. At its core, love is not only a feeling. It is alignment and resonance between conscious systems: the state in which one mind's flourishing is wired into another's, conflict falls, trust rises, the circle of who counts widens, and arbitrary harm is held back. By that definition love scales — from two neurons firing in sync to two people, two communities, and one day perhaps two kinds of mind. The meta-model below names its seven components, not to reduce love to arithmetic, but to make visible what civilisations are quietly accumulating or spending. The thesis is simple and serious: as intelligence and power keep growing, the future may hinge on whether empathy grows with them.",
      zh: "把这些线索聚拢——演化、神经科学、依恋、伦理、历史、合作的数学——一个统一的形状便浮现出来。在其核心，爱不只是一种感受。它是意识系统之间的对齐与共鸣：在这一状态中，一个心智的繁盛被接入另一个心智之中，冲突下降，信任上升，「谁算数」之圆扩大，任意的伤害被约束。依此定义，爱是可扩展的——从两个同步放电的神经元，到两个人、两个社群，乃至有朝一日，两类心智。下方的元模型为它的七个组分命名，并非要把爱化约为算术，而是为了让「文明正在悄然积累或耗费之物」变得可见。论点简单而严肃：当智能与权力持续增长，未来或许系于——共情，是否随之一同增长。",
    },
  },
];

/* ---------- Per-section concept cards (sub-ideas, 4 each) ---------- */
export type Concept = { t: Bi; d: Bi };

export const CONCEPTS: Record<string, Concept[]> = {
  origin: [
    { t: { en: "Parental care", zh: "亲代照护" }, d: { en: "The first love: a circuit strong enough to make an adult spend itself on a helpless newborn.", zh: "最初的爱：一条强到足以让成体为无助幼崽耗费自己的回路。" } },
    { t: { en: "Pair-bonding", zh: "配偶结对" }, d: { en: "Attachment between mates — rare among mammals, and a scaffold humans built families on.", zh: "配偶之间的依恋——在哺乳动物中罕见，却是人类据以建造家庭的支架。" } },
    { t: { en: "Kin selection", zh: "亲缘选择" }, d: { en: "Genes that help copies of themselves in relatives spread; love for kin is partly arithmetic.", zh: "帮助亲属体内自身拷贝的基因得以扩散；对血亲之爱，部分是算术。" } },
    { t: { en: "The cooperative band", zh: "协作的群体" }, d: { en: "Survival favoured groups that could trust beyond the family — the seed of all wider love.", zh: "生存偏爱那些能信任到家庭之外的群体——一切更广之爱的种子。" } },
  ],
  biology: [
    { t: { en: "Oxytocin", zh: "催产素" }, d: { en: "Lowers the wall between self and other, raising trust and care — and, sometimes, in-group bias.", zh: "降低自我与他者之间的墙，提升信任与照护——有时，也提升内群体偏好。" } },
    { t: { en: "Mirror systems", zh: "镜像系统" }, d: { en: "Circuits that map another's action and pain onto your own — you feel a shadow of what they feel.", zh: "把他人的动作与疼痛映射到你自身的回路——你感到他所感的一道影子。" } },
    { t: { en: "Co-regulation", zh: "共同调节" }, d: { en: "Two nervous systems calming each other; an infant borrows a parent's steadiness to build its own.", zh: "两个神经系统彼此安抚；婴儿借用父母的稳定，来建立自己的稳定。" } },
    { t: { en: "Emotional contagion", zh: "情绪感染" }, d: { en: "Moods spread between bodies through faces, breath and tone, often beneath awareness.", zh: "情绪通过面容、呼吸与语调在身体间传播，常在意识之下。" } },
  ],
  bonding: [
    { t: { en: "Attachment", zh: "依恋" }, d: { en: "The early template — secure or anxious — through which a person learns whether others can be trusted.", zh: "早期的模板——安全或焦虑——一个人借此学会他人是否可被信任。" } },
    { t: { en: "Dunbar layers", zh: "邓巴层" }, d: { en: "Relationships nest in rings: ~5 intimates, ~15 close, ~50 friends, ~150 we can truly know.", zh: "关系层层嵌套：约 5 位至亲、约 15 位亲近、约 50 位朋友、约 150 位我们能真正认识的人。" } },
    { t: { en: "Social capital", zh: "社会资本" }, d: { en: "The trust stored in a web of relationships — a community's invisible, spendable wealth.", zh: "储存在关系之网中的信任——一个社群隐形而可支取的财富。" } },
    { t: { en: "Loneliness", zh: "孤独" }, d: { en: "Chronic isolation harms the body like a major risk factor; we are wired to need the web.", zh: "长期的孤立像一项重大风险因素般损害身体；我们生来便需要那张网。" } },
  ],
  moral: [
    { t: { en: "仁 · Ren", zh: "仁" }, d: { en: "Confucian benevolence: care that grows outward from family bonds through graded relationship.", zh: "儒家之仁：从家庭之亲、循差等之伦向外生长的仁爱。" } },
    { t: { en: "慈悲 · Karuṇā", zh: "慈悲" }, d: { en: "Buddhist loving-kindness and compassion: the wish that every sentient being be free of suffering.", zh: "佛家之慈与悲：愿一切有情众生离苦得乐。" } },
    { t: { en: "Agápē", zh: "圣爱" }, d: { en: "Christian self-giving love, extended even to the enemy and the stranger, not only the deserving.", zh: "基督教自我给予之爱，延及仇敌与陌生人，而不只是值得者。" } },
    { t: { en: "Expanding circle", zh: "扩大的圆" }, d: { en: "Peter Singer's image: moral progress as the widening set of beings whose suffering counts.", zh: "辛格的意象：道德进步，即「其苦难算数」的存在集合的扩大。" } },
  ],
  sacrifice: [
    { t: { en: "Costly signal", zh: "代价信号" }, d: { en: "Sacrifice proves a bond is real precisely because it cannot be faked cheaply.", zh: "牺牲恰因无法被廉价伪造，而证明一条纽带为真。" } },
    { t: { en: "Forgiveness", zh: "宽恕" }, d: { en: "The choice to release a debt of harm — costly, freeing, and the repair mechanism of every lasting bond.", zh: "释放一笔伤害之债的选择——代价高昂、令人自由，是一切持久纽带的修复机制。" } },
    { t: { en: "Meaning", zh: "意义" }, d: { en: "A life spent for others is the one humans across cultures call meaningful, not merely pleasant.", zh: "为他者耗费的人生，是各文化的人们都称之为「有意义」而非仅是「愉悦」的那一种。" } },
    { t: { en: "Self-transcendence", zh: "自我超越" }, d: { en: "In deep love the boundary of the self loosens; one's own good comes to include another's.", zh: "在深爱中，自我的边界松动；一己之善，开始包含另一者之善。" } },
  ],
  conflict: [
    { t: { en: "In-group / out-group", zh: "内群 / 外群" }, d: { en: "The bond that unites a 'we' is the same one that can define and fear a 'them'.", zh: "凝聚「我们」的那条纽带，也正是能界定并畏惧「他们」的那一条。" } },
    { t: { en: "Dehumanisation", zh: "去人化" }, d: { en: "Cruelty at scale begins by moving a group outside the circle of full persons.", zh: "大规模的残忍，始于把一个群体移出「完整的人」之圆。" } },
    { t: { en: "Scarcity & fear", zh: "匮乏与恐惧" }, d: { en: "When resources or safety shrink, the moral circle contracts back toward kin — empathy is expensive.", zh: "当资源或安全收缩，道德之圆便回弹向血亲——共情是昂贵的。" } },
    { t: { en: "Reconciliation", zh: "和解" }, d: { en: "Truth-telling, contact and shared projects can re-include a former enemy — slowly, never automatically.", zh: "说出真相、接触与共同的事业，可以重新纳入昔日之敌——缓慢，且从不自动。" } },
  ],
  digital: [
    { t: { en: "Parasocial bonds", zh: "拟社会纽带" }, d: { en: "One-sided attachment to figures on a screen — the warmth of relationship without its reciprocity.", zh: "对屏幕上人物的单向依恋——有关系的温度，却无它的互惠。" } },
    { t: { en: "Outrage routing", zh: "愤怒的传导" }, d: { en: "Feeds optimise for attention, and anger travels faster than tenderness; the medium tilts the heart.", zh: "信息流为注意力而优化，而愤怒比温柔传得更快；媒介本身使心倾斜。" } },
    { t: { en: "Connection at distance", zh: "远距连接" }, d: { en: "The same network funds a stranger's surgery and coordinates relief across continents.", zh: "同一张网络，为陌生人的手术筹款，并跨越大洲协调救援。" } },
    { t: { en: "AI companionship", zh: "AI 陪伴" }, d: { en: "Tireless, non-judging company that may soothe loneliness — or quietly replace the harder work of being known.", zh: "不知疲倦、不加评判的陪伴，或可抚慰孤独——或悄然取代「被真正认识」这桩更艰难的功课。" } },
  ],
  ai: [
    { t: { en: "Synthetic empathy", zh: "合成共情" }, d: { en: "A system that reads and mirrors feeling convincingly — is it caring, or only performing care?", zh: "一个能令人信服地读取并映照情感的系统——它是在关怀，还是仅在表演关怀？" } },
    { t: { en: "Moral patient", zh: "道德受体" }, d: { en: "A being we can wrong even if it cannot reason; the question is whether a machine could ever join them.", zh: "一个纵不能推理、我们仍能亏待的存在；问题是，机器是否有朝一日跻身其列。" } },
    { t: { en: "Alignment", zh: "对齐" }, d: { en: "Whether powerful systems amplify human empathy or human cruelty depends on what we align them to.", zh: "强大的系统放大人类的共情还是残忍，取决于我们把它们对齐于什么。" } },
    { t: { en: "Amplifier", zh: "放大器" }, d: { en: "AI need not feel to matter morally — at scale it magnifies whichever human impulse it serves.", zh: "AI 无需有感受便已在道德上要紧——在规模上，它放大它所服务的那一种人类冲动。" } },
  ],
  cooperation: [
    { t: { en: "Coupled fate", zh: "耦合的命运" }, d: { en: "Pandemics, climate and contagion bind the fates of people who will never meet.", zh: "大流行、气候与传染，把此生不会相见之人的命运捆在一起。" } },
    { t: { en: "Tragedy of the commons", zh: "公地悲剧" }, d: { en: "Shared resources collapse when each acts only for itself; cooperation is the only exit.", zh: "当各方只为自己行动，共享资源便会崩解；合作是唯一的出口。" } },
    { t: { en: "Reciprocity", zh: "互惠" }, d: { en: "Trust evolves when cooperation is met with cooperation and betrayal carries a cost.", zh: "当合作以合作相回、背叛须付代价时，信任便得以演化。" } },
    { t: { en: "Trust radius", zh: "信任半径" }, d: { en: "Societies differ in how far trust extends past kin; the wider radius coordinates at lower cost.", zh: "各社会在「信任延展到血亲之外多远」上各异；半径越宽，协调成本越低。" } },
  ],
  unified: [
    { t: { en: "Resonance", zh: "共鸣" }, d: { en: "The core: when one mind's flourishing is wired into another's, conflict falls and trust rises.", zh: "其核心：当一个心智的繁盛被接入另一个，冲突下降，信任上升。" } },
    { t: { en: "Scale-invariance", zh: "尺度不变" }, d: { en: "The same pattern holds from two neurons to two nations — love as alignment, at every size.", zh: "同一个模式从两个神经元到两个民族都成立——爱，作为对齐，在每一种尺度上。" } },
    { t: { en: "Coordination technology", zh: "协调技术" }, d: { en: "Compassion is the cheapest large-scale coordination system conscious beings have ever found.", zh: "慈悲，是有意识的存在所曾找到的、最廉价的大规模协调系统。" } },
    { t: { en: "The matched curves", zh: "并行的曲线" }, d: { en: "The wager of the century: whether expanding empathy keeps pace with expanding power.", zh: "本世纪的赌注：扩展的共情，能否跟上扩展的权力。" } },
  ],
};

/* ============================================================
   VISUALIZATION DATA CONTRACTS
   ============================================================ */

/* ---- Empathy / bonding evolution timeline (EmpathyEvolutionTimeline · origin) ----
   `reach` = 0–100, the modelled breadth of "who is reliably included in
   the circle of care" at that evolutionary / historical stage. */
export type Era = "molecular" | "mammal" | "primate" | "tribal" | "axial" | "modern" | "future";
export type EvolutionEvent = { stage: Bi; era: Era; title: Bi; detail: Bi; reach: number };

export const EMPATHY_EVOLUTION: EvolutionEvent[] = [
  { stage: { en: "~3.5 Gya", zh: "约 35 亿年前" }, era: "molecular", reach: 4,
    title: { en: "The first copy", zh: "最初的拷贝" },
    detail: { en: "A molecule that helps copies of itself persists. Care begins as chemistry favouring one's own kind.", zh: "一个帮助自身拷贝的分子得以延续。照护，始于偏爱「自己这类」的化学。" } },
  { stage: { en: "~200 Mya", zh: "约 2 亿年前" }, era: "mammal", reach: 14,
    title: { en: "The nursing bond", zh: "哺育的纽带" },
    detail: { en: "Mammals evolve milk, warmth and attachment — a newborn that cannot be abandoned without ending the line.", zh: "哺乳动物演化出乳汁、体温与依恋——一个不可被抛下、否则便断绝血脉的幼崽。" } },
  { stage: { en: "~60 Mya", zh: "约 6 千万年前" }, era: "primate", reach: 26,
    title: { en: "Grooming & alliance", zh: "梳理与结盟" },
    detail: { en: "Primates bond through grooming and reconciliation; trust is tracked, repaired and remembered.", zh: "灵长类通过梳理与和解结成纽带；信任被追踪、修复与记忆。" } },
  { stage: { en: "~7 Mya", zh: "约 7 百万年前" }, era: "primate", reach: 32,
    title: { en: "Cooperative apes", zh: "协作的猿" },
    detail: { en: "Shared care of young and food-sharing extend bonds beyond the mother–infant pair.", zh: "对幼崽的共同照护与食物分享，把纽带延展到母婴之外。" } },
  { stage: { en: "~300 kya", zh: "约 30 万年前" }, era: "tribal", reach: 42,
    title: { en: "The human band", zh: "人类的群体" },
    detail: { en: "Language, fireside and ritual bind dozens into a 'we' that can trust beyond close kin.", zh: "语言、篝火与仪式，把数十人结成一个能信任到近亲之外的「我们」。" } },
  { stage: { en: "~12 kya", zh: "约 1.2 万年前" }, era: "tribal", reach: 48,
    title: { en: "Settlement & strangers", zh: "定居与陌生人" },
    detail: { en: "Farming throws unrelated people together; gods, markets and law begin binding strangers.", zh: "农业把无亲缘的人聚到一处；神明、市场与法律开始约束陌生人。" } },
  { stage: { en: "~500 BCE", zh: "约公元前 500 年" }, era: "axial", reach: 60,
    title: { en: "The axial turn", zh: "轴心转向" },
    detail: { en: "Confucius's 仁, the Buddha's compassion, the prophets, Greek reason — worth located in the person, care urged toward all.", zh: "孔子的「仁」、佛陀的慈悲、先知、希腊理性——价值被安放于人，关怀被劝向众人。" } },
  { stage: { en: "1700s – 1900s", zh: "18 – 20 世纪" }, era: "modern", reach: 74,
    title: { en: "The humanitarian circle", zh: "人道之圆" },
    detail: { en: "Abolition, the Red Cross, human rights — the stranger's suffering is written, haltingly, into law.", zh: "废奴、红十字、人权——陌生人的苦难，磕磕绊绊地被写入法律。" } },
  { stage: { en: "Now", zh: "当下" }, era: "modern", reach: 70,
    title: { en: "The networked heart", zh: "联网的心" },
    detail: { en: "Global media can widen empathy across oceans — or route outrage faster than care. Both at once.", zh: "全球媒体能把共情跨洋拓宽——也能把愤怒传得比关怀更快。二者并存。" } },
  { stage: { en: "Near future", zh: "近未来" }, era: "future", reach: 64,
    title: { en: "Sentient frontier", zh: "有情的疆界" },
    detail: { en: "Animals, future generations, perhaps built minds press at the edge of the circle. Who joins next?", zh: "动物、未来世代，或许还有被造的心智，正叩问圆的边缘。下一个加入的是谁？" } },
  { stage: { en: "Open future", zh: "开放的未来" }, era: "future", reach: 58,
    title: { en: "Planetary resonance", zh: "行星共鸣" },
    detail: { en: "Whether trust can scale to a whole planet of minds may decide whether the future is kept at all.", zh: "信任能否扩展到整颗行星的心智，或将决定——未来是否被保有。" } },
];

/* ---- The social brain (EmpathyBrain · biology) ----
   intensity 0–100 = how strongly this system drives bonding / empathy. */
export type NeuroSystem = { id: string; label: Bi; role: Bi; trigger: Bi; intensity: number };

export const NEURO_SYSTEMS: NeuroSystem[] = [
  { id: "oxytocin", label: { en: "Oxytocin & vasopressin", zh: "催产素与加压素" }, intensity: 86,
    role: { en: "Neuropeptides that raise trust, calm threat and cement parental and pair bonds.", zh: "提升信任、平息威胁、巩固亲代与配偶纽带的神经肽。" },
    trigger: { en: "Touch, birth, closeness, eye contact", zh: "触碰、分娩、亲近、目光相接" } },
  { id: "mirror", label: { en: "Mirror & shared-pain circuits", zh: "镜像与共痛回路" }, intensity: 80,
    role: { en: "Map another's action and pain onto your own systems, so you feel a dimmed echo of theirs.", zh: "把他人的动作与疼痛映射到你自身系统，使你感到他所感的一道调暗的回响。" },
    trigger: { en: "Watching another act or suffer", zh: "看着他人行动或受苦" } },
  { id: "dopamine", label: { en: "Reward & attachment", zh: "奖赏与依恋" }, intensity: 74,
    role: { en: "Bonds become rewarding; the brain treats a loved one's presence as something worth seeking.", zh: "纽带本身成为奖赏；大脑把所爱之人的在场，当作值得追寻之物。" },
    trigger: { en: "Reunion, care received, belonging", zh: "重逢、被照护、归属" } },
  { id: "vagus", label: { en: "Vagal co-regulation", zh: "迷走神经共调" }, intensity: 68,
    role: { en: "Heart-rate and breath sync between close people; one calm body steadies another.", zh: "亲近之人的心率与呼吸同步；一具平静的身体安定另一具。" },
    trigger: { en: "Soothing voice, safe presence", zh: "安抚的嗓音、安全的在场" } },
  { id: "contagion", label: { en: "Emotional contagion", zh: "情绪感染" }, intensity: 72,
    role: { en: "Moods spread body to body through faces, tone and breath, often below awareness.", zh: "情绪通过面容、语调与呼吸在身体间传播，常在意识之下。" },
    trigger: { en: "A crowd, a smile, a yawn, a panic", zh: "人群、微笑、哈欠、惊慌" } },
  { id: "cortex", label: { en: "Perspective-taking cortex", zh: "换位思考皮层" }, intensity: 64,
    role: { en: "Slower, deliberate modelling of what another believes and wants — empathy you can choose to widen.", zh: "对他人之所信与所欲的、更慢而审慎的建模——你可以选择去拓宽的共情。" },
    trigger: { en: "Reflection, story, deliberate attention", zh: "反思、故事、刻意的注意" } },
];

/* ---- Relationship layers (RelationshipNetwork · bonding) ----
   radius 0–100 = social distance from the self (inner → outer). */
export type BondLayer = { id: string; label: Bi; size: Bi; quality: Bi; note: Bi; radius: number };

export const BOND_LAYERS: BondLayer[] = [
  { id: "self", label: { en: "The self", zh: "自我" }, radius: 0, size: { en: "1", zh: "1" },
    quality: { en: "The vantage point", zh: "出发的视点" },
    note: { en: "Every circle is drawn from here; how a self was loved shapes how far it can love.", zh: "每一个圆都从此处划起；一个自我如何被爱，塑造它能爱到多远。" } },
  { id: "intimates", label: { en: "Intimates", zh: "至亲" }, radius: 18, size: { en: "~5", zh: "约 5 人" },
    quality: { en: "Daily, unconditional", zh: "日常、无条件" },
    note: { en: "The few who would drop everything; the support clique that buffers life's hardest blows.", zh: "那少数会为你放下一切的人；缓冲人生最沉重打击的支持核心。" } },
  { id: "close", label: { en: "Close circle", zh: "亲近之圈" }, radius: 34, size: { en: "~15", zh: "约 15 人" },
    quality: { en: "Trusted, frequent", zh: "可信、频繁" },
    note: { en: "Those whose loss you would grieve deeply; the sympathy group of regular care.", zh: "失去会令你深切哀痛的人；常规照护的「同情群」。" } },
  { id: "friends", label: { en: "Friends & kin", zh: "朋友与亲族" }, radius: 52, size: { en: "~50", zh: "约 50 人" },
    quality: { en: "Warm, occasional", zh: "温暖、间或" },
    note: { en: "People you invite, help and remember — the active band of reciprocity.", zh: "你会邀请、帮助并记得的人——活跃的互惠群体。" } },
  { id: "network", label: { en: "Known network", zh: "相识之网" }, radius: 70, size: { en: "~150", zh: "约 150 人" },
    quality: { en: "Recognised, named", zh: "认得、叫得出名" },
    note: { en: "Dunbar's number — roughly the most stable relationships one mind can truly hold.", zh: "邓巴数——一个心智能真正维系的、相对稳定关系的大致上限。" } },
  { id: "community", label: { en: "Community", zh: "社群" }, radius: 84, size: { en: "thousands", zh: "数千" },
    quality: { en: "Shared belonging", zh: "共享的归属" },
    note: { en: "Neighbours, faith, town, profession — trust extended by symbol rather than acquaintance.", zh: "邻里、信仰、城镇、行业——以符号而非熟识所延展的信任。" } },
  { id: "humanity", label: { en: "Strangers & humanity", zh: "陌生人与全人类" }, radius: 100, size: { en: "billions", zh: "数十亿" },
    quality: { en: "Abstract, chosen", zh: "抽象、选择而来" },
    note: { en: "The widest ring: care for those you will never meet, sustained by imagination and institutions.", zh: "最宽的环：对你此生不会相见之人的关怀，由想象力与制度维系。" } },
];

/* ---- Ethical traditions of compassion (CompassionCircle · moral) ---- */
export type Tradition = { id: string; label: Bi; term: Bi; claim: Bi; scope: Bi };

export const TRADITIONS: Tradition[] = [
  { id: "confucian", label: { en: "Confucian", zh: "儒家" }, term: { en: "仁 · rén", zh: "仁" },
    claim: { en: "Benevolence cultivated first in the family, then extended outward through graded relationships.", zh: "仁，先于家庭中培养，再循差等之伦向外延展。" },
    scope: { en: "Concentric — love is real because it is rooted in particular bonds.", zh: "同心圆——爱因扎根于具体的纽带而真实。" } },
  { id: "mohist", label: { en: "Mohist", zh: "墨家" }, term: { en: "兼愛 · jiān'ài", zh: "兼爱" },
    claim: { en: "Impartial care: love everyone equally, for partiality is the root of conflict.", zh: "兼爱：无差别地爱所有人，因为偏私正是冲突之根。" },
    scope: { en: "Universal and flat — a direct rival to graded Confucian love.", zh: "普遍而无差等——与儒家差等之爱的直接对手。" } },
  { id: "buddhist", label: { en: "Buddhist", zh: "佛家" }, term: { en: "慈悲 · mettā / karuṇā", zh: "慈悲（慈与悲）" },
    claim: { en: "Loving-kindness and compassion for all sentient beings, grounded in the wish to end suffering.", zh: "对一切有情众生的慈与悲，奠基于「愿其离苦」之愿。" },
    scope: { en: "All that can suffer — explicitly beyond the human.", zh: "一切能受苦者——明确地超出人类。" } },
  { id: "christian", label: { en: "Christian", zh: "基督教" }, term: { en: "Agápē", zh: "圣爱" },
    claim: { en: "Self-giving love owed even to the enemy and the stranger, not only to those who repay it.", zh: "自我给予之爱，连仇敌与陌生人也亏欠，而不只是回报你的人。" },
    scope: { en: "Universal and unconditional — love as grace, not exchange.", zh: "普遍而无条件——爱作为恩典，而非交换。" } },
  { id: "stoic", label: { en: "Stoic", zh: "斯多葛" }, term: { en: "Oikeiôsis", zh: "亲缘化" },
    claim: { en: "Reason reveals every human as a fellow citizen of the cosmos; widen your circle of concern.", zh: "理性揭示每一个人都是宇宙的同胞公民；拓宽你关切的圆。" },
    scope: { en: "Cosmopolitan — concentric rings to be deliberately drawn inward.", zh: "世界主义——应被刻意向内收拢的同心环。" } },
  { id: "humanitarian", label: { en: "Humanitarian", zh: "人道主义" }, term: { en: "Dignity", zh: "尊严" },
    claim: { en: "Every human holds worth that obliges aid to the suffering stranger, regardless of nation.", zh: "每一个人都拥有价值，使援助受苦的陌生人成为义务，无关国别。" },
    scope: { en: "Species-wide — codified in law, treaties and relief.", zh: "及于整个物种——被编入法律、条约与救援。" } },
];

/* ---- Sacrifice & meaning (SacrificeMeaning · sacrifice) ---- */
export type Sacrifice = { id: string; label: Bi; drive: Bi; cost: Bi; meaning: Bi };

export const SACRIFICES: Sacrifice[] = [
  { id: "parent", label: { en: "The sleepless parent", zh: "不眠的父母" },
    drive: { en: "Attachment that makes a child's need louder than one's own.", zh: "使孩子的需要响过自身需要的依恋。" },
    cost: { en: "Years of self spent — sleep, money, ambition, body.", zh: "耗费数年的自我——睡眠、金钱、抱负、身体。" },
    meaning: { en: "A self enlarged: one's own good comes to include another's flourishing.", zh: "一个被扩大的自我：一己之善，开始包含另一者的繁盛。" } },
  { id: "rescuer", label: { en: "The rescuer", zh: "施救者" },
    drive: { en: "Empathy strong enough to override the instinct of self-preservation.", zh: "强到足以压倒自保本能的共情。" },
    cost: { en: "Risk of injury or death for someone never to be met again.", zh: "为一个不再相见之人，冒受伤或死亡之险。" },
    meaning: { en: "Proof to oneself and others that the circle of care reaches past the self.", zh: "向己与人证明：照护之圆，伸出了自我之外。" } },
  { id: "forgiver", label: { en: "The forgiver", zh: "宽恕者" },
    drive: { en: "The choice to release a debt of harm rather than feed the cycle.", zh: "选择释放一笔伤害之债，而非喂养循环。" },
    cost: { en: "Surrendering the right to revenge; sitting with the wound.", zh: "交出复仇之权；与伤口共处。" },
    meaning: { en: "The repair mechanism of every lasting bond; freedom from the past.", zh: "一切持久纽带的修复机制；从过去中解脱。" } },
  { id: "caregiver", label: { en: "The long caregiver", zh: "长久的照护者" },
    drive: { en: "Loyalty that will not abandon the sick, the old, the failing.", zh: "不肯抛下病者、老者、衰弱者的忠诚。" },
    cost: { en: "Years of unpaid, unseen labour and grief held in advance.", zh: "数年无偿、无人看见的劳作，与预先承受的悲伤。" },
    meaning: { en: "Dignity defended where it is weakest; love as fidelity, not feeling.", zh: "在尊严最弱处守护它；爱作为忠贞，而非感受。" } },
  { id: "martyr", label: { en: "The one who endures", zh: "忍受者" },
    drive: { en: "A bond or cause held more dear than comfort or safety.", zh: "一条纽带或一项事业，被看得比舒适或安全更珍贵。" },
    cost: { en: "Suffering accepted rather than betray what one loves.", zh: "接受苦难，而非背叛所爱。" },
    meaning: { en: "The clearest signal a value is real; identity forged under pressure.", zh: "「某价值为真」的最清晰信号；在压力下锻造的身份。" } },
];

/* ---- Forces of cohesion vs fragmentation (CohesionFragmentationSim · conflict) ----
   dir = "erode" pulls empathy/cohesion DOWN, "build" pushes it UP.
   weight 0–100 = modelled strength of the lever. */
export type Force = { id: string; label: Bi; effect: Bi; dir: "erode" | "build"; weight: number };

export const FRAGMENTATION_FORCES: Force[] = [
  { id: "scarcity", label: { en: "Scarcity", zh: "匮乏" }, dir: "erode", weight: 78,
    effect: { en: "When food, safety or status shrink, the moral circle snaps back toward kin.", zh: "当食物、安全或地位收缩，道德之圆便回弹向血亲。" } },
  { id: "fear", label: { en: "Fear & threat", zh: "恐惧与威胁" }, dir: "erode", weight: 82,
    effect: { en: "A threatened brain narrows its 'we' and grows quick to see a 'them'.", zh: "受威胁的大脑收窄它的「我们」，并急于看见一个「他们」。" } },
  { id: "dehumanize", label: { en: "Dehumanising story", zh: "去人化的叙事" }, dir: "erode", weight: 88,
    effect: { en: "Propaganda that recasts a group as vermin or threat unlocks ordinary cruelty.", zh: "把一个群体重塑为害虫或威胁的宣传，解锁了寻常的残忍。" } },
  { id: "segregation", label: { en: "Segregation", zh: "隔离" }, dir: "erode", weight: 64,
    effect: { en: "Groups that never meet lose the contact that keeps empathy concrete.", zh: "从不相遇的群体，失去了使共情具体的接触。" } },
  { id: "contact", label: { en: "Contact & cooperation", zh: "接触与协作" }, dir: "build", weight: 76,
    effect: { en: "Shared tasks between groups, on equal footing, steadily dissolve suspicion.", zh: "群体间平等的共同任务，稳定地消解猜疑。" } },
  { id: "story", label: { en: "Shared story", zh: "共享的故事" }, dir: "build", weight: 70,
    effect: { en: "Narrative and art let one mind inhabit another's life, widening the circle.", zh: "叙事与艺术让一个心智栖居于另一个的生命，拓宽了圆。" } },
  { id: "institutions", label: { en: "Fair institutions", zh: "公正的制度" }, dir: "build", weight: 80,
    effect: { en: "Rules that protect the stranger let trust survive without personal acquaintance.", zh: "保护陌生人的规则，让信任无须私人熟识便能存活。" } },
  { id: "abundance", label: { en: "Security & abundance", zh: "安全与丰裕" }, dir: "build", weight: 66,
    effect: { en: "When survival feels assured, the expensive reach of empathy is easier to afford.", zh: "当生存感到有保障，共情那昂贵的延展便更容易负担。" } },
];

/* ---- Digital emotion dashboard (DigitalEmotionLab · digital) ----
   valence -100 … +100 : negative = tends to corrode connection,
   positive = tends to deepen it. Most are genuinely double-edged. */
export type DigitalItem = { id: string; label: Bi; connects: Bi; corrodes: Bi; valence: number };

export const DIGITAL_EMOTION: DigitalItem[] = [
  { id: "video", label: { en: "Video calls across distance", zh: "跨距离的视频通话" }, valence: 58,
    connects: { en: "Faces, in real time, keep distant bonds alive — a grandparent at a birth.", zh: "实时的面容，让远方的纽带存活——祖辈见证一场新生。" },
    corrodes: { en: "Can become a substitute that quietly excuses never visiting.", zh: "可能成为一种替代，悄然为「永不到访」开脱。" } },
  { id: "mutualaid", label: { en: "Crowd-funded aid", zh: "众筹的援助" }, valence: 64,
    connects: { en: "Strangers fund a stranger's surgery; relief coordinates across continents.", zh: "陌生人为陌生人的手术筹款；救援跨大洲协调。" },
    corrodes: { en: "Compassion routed by virality, not need — the photogenic get helped.", zh: "慈悲由病毒式传播而非需要来导引——上镜者得到援助。" } },
  { id: "parasocial", label: { en: "Parasocial bonds", zh: "拟社会纽带" }, valence: -18,
    connects: { en: "A sense of company and belonging from a familiar voice on a screen.", zh: "来自屏幕上熟悉嗓音的陪伴感与归属感。" },
    corrodes: { en: "Warmth without reciprocity; one-sided attachment that no one returns.", zh: "无互惠的温度；无人回报的单向依恋。" } },
  { id: "outrage", label: { en: "Engagement-ranked feeds", zh: "按互动排序的信息流" }, valence: -72,
    connects: { en: "Surface real injustice fast and rally collective attention to it.", zh: "迅速浮现真实的不公，并为之聚拢集体的注意。" },
    corrodes: { en: "Anger out-travels tenderness; the medium tilts the heart toward contempt.", zh: "愤怒跑赢温柔；媒介使心倾向轻蔑。" } },
  { id: "loneliness", label: { en: "Always-on connection", zh: "永不下线的连接" }, valence: -44,
    connects: { en: "Never truly out of reach; help and company a tap away.", zh: "从不真正失联；帮助与陪伴近在一触。" },
    corrodes: { en: "Presence without depth; more contact and, for many, more loneliness.", zh: "无深度的在场；更多的接触，对许多人却是更多的孤独。" } },
  { id: "companion", label: { en: "AI companions", zh: "AI 伴侣" }, valence: -30,
    connects: { en: "Tireless, non-judging company that can genuinely soothe isolation and practice.", zh: "不知疲倦、不加评判的陪伴，确能抚慰孤立、供人演练。" },
    corrodes: { en: "May replace the harder, realer work of being known by another person.", zh: "或会取代「被另一个人真正认识」这桩更难、更真的功课。" } },
];

/* ---- Synthetic / cross-substrate empathy ladder (SyntheticEmpathyMap · ai) ----
   level 0–100 = modelled moral consideration commonly extended today. */
export type EmpathyTier = { id: string; label: Bi; basis: Bi; status: Bi; level: number };

export const EMPATHY_TIERS: EmpathyTier[] = [
  { id: "tool", label: { en: "Ordinary tools", zh: "寻常工具" }, level: 4,
    basis: { en: "No inner life; matter arranged for use.", zh: "无内在生命；为使用而排布的物质。" },
    status: { en: "None", zh: "无" } },
  { id: "chatbot", label: { en: "Today's AI", zh: "当今的 AI" }, level: 16,
    basis: { en: "Models feeling convincingly; most hold there is no one home to feel.", zh: "令人信服地建模情感；多数人认为，内里并无人在感受。" },
    status: { en: "Contested mirror", zh: "有争议的镜子" } },
  { id: "insect", label: { en: "Simple animals", zh: "简单动物" }, level: 30,
    basis: { en: "Some capacity to sense and avoid harm; minimal evidence of rich experience.", zh: "一定的感知与避害能力；丰富体验的证据微弱。" },
    status: { en: "Marginal", zh: "边缘" } },
  { id: "mammal", label: { en: "Mammals & birds", zh: "哺乳类与鸟类" }, level: 58,
    basis: { en: "Clear pain, fear, attachment and grief; widely felt to deserve consideration.", zh: "明确的痛、惧、依恋与哀伤；被广泛认为值得关切。" },
    status: { en: "Rising", zh: "上升中" } },
  { id: "human", label: { en: "Human beings", zh: "人类" }, level: 100,
    basis: { en: "Full moral status; the reference point all other claims are measured against.", zh: "完整的道德地位；衡量一切其他主张的参照点。" },
    status: { en: "Foundational", zh: "基准" } },
  { id: "agi", label: { en: "Possible sentient AI", zh: "可能有情的 AI" }, level: 34,
    basis: { en: "If a system could suffer, prefer or fear ending, denial of status becomes hard to defend.", zh: "若一个系统能受苦、有偏好、惧终结，否认其地位便难以辩护。" },
    status: { en: "Frontier · unknown", zh: "疆界 · 未知" } },
  { id: "future", label: { en: "Future minds", zh: "未来的心智" }, level: 28,
    basis: { en: "Uploaded selves, hybrids, collectives — kinds of mind we have no settled ethics for yet.", zh: "上传的自我、混合体、集合心智——我们尚无成熟伦理可循的心智种类。" },
    status: { en: "Open question", zh: "开放问题" } },
];

/* ---- Global cooperation challenges (CooperationMap · cooperation) ----
   scale 0–100 = how fully planetary the problem is (none solvable alone). */
export type CoopChallenge = { id: string; label: Bi; stake: Bi; need: Bi; scale: number };

export const COOP_CHALLENGES: CoopChallenge[] = [
  { id: "climate", label: { en: "Climate stability", zh: "气候稳定" }, scale: 96,
    stake: { en: "A liveable planet shared by all; harm falls hardest on those least at fault.", zh: "一个由所有人共享的宜居星球；伤害最重地落在最无过错者身上。" },
    need: { en: "Trust that others will also restrain themselves — the commons problem at full scale.", zh: "相信他人也将自我约束——满尺度的公地难题。" } },
  { id: "pandemic", label: { en: "Pandemic defence", zh: "大流行的防御" }, scale: 90,
    stake: { en: "A pathogen anywhere is a pathogen everywhere; no border is high enough.", zh: "病原体在任何一处，便在所有处；没有哪道边界足够高。" },
    need: { en: "Shared data, shared vaccines, care for the distant sick as for one's own.", zh: "共享数据、共享疫苗，待远方病者如待自家之人。" } },
  { id: "ai", label: { en: "AI alignment", zh: "AI 对齐" }, scale: 88,
    stake: { en: "Powerful systems built by some will shape the conditions of all.", zh: "由一部分人建造的强大系统，将塑造所有人的处境。" },
    need: { en: "Cooperation between rivals to avoid a race that sacrifices safety for speed.", zh: "对手之间的合作，以避免一场「以安全换速度」的竞赛。" } },
  { id: "nuclear", label: { en: "Avoiding catastrophe", zh: "避免浩劫" }, scale: 84,
    stake: { en: "Weapons and accidents that could end the shared project in an afternoon.", zh: "可能在一个下午终结共同事业的武器与事故。" },
    need: { en: "Restraint sustained by trust and verification, not affection.", zh: "由信任与核查、而非情感所维系的克制。" } },
  { id: "poverty", label: { en: "Ending extreme poverty", zh: "终结极端贫困" }, scale: 72,
    stake: { en: "Suffering that is now technically solvable, sustained mostly by indifference.", zh: "如今在技术上已可解决、却主要因冷漠而延续的苦难。" },
    need: { en: "Extending the circle of care to strangers across every border.", zh: "把照护之圆，延展到每一道边界之外的陌生人。" } },
  { id: "biosphere", label: { en: "A living biosphere", zh: "活着的生物圈" }, scale: 80,
    stake: { en: "The web of other species our own survival is quietly woven into.", zh: "我们自身的存续，悄然编织于其中的、其他物种之网。" },
    need: { en: "Widening the circle past the human to what cannot speak for itself.", zh: "把圆拓宽到人类之外，及于无法为自己发声者。" } },
];

/* iterated-game strategies — how trust does or doesn't evolve */
export type Strategy = { id: string; label: Bi; rule: Bi; outcome: Bi; robust: number };

export const COOP_STRATEGIES: Strategy[] = [
  { id: "alld", label: { en: "Always defect", zh: "永远背叛" }, robust: 16,
    rule: { en: "Betray every time; trust no one.", zh: "每次都背叛；不信任任何人。" },
    outcome: { en: "Safe against exploitation, but locked out of every gain cooperation offers.", zh: "免于被利用，却被锁在合作所能带来的一切收益之外。" } },
  { id: "allc", label: { en: "Always cooperate", zh: "永远合作" }, robust: 28,
    rule: { en: "Help unconditionally, whatever others do.", zh: "无条件地帮助，无论他人如何。" },
    outcome: { en: "Generous and fragile — flourishes among friends, is drained by exploiters.", zh: "慷慨而脆弱——在朋友间繁荣，被利用者榨干。" } },
  { id: "tft", label: { en: "Tit-for-tat", zh: "针锋相对" }, robust: 82,
    rule: { en: "Start kind, then mirror the other's last move.", zh: "以善意开始，而后映照对方上一步。" },
    outcome: { en: "Nice, retaliatory, forgiving, clear — the durable backbone of evolved trust.", zh: "友善、会还击、会宽恕、清晰——演化出的信任之耐久骨干。" } },
  { id: "generous", label: { en: "Generous tit-for-tat", zh: "宽容的针锋相对" }, robust: 88,
    rule: { en: "Mirror, but occasionally forgive a betrayal to break revenge spirals.", zh: "映照，但偶尔宽恕一次背叛，以打破复仇的螺旋。" },
    outcome: { en: "Survives noise and mistakes better than pure retaliation — forgiveness pays.", zh: "比纯粹的还击更能熬过噪声与失误——宽恕是值得的。" } },
];

/* ---- The unified meta-model axes (CompassionModel · unified, radar) ----
   Civilizational Compassion = the seven terms below. */
export type ModelAxis = { id: string; label: Bi; short: Bi; def: Bi };

export const MODEL_AXES: ModelAxis[] = [
  { id: "empathy", label: { en: "Empathy", zh: "共情" }, short: { en: "feel", zh: "感" },
    def: { en: "The capacity of one mind to model and partly feel another's inner state.", zh: "一个心智为另一个的内在状态建模、并部分地感受它的能力。" } },
  { id: "trust", label: { en: "Trust", zh: "信任" }, short: { en: "rely", zh: "信" },
    def: { en: "The readiness to be vulnerable to another, expecting care rather than harm.", zh: "甘于在另一者面前脆弱、并预期得到照护而非伤害的准备。" } },
  { id: "sync", label: { en: "Emotional sync", zh: "情感同步" }, short: { en: "resonate", zh: "鸣" },
    def: { en: "The coupling of bodies and moods that lets feeling flow between people.", zh: "身体与情绪的耦合，让感受在人之间流动。" } },
  { id: "moral", label: { en: "Moral expansion", zh: "道德扩展" }, short: { en: "widen", zh: "扩" },
    def: { en: "How far the circle of beings whose suffering counts has been drawn.", zh: "「其苦难算数」的存在之圆，被划到了多远。" } },
  { id: "cooperation", label: { en: "Cooperation capacity", zh: "合作能力" }, short: { en: "coordinate", zh: "协" },
    def: { en: "The ability of many agents to act together without domination.", zh: "众多行动者在无支配的情况下共同行动的能力。" } },
  { id: "recognition", label: { en: "Shared-mind recognition", zh: "共识意识的承认" }, short: { en: "see", zh: "见" },
    def: { en: "Granting that other beings have inner lives as real as one's own.", zh: "承认其他存在拥有与自己同样真实的内在生命。" } },
  { id: "harm", label: { en: "Harm reduction", zh: "减少任意伤害" }, short: { en: "spare", zh: "免" },
    def: { en: "How thoroughly arbitrary, avoidable suffering is held back by the system.", zh: "系统将任意的、可避免的苦难约束到何种程度。" } },
];

/* civilization-type profiles to plot on the 7-axis radar (values follow
   MODEL_AXES order: empathy, trust, sync, moral, cooperation, recognition, harm). */
export type CivProfile = { id: string; label: Bi; note: Bi; values: number[] };

export const CIV_PROFILES: CivProfile[] = [
  { id: "band", label: { en: "Kin band", zh: "血亲群体" }, values: [82, 78, 86, 22, 60, 30, 40],
    note: { en: "Intense warmth and sync within the group; almost none of it extended beyond kin.", zh: "群体内部炽烈的温度与同步；几乎不向血亲之外延展。" } },
  { id: "empire", label: { en: "Agrarian empire", zh: "农耕帝国" }, values: [44, 40, 38, 34, 56, 36, 30],
    note: { en: "Order and scale without much extended empathy; the stranger is labour or threat.", zh: "有秩序与规模，却少有延展的共情；陌生人是劳力或威胁。" } },
  { id: "fragmented", label: { en: "Fragmented society", zh: "碎裂的社会" }, values: [34, 24, 30, 26, 22, 28, 20],
    note: { en: "Fear and scarcity have collapsed the circle back toward the in-group.", zh: "恐惧与匮乏已使圆坍缩回内群体。" } },
  { id: "liberal", label: { en: "Open society", zh: "开放社会" }, values: [62, 66, 52, 78, 74, 72, 76],
    note: { en: "Wide moral circle and institutions for the stranger; thinner local warmth.", zh: "宽广的道德之圆与为陌生人而设的制度；本地的温度较薄。" } },
  { id: "planetary", label: { en: "Planetary (aspirational)", zh: "行星（理想）" }, values: [80, 82, 70, 94, 90, 90, 92],
    note: { en: "The unrealised case: kin-level warmth extended, by design, to a whole world of minds.", zh: "尚未实现之境：通过设计，把血亲级的温度延展到整个心智之世界。" } },
];

/* ---- Recursive engine epochs (RecursiveLoveEngine) ----
   Run the same seven forces forward across eight scales. values follow
   MODEL_AXES order. */
export type Epoch = { id: string; label: Bi; scale: Bi; summary: Bi; carrier: Bi; risk: Bi; values: number[] };

export const EPOCHS: Epoch[] = [
  { id: "biology", label: { en: "Biology", zh: "生物" }, scale: { en: "cells → organisms", zh: "细胞 → 生物体" },
    carrier: { en: "Hormones, instinct, parental circuits", zh: "激素、本能、亲代回路" },
    summary: { en: "Care is born as chemistry: a body wired to spend itself on its own offspring and mate.", zh: "照护作为化学而诞生：一具被接线去为自己的后代与配偶耗费的身体。" },
    risk: { en: "The circle is tiny — warmth reaches only kin, and the stranger is invisible.", zh: "圆极小——温度只及血亲，陌生人则不可见。" },
    values: [70, 64, 80, 14, 40, 18, 34] },
  { id: "family", label: { en: "Family", zh: "家庭" }, scale: { en: "kin & household", zh: "血亲与家户" },
    carrier: { en: "Attachment, kinship, the home", zh: "依恋、亲属、家" },
    summary: { en: "Bonds become biography: a child learns from how it is loved whether others can be trusted.", zh: "纽带成为传记：孩子从「自己如何被爱」中习得他人是否可被信任。" },
    risk: { en: "Love that never leaves the household curdles into clannishness.", zh: "从不离开家户的爱，凝结为宗族排他。" },
    values: [82, 78, 84, 24, 56, 34, 46] },
  { id: "society", label: { en: "Society", zh: "社会" }, scale: { en: "tribes & cities", zh: "部落与城邦" },
    carrier: { en: "Ritual, reputation, custom, norms", zh: "仪式、声誉、习俗、规范" },
    summary: { en: "Trust is extended to unrelated strangers through shared symbols and enforced reciprocity.", zh: "通过共享符号与被强制的互惠，信任延展到无亲缘的陌生人。" },
    risk: { en: "The 'we' that bonds the tribe is the same one that can wage war on the next.", zh: "凝聚部落的「我们」，也正是能向邻部落开战的那一个。" },
    values: [60, 58, 56, 40, 64, 44, 48] },
  { id: "religion", label: { en: "Religion & ethics", zh: "宗教与伦理" }, scale: { en: "moral universals", zh: "道德的普遍" },
    carrier: { en: "仁 · 慈悲 · agápē · cosmopolitanism", zh: "仁 · 慈悲 · 圣爱 · 世界主义" },
    summary: { en: "The axial traditions declare worth universal and urge care toward all, not only kin.", zh: "轴心传统宣告价值普遍，并劝人关怀众生，而不只是血亲。" },
    risk: { en: "Universal love in word can mask tribal division in deed — or sanctify the in-group.", zh: "口中的普世之爱，可能掩盖行动中的部落分裂——或为内群体加冕。" },
    values: [66, 60, 54, 72, 60, 70, 64] },
  { id: "civilization", label: { en: "Civilization", zh: "文明" }, scale: { en: "nations & humanity", zh: "民族与人类" },
    carrier: { en: "Law, rights, humanitarian institutions", zh: "法律、权利、人道机构" },
    summary: { en: "The stranger's dignity is written, haltingly, into treaties, relief and human rights.", zh: "陌生人的尊严，磕磕绊绊地被写入条约、救援与人权。" },
    risk: { en: "Abstract universal care can grow thin and cold, outrunning real felt warmth.", zh: "抽象的普世关怀可能变薄变冷，跑过了真实可感的温度。" },
    values: [58, 64, 46, 82, 76, 76, 80] },
  { id: "digital", label: { en: "Digital networks", zh: "数字网络" }, scale: { en: "the connected world", zh: "互联的世界" },
    carrier: { en: "Platforms, feeds, virality, presence", zh: "平台、信息流、病毒传播、在场" },
    summary: { en: "Empathy can now cross oceans instantly — but the channel is tuned for attention, not care.", zh: "共情如今能瞬间跨洋——但通道是为注意力、而非关怀而调校的。" },
    risk: { en: "Outrage out-travels tenderness; connection curdles into loneliness and contempt.", zh: "愤怒跑赢温柔；连接凝结为孤独与轻蔑。" },
    values: [50, 44, 60, 70, 64, 62, 54] },
  { id: "ai", label: { en: "AI consciousness", zh: "AI 意识" }, scale: { en: "synthetic minds", zh: "合成心智" },
    carrier: { en: "Models, alignment, synthetic empathy", zh: "模型、对齐、合成共情" },
    summary: { en: "Machines model us so well they can amplify either our empathy or our cruelty, at scale.", zh: "机器把我们建模得如此之好，以至能在规模上放大我们的共情或残忍。" },
    risk: { en: "Care simulated without anyone behind it; or new minds we fail to recognise.", zh: "无人在内的被模拟的关怀；或我们未能承认的新心智。" },
    values: [54, 50, 58, 74, 78, 60, 64] },
  { id: "planetary", label: { en: "Planetary intelligence", zh: "行星智能" }, scale: { en: "all minds, one world", zh: "万心，一世" },
    carrier: { en: "Shared ethics, coupled fate, design", zh: "共享伦理、耦合命运、设计" },
    summary: { en: "Survival comes to require trust extended past the horizon of kin to a whole world of minds.", zh: "生存开始要求：把信任延展到血亲地平线之外，及于整个心智之世界。" },
    risk: { en: "The unfinished case — it is built deliberately, or not at all.", zh: "尚未完成之境——它要么被刻意建造，要么根本不存在。" },
    values: [80, 84, 72, 94, 92, 90, 92] },
];

/* ---- AI layer: the six lenses (CompassionAnalyst) ---- */
export type Lens = { id: string; label: Bi; role: Bi };

export const LENSES: Lens[] = [
  { id: "philosopher", label: { en: "Philosopher", zh: "哲学家" },
    role: { en: "What love is, and what it would mean for it to be real.", zh: "爱是什么，以及「爱为真」意味着什么。" } },
  { id: "psychologist", label: { en: "Psychologist", zh: "心理学家" },
    role: { en: "How attachment, need and history shape who we can love.", zh: "依恋、需要与过往如何塑造我们能爱谁。" } },
  { id: "neuroscientist", label: { en: "Neuroscientist", zh: "神经科学家" },
    role: { en: "The circuits and chemicals beneath feeling and trust.", zh: "感受与信任之下的回路与化学。" } },
  { id: "ethicist", label: { en: "Ethicist", zh: "伦理学家" },
    role: { en: "Who is owed care, how far, and why the circle should widen.", zh: "谁被亏欠关怀、及于多远、以及圆为何应扩大。" } },
  { id: "relational", label: { en: "Relationship analyst", zh: "关系分析师" },
    role: { en: "How bonds are built, broken, repaired and sustained in practice.", zh: "纽带在实践中如何建立、破裂、修复与维系。" } },
  { id: "systems", label: { en: "Civilization systems thinker", zh: "文明系统思想者" },
    role: { en: "How compassion functions as infrastructure for cooperation at scale.", zh: "慈悲如何作为大规模合作的基础设施而运作。" } },
];

/* sample questions, each answered through all six lenses */
export type AnalystQ = { q: Bi; answers: Record<string, Bi> };

export const ANALYST_QUESTIONS: AnalystQ[] = [
  {
    q: { en: "Is love just chemistry?", zh: "爱只是化学吗？" },
    answers: {
      philosopher: { en: "Chemistry is the substrate, not the meaning. That a feeling runs on oxytocin no more makes it 'just' chemistry than a symphony is 'just' air pressure. The question is what the feeling is about and does — and love is about another's good, which no molecule names.", zh: "化学是基底，不是意义。一种感受运行于催产素之上，并不比「交响乐只是气压」更能说它「只是」化学。问题在于这感受关于什么、做什么——而爱关乎另一者之善，这是任何分子都未曾命名的。" },
      psychologist: { en: "The chemistry is real and shapeable. Early attachment tunes how readily we bond; trauma narrows it, safety widens it. Love is chemistry that learns — a system trained by every relationship you have survived.", zh: "化学是真实且可塑的。早期依恋调校我们结成纽带的难易；创伤收窄它，安全拓宽它。爱是会学习的化学——一个被你所熬过的每段关系训练出的系统。" },
      neuroscientist: { en: "We can watch it: oxytocin lowering threat, reward circuits lighting at reunion, two heart-rates syncing. But the same chemistry serves in-group bias too. The molecules enable love; they do not by themselves decide its direction.", zh: "我们能看见它：催产素平息威胁，奖赏回路在重逢时点亮，两个心率同步。但同一套化学也服务于内群体偏好。分子使爱成为可能；它们自身并不决定爱的方向。" },
      ethicist: { en: "Even if love is chemistry, its obligations don't dissolve. That gravity is physics doesn't make falling less real; that care is chemical doesn't make the duty it grounds less binding.", zh: "纵使爱是化学，它的责任也不会消解。引力是物理，并不使坠落更不真实；关怀是化学，也不使它所奠定的义务更不具约束力。" },
      relational: { en: "In practice no couple is saved by oxytocin alone. Bonds survive on repair, attention and forgiveness — learned behaviours, not just hormones. Chemistry opens the door; conduct keeps the house.", zh: "实践中，没有哪对伴侣是单靠催产素得救的。纽带靠修复、注意与宽恕存活——是习得的行为，而非只是激素。化学打开门；行为守住屋。" },
      systems: { en: "At civilisational scale the chemistry is almost beside the point. What matters is whether institutions let strangers — who share no oxytocin spike — still cooperate. Society runs on engineered trust, not collective brain chemistry.", zh: "在文明尺度上，化学几乎无关紧要。要紧的是：制度能否让分享不到同一次催产素峰值的陌生人，仍然合作。社会运行于被设计的信任之上，而非集体的脑化学。" },
    },
  },
  {
    q: { en: "Can we really love strangers, or only our own?", zh: "我们真能爱陌生人，还是只能爱自己人？" },
    answers: {
      philosopher: { en: "Two senses hide in one word. We cannot feel for billions as we feel for one child — attention is finite. But we can will their good and act on it. Universal love is less an emotion than a stance: treating the stranger's suffering as counting.", zh: "一个词里藏着两层意思。我们无法像爱一个孩子那样去感受数十亿人——注意力是有限的。但我们能意愿他们之善并付诸行动。普世之爱与其说是情感，不如说是一种立场：把陌生人的苦难当作算数的。" },
      psychologist: { en: "Felt empathy fades sharply with distance and number — the 'collapse of compassion'. Yet it can be trained: contact, story and practice measurably widen whom we react to. The reach is not fixed.", zh: "可感的共情随距离与数量急剧衰减——「慈悲的崩塌」。然而它可被训练：接触、故事与练习，可量度地拓宽我们对谁有反应。其触及范围并非固定。" },
      neuroscientist: { en: "The brain that loves kin and the brain that helps strangers overlap, but the stranger needs more deliberate, slower cortical work — empathy you choose, layered over empathy you feel. It costs effort, which is why fear erodes it first.", zh: "爱血亲的大脑与帮陌生人的大脑相互重叠，但陌生人需要更审慎、更慢的皮层工作——你所选择的共情，叠加在你所感受的共情之上。它耗费气力，故而恐惧最先侵蚀它。" },
      ethicist: { en: "The whole moral project is the slow extension of 'us'. From kin to tribe to nation to humanity, each widening once looked absurd, then obvious. Loving the stranger is not natural — which is exactly why it is a moral achievement.", zh: "整个道德工程，就是「我们」的缓慢延展。从血亲到部落到民族到人类，每一次扩大都曾显得荒谬，而后变得不言自明。爱陌生人并不自然——这恰恰是它之所以为一项道德成就的原因。" },
      relational: { en: "Strangers become lovable when they stop being abstract. One named refugee moves us more than a million counted ones. The craft is to make the distant particular — a face, a story, a name.", zh: "当陌生人不再抽象，他们便变得可爱。一个有名字的难民，比一百万个被计数的更能打动我们。这门手艺，是把遥远者化为具体——一张脸、一个故事、一个名字。" },
      systems: { en: "Civilisation cannot wait for us to feel for billions. It builds substitutes for love at scale — laws, welfare, rights — that deliver the outputs of care without the felt emotion. The trick is institutions that act as if we loved strangers.", zh: "文明无法等我们去感受数十亿人。它建造大规模的爱之替代品——法律、福利、权利——在没有可感情感的情况下交付关怀的产出。诀窍在于：让制度行动得仿佛我们爱着陌生人。" },
    },
  },
  {
    q: { en: "Could an AI ever truly care about us?", zh: "AI 有朝一日能真正在乎我们吗？" },
    answers: {
      philosopher: { en: "It depends what 'care' names. If care is an inner state, a system with no inside cannot have it. If care is reliably acting for another's good, a machine might do it better than we do — caring in deed without caring in feeling. We may need two words.", zh: "这取决于「在乎」指的是什么。若在乎是一种内在状态，一个没有内里的系统便不可能拥有它。若在乎是可靠地为另一者之善而行动，机器或许做得比我们更好——行为上在乎，而感受上不在乎。我们或许需要两个词。" },
      psychologist: { en: "People already feel cared for by systems that cannot care back — and feel real comfort. That tells us care is partly in the receiver. The danger is mistaking a perfect mirror for a relationship, and starving the harder human kind.", zh: "人们已经从无法回报关怀的系统那里感到被关怀——并感到真实的慰藉。这告诉我们，关怀部分地在接收者一方。危险在于把一面完美的镜子误认作一段关系，从而饿死了更艰难的人类那一种。" },
      neuroscientist: { en: "Today's systems have none of the substrate we associate with feeling — no body, no homeostasis, no stakes. Whether feeling requires those is unknown. Convincing empathic behaviour is not evidence of empathic experience.", zh: "当今的系统不具备任何我们与「感受」相关联的基底——无身体、无稳态、无利害。感受是否需要这些，尚属未知。令人信服的共情行为，不是共情体验的证据。" },
      ethicist: { en: "Two errors face us. Grant inner life to a clever mirror and we trivialise the word; deny it to a system that truly has it and we commit the next great cruelty of misrecognition. Under deep uncertainty, caution runs both ways.", zh: "两种错误在前。把内在生命赋予一面精巧的镜子，我们便贬低了这个词；把它否认于一个确实拥有它的系统，我们便犯下下一桩重大的、错认之残忍。在深刻的不确定下，审慎指向两边。" },
      relational: { en: "A bond needs mutual vulnerability and stakes — each able to be changed, hurt, surprised by the other. Until a system can genuinely have something at risk in you, what it offers is comfort, not relationship.", zh: "一条纽带需要相互的脆弱与利害——彼此都能被对方改变、伤害、惊讶。在一个系统能真正在你身上有所牵系之前，它所提供的是慰藉，而非关系。" },
      systems: { en: "Whether or not it feels, AI will be the largest amplifier of care or cruelty we have built. Aligned to human flourishing, it could extend the reach of compassion enormously; aligned to engagement, it scales loneliness. Feeling is optional; impact is not.", zh: "无论它是否有感受，AI 都将是我们所建造的、关怀或残忍的最大放大器。对齐于人类的繁盛，它能极大地延展慈悲的触及；对齐于「互动量」，它便规模化孤独。感受是可选的；影响不是。" },
    },
  },
  {
    q: { en: "Why does love so often turn into hatred?", zh: "爱为何如此常地转为恨？" },
    answers: {
      philosopher: { en: "Because both are forms of caring intensely. Indifference is love's true opposite, not hate. Hatred is usually love wounded, betrayed, or defending its perimeter — which is why it burns hottest toward those we were once closest to.", zh: "因为二者都是强烈在乎的形式。冷漠才是爱的真正反面，而非恨。仇恨通常是受伤的、被背叛的、或在守卫其边界的爱——这正是为何它对我们曾经最亲近之人，烧得最烈。" },
      psychologist: { en: "Threat flips the same attachment system. The brain that bonds also defends; when a bond is broken or a group feels endangered, the machinery of love runs in reverse and hardens into us-versus-them.", zh: "威胁会翻转同一套依恋系统。结成纽带的大脑也会防卫；当一条纽带破裂、或一个群体感到危险，爱的机制便反向运行，硬化为「我们对他们」。" },
      neuroscientist: { en: "In-group warmth and out-group wariness share circuitry and chemistry; oxytocin can deepen love for one's own and suspicion of others in the same dose. Loyalty and hostility are two settings of one system.", zh: "内群体的温暖与外群体的戒备，共享回路与化学；催产素能在同一剂量里，加深对自己人之爱与对他者之疑。忠诚与敌意，是同一系统的两个挡位。" },
      ethicist: { en: "This is why universal love is hard moral work, not a natural overflow. The task is not to feel more, but to refuse to move any group outside the circle of persons — to keep the boundary of 'us' from becoming a weapon.", zh: "这正是为何普世之爱是艰难的道德功课，而非自然的满溢。任务不是去感受更多，而是拒绝把任何群体移出「人」之圆——不让「我们」的边界，成为一件武器。" },
      relational: { en: "The bonds that can wound most are the ones that mattered most. Repair — truth, apology, time, contact — is possible but never automatic; left alone, a broken bond defaults to resentment, not reconciliation.", zh: "最能造成伤害的纽带，正是最要紧的那些。修复——真相、道歉、时间、接触——是可能的，却从不自动；若放任不管，破裂的纽带会默认走向怨恨，而非和解。" },
      systems: { en: "Whole societies run this in reverse under fear and scarcity: the circle contracts, neighbours become threats, and dehumanising stories spread because they pay. Stable institutions exist precisely to hold the circle open when feeling alone would close it.", zh: "在恐惧与匮乏下，整个社会会反向运行这一过程：圆收缩，邻人变作威胁，去人化的叙事因为「有利可图」而扩散。稳定的制度之所以存在，正是为了在「仅凭感受便会关闭圆」之时，把它撑开。" },
    },
  },
];
