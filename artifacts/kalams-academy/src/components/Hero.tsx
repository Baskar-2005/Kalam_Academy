import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, Award, BookOpen, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRef } from 'react';

const floatingCards = [
  {
    icon: Star,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-500',
    title: '5.0 Google Rating',
    sub: '47 Reviews',
    delay: 0.6,
    pos: 'top-8 right-4',
    fillStar: true,
  },
  {
    icon: Award,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    title: 'TNPSC Experts',
    sub: 'Top Tamil Nadu Faculty',
    delay: 0.8,
    pos: 'top-44 right-32',
    fillStar: false,
  },
  {
    icon: BookOpen,
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600',
    title: 'Personalized Coaching',
    sub: 'Small Batch Size',
    delay: 1.0,
    pos: 'bottom-32 right-4',
    fillStar: false,
  },
  {
    icon: Users,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    title: '5,000+ Students',
    sub: 'Success Driven Learning',
    delay: 1.2,
    pos: 'bottom-8 right-48',
    fillStar: false,
  },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);
  const textY = useTransform(scrollY, [0, 400], [0, -40]);

  const wordVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.3 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-background">
      {/* Background with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF8] via-[#FFFDF8]/95 to-[#FFFDF8]/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FFFDF8]/80 z-10" />
        <img
          src="/images/hero-bg.png"
          alt="Warm golden hour classroom"
          className="w-full h-[110%] object-cover object-center scale-105"
        />
      </motion.div>

      {/* Subtle ambient particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: (4 + (i % 4) * 3) + 'px',
              height: (4 + (i % 4) * 3) + 'px',
              left: (8 + i * 7.5) + '%',
              top: (15 + (i % 5) * 15) + '%',
              background: i % 3 === 0 ? 'rgba(37,99,235,0.18)' : i % 3 === 1 ? 'rgba(245,158,11,0.18)' : 'rgba(37,99,235,0.10)',
            }}
            animate={{ y: [0, -25 - (i % 4) * 8, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
          />
        ))}
      </div>

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_420px] gap-8 xl:gap-16 items-center min-h-[calc(100dvh-5rem)]">

          {/* Left: Content */}
          <motion.div className="py-16 lg:py-0 max-w-2xl" style={{ y: textY }}>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-sm font-semibold mb-8 shadow-sm"
            >
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              5.0 Google Rating (47 Reviews)
            </motion.div>

            {/* Headline — word by word */}
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.0] mb-6">
              {['Dream', '•', 'Learn', '•'].map((word, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  className={`inline-block mr-3 ${word === '•' ? 'text-primary' : 'text-[#1E293B]'}`}
                >
                  {word}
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.7 }}
              className="text-lg sm:text-xl text-foreground/70 mb-10 leading-relaxed max-w-xl"
            >
              Empowering aspirants to crack TNPSC and other competitive exams with expert guidance, smart strategies, and personalized mentoring.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button
                size="lg"
                className="rounded-full px-9 h-14 text-base font-semibold shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all"
                data-testid="button-enroll-hero"
              >
                Enroll Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-9 h-14 text-base font-semibold bg-white/60 backdrop-blur-sm border-border/60 hover:bg-white/90 hover:-translate-y-0.5 transition-all"
                data-testid="button-demo-hero"
              >
                Book Free Demo
              </Button>
            </motion.div>

            {/* Trust line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-8 flex items-center gap-6 flex-wrap"
            >
              {['TNPSC Specialists', '5,000+ Alumni', 'Results Every Batch'].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-sm text-foreground/60 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Floating glass cards */}
          <div className="relative h-[520px] hidden lg:block">
            {floatingCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, delay: card.delay, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute ${card.pos}`}
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="bg-white/75 backdrop-blur-xl border border-white/60 p-4 rounded-2xl shadow-xl min-w-[180px]"
                  >
                    <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center mb-3`}>
                      <Icon className={`w-5 h-5 ${card.iconColor}${card.fillStar ? ' fill-amber-500' : ''}`} />
                    </div>
                    <div className="font-bold text-foreground text-sm">{card.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{card.sub}</div>
                  </motion.div>
                </motion.div>
              );
            })}

            {/* Glow behind cards */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>
  );
}
