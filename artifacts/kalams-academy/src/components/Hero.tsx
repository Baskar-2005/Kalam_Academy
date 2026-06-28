import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, Award, BookOpen, Users, ShieldCheck, Trophy, Clock3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRef } from 'react';

// ─── Floating notebook page SVG ───
function NotebookPage({ style }: { style: React.CSSProperties }) {
  return (
    <svg
      width="36"
      height="46"
      viewBox="0 0 36 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className="pointer-events-none select-none"
    >
      <rect x="1" y="1" width="34" height="44" rx="3" fill="white" fillOpacity="0.55" stroke="rgba(37,99,235,0.18)" strokeWidth="1" />
      {/* Red margin line */}
      <line x1="9" y1="1" x2="9" y2="45" stroke="rgba(239,68,68,0.25)" strokeWidth="1" />
      {/* Ruled lines */}
      {[10, 16, 22, 28, 34, 40].map((y) => (
        <line key={y} x1="12" y1={y} x2="31" y2={y} stroke="rgba(37,99,235,0.20)" strokeWidth="0.8" />
      ))}
      {/* Spiral holes */}
      {[8, 16, 24, 32, 40].map((y) => (
        <circle key={y} cx="4.5" cy={y} r="1.5" fill="none" stroke="rgba(37,99,235,0.25)" strokeWidth="0.8" />
      ))}
    </svg>
  );
}

// ─── Feather SVG ───
function Feather({ style }: { style: React.CSSProperties }) {
  return (
    <svg
      width="18"
      height="36"
      viewBox="0 0 18 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className="pointer-events-none select-none"
    >
      <path
        d="M9 35 C9 35 2 22 2 14 C2 6 6 1 9 1 C12 1 16 6 16 14 C16 22 9 35 9 35Z"
        fill="white"
        fillOpacity="0.55"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="0.8"
      />
      {/* Quill barbs */}
      <line x1="9" y1="35" x2="9" y2="4" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" />
      {[8, 13, 18, 23, 28].map((y) => (
        <g key={y}>
          <line x1="9" y1={y} x2="4" y2={y - 3} stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
          <line x1="9" y1={y} x2="14" y2={y - 3} stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
        </g>
      ))}
    </svg>
  );
}

// ─── Static positions (avoid random on re-render) ───
const PAGES = [
  { left: '6%',  top: '12%', dur: 9,  rot: [-8,  6, -8],  delay: 0 },
  { left: '14%', top: '55%', dur: 11, rot: [5,  -10, 5],  delay: 1.2 },
  { left: '24%', top: '25%', dur: 8,  rot: [-5,  8, -5],  delay: 0.5 },
  { left: '38%', top: '68%', dur: 10, rot: [10, -6, 10],  delay: 2.0 },
  { left: '52%', top: '10%', dur: 12, rot: [-12, 5,-12],  delay: 0.8 },
  { left: '66%', top: '45%', dur: 9,  rot: [6,  -8,  6],  delay: 1.6 },
  { left: '78%', top: '20%', dur: 11, rot: [-4,  9, -4],  delay: 0.3 },
  { left: '88%', top: '72%', dur: 8,  rot: [8,  -5,  8],  delay: 2.4 },
];

const FEATHERS = [
  { left: '10%', top: '30%', dur: 13, delay: 0.6 },
  { left: '30%', top: '15%', dur: 10, delay: 1.8 },
  { left: '55%', top: '60%', dur: 14, delay: 0.2 },
  { left: '72%', top: '35%', dur: 11, delay: 2.1 },
  { left: '85%', top: '55%', dur: 12, delay: 0.9 },
  { left: '46%', top: '80%', dur: 9,  delay: 1.4 },
];

const floatingCards = [
  { icon: Star,      bg: 'bg-amber-50',    color: 'text-amber-500',   title: '5.0 Google Rating',    sub: '47 Verified Reviews',       delay: 0.5, pos: 'top-4 right-2',    fill: true  },
  { icon: Award,     bg: 'bg-primary/10',  color: 'text-primary',     title: 'TNPSC Experts',        sub: 'Top Tamil Nadu Faculty',     delay: 0.7, pos: 'top-40 right-28', fill: false },
  { icon: BookOpen,  bg: 'bg-green-50',    color: 'text-green-600',   title: 'Personalized Coaching', sub: 'Small Batch Size',          delay: 0.9, pos: 'bottom-28 right-2', fill: false },
  { icon: Users,     bg: 'bg-purple-50',   color: 'text-purple-600',  title: '5,000+ Students',      sub: 'Success Driven Learning',    delay: 1.1, pos: 'bottom-4 right-44', fill: false },
];

const trustBadges = [
  { icon: ShieldCheck, text: 'Govt. Registered Academy',  color: 'text-green-600',  bg: 'bg-green-50' },
  { icon: Trophy,      text: '94% Selection Rate',         color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: Clock3,      text: 'Since 2014 — 10+ Years',    color: 'text-primary',   bg: 'bg-primary/8' },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY    = useTransform(scrollY, [0, 500], [0, 60]);
  const textY  = useTransform(scrollY, [0, 350], [0, -30]);

  const wordVariants = {
    hidden:  { opacity: 0, y: 36 },
    visible: (i: number) => ({
      opacity: 1, y: 0,
      transition: { delay: 0.4 + i * 0.14, duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
    }),
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center overflow-hidden bg-background"
      style={{ minHeight: '88vh', paddingTop: '72px' }}
    >
      {/* ── Background image with parallax ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        {/* Strong left gradient so nav + hero background are seamless */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF8] via-[#FFFDF8]/92 to-[#FFFDF8]/20 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF8]/30 via-transparent to-[#FFFDF8]/75 z-10" />
        <img
          src="/images/hero-bg.png"
          alt="Warm classroom"
          className="w-full h-[115%] object-cover object-center"
        />
      </motion.div>

      {/* ── Floating notebook pages (hero only) ── */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {PAGES.map((p, i) => (
          <motion.div
            key={`page-${i}`}
            className="absolute"
            style={{ left: p.left, top: p.top }}
            animate={{
              y:       [0, -32, 0],
              rotate:  p.rot,
              opacity: [0.55, 0.8, 0.55],
            }}
            transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
          >
            <NotebookPage style={{}} />
          </motion.div>
        ))}
      </div>

      {/* ── Floating feathers (hero only) ── */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {FEATHERS.map((f, i) => (
          <motion.div
            key={`feather-${i}`}
            className="absolute"
            style={{ left: f.left, top: f.top }}
            animate={{
              y:       [0, -40, 0],
              x:       [0, 8, 0],
              rotate:  [0, 15, 0],
              opacity: [0.35, 0.65, 0.35],
            }}
            transition={{ duration: f.dur, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
          >
            <Feather style={{}} />
          </motion.div>
        ))}
      </div>

      {/* ── Main content ── */}
      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0">
        <div className="grid lg:grid-cols-[1fr_400px] gap-8 xl:gap-14 items-center">

          {/* Left */}
          <motion.div className="max-w-xl" style={{ y: textY }}>
            {/* Rating badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.55 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-sm font-semibold mb-6 shadow-sm"
            >
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              5.0 Google Rating (47 Reviews)
            </motion.div>

            {/* Headline */}
            <h1 className="font-extrabold tracking-tight leading-[1.0] mb-5" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
              {['Dream', '•', 'Learn', '•'].map((w, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  className={`inline-block mr-2 ${w === '•' ? 'text-primary' : 'text-[#1E293B]'}`}
                >
                  {w}
                </motion.span>
              ))}
              <br />
              <motion.span
                custom={4}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="inline-block text-[#F59E0B]"
              >
                Achieve
              </motion.span>
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="text-base sm:text-lg text-foreground/70 mb-7 leading-relaxed"
            >
              Empowering aspirants to crack TNPSC and competitive exams with expert guidance, smart strategies, and personalized mentoring.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.55 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <Button
                size="lg"
                className="rounded-full px-8 h-12 text-sm font-semibold shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all"
                data-testid="button-enroll-hero"
              >
                Enroll Now <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 h-12 text-sm font-semibold bg-white/65 backdrop-blur-sm border-border/50 hover:bg-white/90 hover:-translate-y-0.5 transition-all"
                data-testid="button-demo-hero"
              >
                Book Free Demo
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="flex flex-wrap gap-2"
            >
              {trustBadges.map(({ icon: Icon, text, color, bg }) => (
                <div
                  key={text}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${bg} border border-white/60 shadow-sm`}
                >
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                  <span className={`text-xs font-semibold ${color}`}>{text}</span>
                </div>
              ))}
            </motion.div>

            {/* Dot trust line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="mt-5 flex items-center gap-5 flex-wrap"
            >
              {['TNPSC Specialists', '5,000+ Alumni', 'Results Every Batch'].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-xs text-foreground/55 font-semibold">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: floating glass cards */}
          <div className="relative h-[460px] hidden lg:block">
            {floatingCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 36, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.85, delay: card.delay, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute ${card.pos}`}
                >
                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: card.delay }}
                    className="bg-white/80 backdrop-blur-xl border border-white/70 p-4 rounded-2xl shadow-xl min-w-[175px]"
                  >
                    <div className={`w-9 h-9 rounded-xl ${card.bg} flex items-center justify-center mb-2.5`}>
                      <Icon className={`w-4.5 h-4.5 ${card.color}${card.fill ? ' fill-amber-500' : ''}`} style={{ width: 18, height: 18 }} />
                    </div>
                    <div className="font-bold text-foreground text-sm leading-tight">{card.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{card.sub}</div>
                  </motion.div>
                </motion.div>
              );
            })}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/6 blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>
  );
}
