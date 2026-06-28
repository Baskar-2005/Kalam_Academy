import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'done'>('loading');

  useEffect(() => {
    const steps = [0, 20, 45, 70, 88, 100];
    const delays = [0, 300, 600, 900, 1100, 1400];
    const timers: ReturnType<typeof setTimeout>[] = [];

    steps.forEach((step, i) => {
      timers.push(setTimeout(() => setProgress(step), delays[i]));
    });

    timers.push(
      setTimeout(() => {
        setPhase('done');
        setTimeout(onComplete, 700);
      }, 1900)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase === 'loading' && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FFFDF8] overflow-hidden"
        >
          {/* Warm ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary/10 blur-[80px] pointer-events-none" />

          {/* Floating particles */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-primary/20"
              style={{
                left: `${10 + i * 11}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
            />
          ))}

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center mb-12"
          >
            {/* SVG Logo — open book with graduation cap figure */}
            <motion.svg
              width="100"
              height="100"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="mb-4 drop-shadow-xl"
            >
              {/* Book pages */}
              <path d="M50 72 C50 72 16 68 14 44 L14 30 C14 30 48 34 50 52 C52 34 86 30 86 30 L86 44 C84 68 50 72 50 72Z" fill="#2563EB" opacity="0.15" />
              <path d="M50 70 C50 70 18 65 16 42 L16 29 C44 25 50 50 50 50 C50 50 56 25 84 29 L84 42 C82 65 50 70 50 70Z" fill="#2563EB" opacity="0.3" />
              <path d="M50 67 C50 67 20 62 18 40 L18 28 C18 28 48 28 50 50 C52 28 82 28 82 28 L82 40 C80 62 50 67 50 67Z" fill="url(#bookGrad)" />
              {/* Spine */}
              <rect x="48" y="28" width="4" height="39" rx="2" fill="#1d4ed8" />
              {/* Graduation figure */}
              <circle cx="50" cy="14" r="5" fill="#F59E0B" />
              <path d="M50 18 L50 27" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M44 22 L56 22" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M44 22 L41 26" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
              <path d="M56 22 L59 26" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
              {/* Cap */}
              <path d="M45 10 L50 7 L55 10 L50 13Z" fill="#1E293B" />
              <path d="M43 10 L57 10" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
              {/* Star */}
              <path d="M50 3 L51 6 L54 6 L52 8 L53 11 L50 9 L47 11 L48 8 L46 6 L49 6Z" fill="#F59E0B" />
              <defs>
                <linearGradient id="bookGrad" x1="18" y1="28" x2="82" y2="67" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2563EB" />
                  <stop offset="1" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </motion.svg>

            {/* Academy name */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-extrabold text-[#1E293B] tracking-tight leading-none">KALAM'S</span>
              </div>
              <div className="text-2xl font-bold text-primary tracking-[0.3em] leading-tight">ACADEMY</div>
              <div className="text-sm text-[#1E293B]/60 tracking-widest mt-1 font-medium">Dream • Learn • Achieve</div>
            </motion.div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 240 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="relative h-1 bg-primary/15 rounded-full overflow-hidden"
            style={{ width: 240 }}
          >
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-4 text-xs text-foreground/40 tracking-widest uppercase font-medium"
          >
            {progress < 50 ? 'Preparing your journey...' : progress < 90 ? 'Loading resources...' : 'Almost there...'}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
