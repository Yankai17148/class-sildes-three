import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Keyboard } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    subtitle: "第三节课 · 45 分钟",
    title: "从观众到操盘手",
    content: "检验你是否用商业思维内化了行为金融学，而不只是记住了概念",
    page: 40,
    type: "title"
  },
  {
    id: 2,
    title: "Part 1：SpaceX 定价 Pitch",
    subtitle: "每组 3—4 分钟，给出你的定价逻辑。",
    bullets: [
      "你们现在是参与 IPO 路演的顶级机构投资者",
      "请说明：SpaceX 的核心资产到底是什么？",
      "请区分：确定性现金流、成长性收入和期权价值"
    ],
    footer: "从商业思维看资产配置 · 中央财经大学客座课",
    page: 44
  },
  {
    id: 3,
    title: "SpaceX 三层商业模式",
    subtitle: "从运载工具公司，到数据网络公司，再到太空算力基建公司。",
    table: {
      headers: ["层级", "业务结构", "估值逻辑"],
      rows: [
        ["第一层：运载网络", "猎鹰/星舰，高频复用，压制边际成本", "现金牛产品：提供稳定基础现金流"],
        ["第二层：星链订阅", "全球 C/B 端高粘性 SaaS，覆盖偏远地区与航空市场", "明星产品：经常性收入，高毛利，享受 SaaS 溢价"],
        ["第三层：太空 AI 算力基建", "xAI + 星链，利用低温与太阳能重构算力成本", "MVP 期权：高弹性期权价值，可能触发重估"]
      ]
    },
    footer: "从商业思维看资产配置 · 中央财经大学客座课",
    page: 45
  },
  {
    id: 4,
    title: "μ 和 σ 告诉你过去发生了什么\n商业模式分析\n告诉你未来会发生什么",
    content: "脱离商业模式的变迁去谈资产配置和历史估值，就是刻舟求剑",
    type: "impact",
    page: 45
  },
  {
    id: 5,
    subtitle: "第三节",
    title: "论文与作业展示",
    content: "两篇旧论文，回答今天的新问题。",
    bullets: [
      "Benartzi & Thaler：短视损失厌恶与评估周期",
      "Baker, Ruback & Wurgler：管理层与资本市场的双向非理性",
      "两篇论文共同指向：人性的弱点不会因为技术迭代而消失"
    ],
    footer: "从商业思维看资产配置 · 中央财经大学客座课",
    page: 48
  },
  {
    id: 6,
    subtitle: "第三节",
    title: "为什么读旧论文",
    quote: "技术概念每天都在变，但商业世界的底层逻辑和人性的弱点从未改变。",
    footer: "从商业思维看资产配置 · 中央财经大学客座课",
    page: 49
  },
  {
    id: 7,
    subtitle: "展示组 A · 5 分钟 · Benartzi & Thaler (1993)",
    title: "短视损失厌恶",
    content: "展示要求（不要复述论文，要回答）：",
    bullets: [
      "论文证明长期投资者的行为时间视野只有 1 年。",
      "用我们今天的框架来解释：这意味着这个投资者在用什么错误的产品管理思维经营他的投资公司？",
      "以及，什么样的 CEO 视角能够克服这个偏差？"
    ],
    page: 46
  },
  {
    id: 8,
    subtitle: "核心发现",
    title: "若投资者每年评估一次组合\n股权溢价的规模与前景理论参数一致",
    highlight: "→ 散户的行为视野不是 30 年，而是 1 年",
    content: "这正是每天盯 K 线的错误 PM —— 他以为自己在做十年产品，却在用季度 DAU 指标管理长期组合",
    page: 47
  },
  {
    id: 9,
    subtitle: "展示组 B · 5 分钟 · Baker, Ruback & Wurgler (2004)",
    title: "行为公司金融",
    content: "展示要求：",
    bullets: [
      "论文提出了两条路径：理性管理层应对非理性投资者，以及非理性管理层在理性市场中的决策。",
      "请用云巨头疯狂囤积 GPU 这个案例，判断当前巨头的行为更接近哪条路径？",
      "你的判断对资产配置有什么含义？"
    ],
    page: 49
  },
  {
    id: 10,
    subtitle: "核心发现",
    columns: [
      {
        header: "路径一",
        title: "主要是\n投资者非理性",
        content: "应该保护管理层免受短期市场压力，让他们专注长期价值创造",
        color: "border-green-500"
      },
      {
        header: "路径二",
        title: "主要是\n管理层非理性",
        content: "应该让管理层更多响应市场价格信号，市场纪律优于内部判断",
        color: "border-red-500"
      }
    ],
    content: "这个问题没有标准答案 —— 思辨过程本身就是行为金融学的精髓",
    page: 50
  },
  {
    id: 11,
    subtitle: "展示组 C · 5 分钟 · 作业方向一",
    title: "算力资产的非线性配置逻辑",
    content: "展示要求：",
    bullets: [
      "NVIDIA vs. 云巨头的资本开支博弈",
      "这部分 CapEx 究竟是进攻性资产还是防御性负债？",
      "请给出你的折旧建模结论，以及这对资产配置者的含义"
    ],
    footer: "历史教训：2000 年光纤泡沫 —— Scaling Law 的假设是否成立，决定这是数字石油还是数字烂尾楼",
    page: 51
  },
  {
    id: 12,
    subtitle: "展示组 D · 5 分钟 · 作业方向二",
    title: "AI Agent 与无人公司",
    content: "展示要求：",
    bullets: [
      "当员工人数不再能衡量公司规模时，你用什么新坐标系来定价这类资产？",
      "Seat-based 到 Outcome-based 的定价权转移，对估值意味着什么？"
    ],
    page: 52
  },
  {
    id: 13,
    subtitle: "核心发现",
    title: "高固定成本 + 极低边际成本\n每增加一个用户，几乎是纯利润",
    content: "微软 Office 365 · Salesforce 的估值逻辑与传统制造业完全不同",
    bullets: [
      "Outcome-based 定价：能证明自己创造价值的公司才能拿到这种定价权",
      "定价权从供给方向需求方转移 —— 这是护城河的新形式"
    ],
    page: 53
  },
  {
    id: 14,
    subtitle: "收尾",
    title: "用商业思维系统性对抗不理性",
    content: "这不是彻底消除情绪，而是给情绪一个更坚固的对手",
    questions: [
      {
        trigger: "当你想割肉，问自己：",
        answer: "是价格跌了，还是这条产品线的商业逻辑被证伪了？"
      },
      {
        trigger: "当你想追涨，问自己：",
        answer: "我是看懂了这门生意的护城河，还是因为别人都在买？"
      }
    ],
    page: 54
  },
  {
    id: 15,
    title: "资产配置不是一门学完就放下的技术",
    highlight: "它是一种越用越锋利、\n越活越复利的思维方式",
    content: "每一个商业周期都是一次真实的考试",
    page: 55
  },
  {
    id: 16,
    quote: "原来人们只要掌握和不停地应用\n所有明显而且容易学习的原理，\n就能够精通许许多多的领域。",
    author: "—— 查理·芒格",
    page: 56
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = SLIDES[currentSlide];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      filter: 'blur(10px)'
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      filter: 'blur(10px)',
      transition: {
        duration: 0.5,
        ease: [0.7, 0, 0.84, 0]
      }
    })
  };

  return (
    <div className="fixed inset-0 bg-[#020205] text-white overflow-hidden font-sans select-none" style={{ background: 'radial-gradient(circle at 0% 0%, #1e1b4b 0%, #020617 50%, #000 100%)' }}>
      {/* Navigation Overlay */}
      <div className="absolute inset-x-0 bottom-24 top-0 z-10 flex">
        <div className="w-1/4 h-full cursor-w-resize" onClick={prevSlide} />
        <div className="w-1/2 h-full" />
        <div className="w-1/4 h-full cursor-e-resize" onClick={nextSlide} />
      </div>

      {/* Slide Container */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-x-0 bottom-24 top-0 flex flex-col items-center justify-center p-8 md:p-20 overflow-y-auto"
        >
          <div className="w-full max-w-5xl space-y-12">
            
            {/* Header / Subtitle */}
            {slide.subtitle && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-[10px] font-bold uppercase tracking-widest"
              >
                {slide.subtitle}
              </motion.div>
            )}

            {/* Main Title */}
            {slide.title && (
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className={`text-6xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] whitespace-pre-wrap ${
                  slide.type === 'impact' ? 'text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400' : 'text-gray-50'
                }`}
              >
                {slide.title}
                {slide.type === 'title' && <div className="mt-8 h-1 w-24 bg-indigo-500/50 rounded-full" />}
              </motion.h1>
            )}

            {/* Quote Variant */}
            {slide.quote && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative"
              >
                <div className="absolute -top-12 -left-12 text-[10rem] text-indigo-500/10 font-serif leading-none select-none">“</div>
                <p className="text-4xl md:text-6xl font-extrabold tracking-tight italic leading-tight text-gray-100 whitespace-pre-wrap relative z-10">
                  {slide.quote}
                </p>
                {slide.author && (
                  <p className="mt-12 text-3xl text-indigo-400 font-bold tracking-tight">{slide.author}</p>
                )}
              </motion.div>
            )}

            {/* Impact Text / Highlight */}
            {slide.highlight && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-400 whitespace-pre-wrap"
              >
                {slide.highlight}
              </motion.div>
            )}

            {/* Description / Content */}
            {slide.content && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl md:text-3xl text-white/80 font-medium leading-relaxed max-w-4xl"
              >
                {slide.content}
              </motion.p>
            )}

            {/* Bullet Points */}
            {slide.bullets && (
              <motion.ul
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
              >
                {slide.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-4 text-xl text-white/70 leading-relaxed">
                    <span className="mt-3 h-1.5 w-6 rounded-full bg-indigo-500/50 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </motion.ul>
            )}

            {/* Table Variant */}
            {slide.table && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl shadow-indigo-500/10"
              >
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/10">
                      {slide.table.headers.map((h, i) => (
                        <th key={i} className="p-8 text-xs font-black uppercase tracking-widest text-indigo-300 border-b border-white/10">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {slide.table.rows.map((row, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors group">
                        {row.map((cell, j) => (
                          <td key={j} className="p-8 text-lg text-white/80 border-b border-white/5 leading-relaxed group-last:border-none">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}

            {/* Columns Variant */}
            {slide.columns && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {slide.columns.map((col, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.2 }}
                    className={`p-10 rounded-[2.5rem] border-2 bg-white/5 backdrop-blur-lg ${col.color === 'border-green-500' ? 'border-green-500/20' : 'border-red-500/20'}`}
                  >
                    <div className={`${col.color === 'border-green-500' ? 'text-green-400' : 'text-red-400'} text-[10px] font-black uppercase tracking-widest mb-6`}>{col.header}</div>
                    <div className="text-4xl font-extrabold tracking-tight mb-8 whitespace-pre-wrap leading-none">{col.title}</div>
                    <p className="text-xl text-white/60 leading-relaxed font-medium">{col.content}</p>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Ending Questions Variant */}
            {slide.questions && (
              <div className="grid grid-cols-1 gap-16">
                {slide.questions.map((q, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.2 }}
                    className="space-y-6 group"
                  >
                    <h3 className="text-xl text-indigo-400 font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">{q.trigger}</h3>
                    <p className="text-5xl md:text-6xl font-black tracking-tighter text-gray-100 leading-tight">{q.answer}</p>
                    <div className="h-1 w-20 bg-indigo-500/30 rounded-full group-hover:w-40 transition-all duration-500" />
                  </motion.div>
                ))}
              </div>
            )}

            {/* Footer Text */}
            {slide.footer && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="pt-10 border-t border-white/10 text-white/40 text-sm tracking-wide font-medium"
              >
                {slide.footer}
              </motion.div>
            )}

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Floating Arrows */}
      <div className="absolute inset-y-0 left-8 flex items-center z-30 pointer-events-none">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="w-14 h-14 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-0 transition-all pointer-events-auto backdrop-blur-sm active:scale-95"
        >
          <ChevronLeft className="w-8 h-8 text-white/50" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-8 flex items-center z-30 pointer-events-none">
        <button
          onClick={nextSlide}
          disabled={currentSlide === SLIDES.length - 1}
          className="w-14 h-14 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-0 transition-all pointer-events-auto backdrop-blur-sm active:scale-95"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>

      {/* Bottom Controls & Thumbnails */}
      <footer className="absolute bottom-0 inset-x-0 h-24 bg-black/40 backdrop-blur-2xl border-t border-white/10 flex items-center justify-between px-10 z-40">
        <div className="flex gap-3 overflow-hidden">
          {SLIDES.map((s, i) => (
            <motion.div
              key={s.id}
              onClick={() => setCurrentSlide(i)}
              className={`w-20 h-12 rounded-lg cursor-pointer flex flex-col justify-end p-2 transition-all shrink-0 ${
                currentSlide === i 
                  ? 'bg-indigo-900/40 border-2 border-indigo-500 ring-4 ring-indigo-500/10' 
                  : 'bg-white/5 border border-white/10 opacity-30 hover:opacity-60'
              }`}
            >
              <div className={`h-1 w-full rounded-full ${currentSlide === i ? 'bg-indigo-500' : 'bg-white/20'}`} />
              <div className="text-[9px] font-bold mt-1 text-white/50">{String(i + 1).padStart(2, '0')}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-8">
        </div>
      </footer>

      {/* Progress Bar (Subtle top line) */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/5 z-50">
        <motion.div
          initial={false}
          animate={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
          className="h-full bg-white/10"
        />
      </div>
    </div>
  );
}
