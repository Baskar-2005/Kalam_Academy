import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function BookLogo({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 67 C50 67 20 62 18 40 L18 28 C18 28 48 28 50 50 C52 28 82 28 82 28 L82 40 C80 62 50 67 50 67Z" fill="url(#lsBookGrad2)" />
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
        <linearGradient id="lsBookGrad2" x1="18" y1="28" x2="82" y2="67" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'opening' | 'done'>('loading');
  const calledRef = useRef(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Progress fills: 0 → 100 over 1300ms
    const steps = [0, 18, 42, 65, 84, 100];
    const delays = [0, 220, 480, 750, 1000, 1280];
    steps.forEach((step, i) => {
      timers.push(setTimeout(() => setProgress(step), delays[i]));
    });

    // Start book-open at 1400ms AND signal content to mount
    timers.push(setTimeout(() => {
      setPhase('opening');
      if (!calledRef.current) {
        calledRef.current = true;
        onComplete(); // mount site UNDER the opening book
      }
    }, 1400));

    // Remove loading screen entirely at 2200ms (after 800ms book animation)
    timers.push(setTimeout(() => setPhase('done'), 2200));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const isOpening = phase === 'opening';

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <div className="fixed inset-0 z-[9999] overflow-hidden" key="book-loader">

          {/* ── Left book cover ── */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 origin-left overflow-hidden"
            style={{
              background: 'linear-gradient(150deg, #FFFDF8 0%, #EEF4FF 100%)',
              transformStyle: 'preserve-3d',
              perspective: '1400px',
            }}
            animate={isOpening
              ? { rotateY: -115, opacity: 0, x: '-8%' }
              : { rotateY: 0, opacity: 1, x: '0%' }
            }
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1], delay: isOpening ? 0 : 0 }}
          >
            <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="absolute left-8 right-3 h-px bg-blue-400/60" style={{ top: `${5 + i * 4.8}%` }} />
              ))}
              {/* Red margin */}
              <div className="absolute left-14 inset-y-0 w-px bg-red-400/40" />
            </div>
          </motion.div>

          {/* ── Right book cover ── */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 origin-right overflow-hidden"
            style={{
              background: 'linear-gradient(210deg, #FFFDF8 0%, #FFFBEB 100%)',
              transformStyle: 'preserve-3d',
              perspective: '1400px',
            }}
            animate={isOpening
              ? { rotateY: 115, opacity: 0, x: '8%' }
              : { rotateY: 0, opacity: 1, x: '0%' }
            }
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1], delay: isOpening ? 0 : 0 }}
          >
            <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="absolute left-3 right-8 h-px bg-amber-400/60" style={{ top: `${5 + i * 4.8}%` }} />
              ))}
              <div className="absolute right-14 inset-y-0 w-px bg-red-400/40" />
            </div>
          </motion.div>

          {/* ── Center logo + progress ── */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
            animate={isOpening ? { opacity: 0, scale: 0.88, y: -10 } : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.32, ease: 'easeIn' }}
          >
            {/* Glows */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
            </div>
            <div className="absolute top-1/3 right-1/3 w-[200px] h-[200px] rounded-full bg-secondary/8 blur-[80px]" />

            {/* Floating dots */}
            {[0,1,2,3,4,5].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-primary/20"
                style={{ width: 6, height: 6, left: `${18 + i * 13}%`, top: `${28 + (i % 3) * 20}%` }}
                animate={{ y: [0, -16, 0], opacity: [0.25, 0.55, 0.25] }}
                transition={{ duration: 2.2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.35 }}
              />
            ))}

            {/* Logo */}
            <motion.div
              className="flex flex-col items-center mb-10"
              initial={{ opacity: 0, y: 24, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              <motion.div
                className="mb-4 drop-shadow-2xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <BookLogo size={88} />
              </motion.div>
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.65 }}
              >
                <div className="text-5xl font-extrabold text-[#1E293B] tracking-tight leading-none">KALAM'S</div>
                <div className="text-[1.4rem] font-bold text-primary tracking-[0.32em] leading-snug mt-0.5">ACADEMY</div>
                <div className="text-xs text-[#1E293B]/45 tracking-[0.22em] mt-2 font-medium">Dream • Learn • Achieve</div>
              </motion.div>
            </motion.div>

            {/* Progress */}
            <motion.div
              className="relative h-[3px] bg-primary/10 rounded-full overflow-hidden"
              style={{ width: 210 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
            >
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.38, ease: 'easeOut' }}
              />
            </motion.div>
            <motion.p
              className="mt-3 text-[11px] text-foreground/35 tracking-[0.18em] uppercase font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
            >
              {progress < 50 ? 'Preparing your journey...' : progress < 95 ? 'Loading resources...' : 'Opening the book...'}
            </motion.p>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
