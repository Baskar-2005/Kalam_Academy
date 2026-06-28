import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function BookLogo({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 67 C50 67 20 62 18 40 L18 28 C18 28 48 28 50 50 C52 28 82 28 82 28 L82 40 C80 62 50 67 50 67Z" fill="url(#lsBookGrad)" />
      <rect x="48" y="28" width="4" height="39" rx="2" fill="#1d4ed8" />
      <circle cx="50" cy="14" r="5" fill="#F59E0B" />
      <path d="M50 18 L50 27" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44 22 L56 22" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44 22 L41 26" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      <path d="M56 22 L59 26" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      <path d="M45 10 L50 7 L55 10 L50 13Z" fill="#1E293B" />
      <path d="M43 10 L57 10" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M50 3 L51 6 L54 6 L52 8 L53 11 L50 9 L47 11 L48 8 L46 6 L49 6Z" fill="#F59E0B" />
      <defs>
        <linearGradient id="lsBookGrad" x1="18" y1="28" x2="82" y2="67" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'opening'>('loading');

  useEffect(() => {
    const steps = [0, 20, 45, 70, 88, 100];
    const delays = [0, 280, 560, 840, 1060, 1320];
    const timers: ReturnType<typeof setTimeout>[] = [];

    steps.forEach((step, i) => {
      timers.push(setTimeout(() => setProgress(step), delays[i]));
    });

    // Trigger book-open phase
    timers.push(setTimeout(() => setPhase('opening'), 1700));
    // Hand off to site after book opens
    timers.push(setTimeout(onComplete, 2500));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const isOpening = phase === 'opening';

  return (
    <AnimatePresence>
      {(phase === 'loading' || phase === 'opening') && (
        <div className="fixed inset-0 z-[9999] overflow-hidden" key="book-loader">
          {/* ── Left book cover ── */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 origin-left flex items-center justify-end pr-8"
            style={{
              background: 'linear-gradient(135deg, #FFFDF8 0%, #EEF2FF 100%)',
              transformStyle: 'preserve-3d',
              perspective: '1200px',
              boxShadow: isOpening ? 'none' : '4px 0 20px rgba(37,99,235,0.08)',
            }}
            animate={isOpening ? { rotateY: -110, opacity: 0 } : { rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: isOpening ? 0.05 : 0 }}
          >
            {/* Spine line on right edge of left cover */}
            <div className="absolute right-0 inset-y-0 w-0.5 bg-primary/20" />
            {/* Decorative lines on page */}
            <div className="absolute inset-0 overflow-hidden opacity-30">
              {[...Array(18)].map((_, i) => (
                <div key={i} className="absolute left-8 right-4 h-px bg-primary/30" style={{ top: `${8 + i * 5}%` }} />
              ))}
            </div>
          </motion.div>

          {/* ── Right book cover ── */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 origin-right flex items-center justify-start pl-8"
            style={{
              background: 'linear-gradient(225deg, #FFFDF8 0%, #FFF7ED 100%)',
              transformStyle: 'preserve-3d',
              perspective: '1200px',
              boxShadow: isOpening ? 'none' : '-4px 0 20px rgba(245,158,11,0.08)',
            }}
            animate={isOpening ? { rotateY: 110, opacity: 0 } : { rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: isOpening ? 0.05 : 0 }}
          >
            {/* Spine line on left edge of right cover */}
            <div className="absolute left-0 inset-y-0 w-0.5 bg-secondary/20" />
            {/* Decorative lines on page */}
            <div className="absolute inset-0 overflow-hidden opacity-30">
              {[...Array(18)].map((_, i) => (
                <div key={i} className="absolute left-4 right-8 h-px bg-secondary/30" style={{ top: `${8 + i * 5}%` }} />
              ))}
            </div>
          </motion.div>

          {/* ── Center content (logo + progress) — sits between covers ── */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10"
            animate={isOpening ? { opacity: 0, scale: 0.92 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeIn' }}
          >
            {/* Warm glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
            <div className="absolute top-1/3 right-1/4 w-[250px] h-[250px] rounded-full bg-secondary/8 blur-[80px]" />

            {/* Floating knowledge dots */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-primary/20"
                style={{ width: 6, height: 6, left: `${15 + i * 14}%`, top: `${25 + (i % 3) * 22}%` }}
                animate={{ y: [0, -18, 0], opacity: [0.25, 0.6, 0.25] }}
                transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
              />
            ))}

            {/* Logo */}
            <motion.div
              className="flex flex-col items-center mb-10"
              initial={{ opacity: 0, y: 28, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            >
              <motion.div
                className="mb-4 drop-shadow-2xl"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <BookLogo size={90} />
              </motion.div>

              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-5xl font-extrabold text-[#1E293B] tracking-tight leading-none">KALAM'S</div>
                <div className="text-2xl font-bold text-primary tracking-[0.35em] leading-snug">ACADEMY</div>
                <div className="text-xs text-[#1E293B]/50 tracking-[0.25em] mt-1.5 font-medium">Dream • Learn • Achieve</div>
              </motion.div>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="relative h-[3px] bg-primary/12 rounded-full overflow-hidden"
              style={{ width: 220 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-primary to-secondary rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </motion.div>
            <motion.p
              className="mt-3 text-[11px] text-foreground/35 tracking-[0.2em] uppercase font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {progress < 50 ? 'Preparing your journey...' : progress < 90 ? 'Loading resources...' : 'Opening the book...'}
            </motion.p>
          </motion.div>

          {/* Spine / centre crease line */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-px w-0.5 bg-gradient-to-b from-primary/15 via-primary/30 to-primary/15 z-20 pointer-events-none" />
        </div>
      )}
    </AnimatePresence>
  );
}
