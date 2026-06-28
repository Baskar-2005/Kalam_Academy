import { motion } from 'framer-motion';

function NotebookPage({ x, y, dur, rotA, rotB, delay, size }: {
  x: string; y: string; dur: number; rotA: number; rotB: number; delay: number; size: number;
}) {
  const w = size;
  const h = Math.round(size * 1.3);
  return (
    <motion.div
      className="fixed pointer-events-none select-none"
      style={{ left: x, top: y, zIndex: 2, willChange: 'transform' }}
      animate={{ y: [0, -38, 0], rotate: [rotA, rotB, rotA], opacity: [0.45, 0.7, 0.45] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <svg width={w} height={h} viewBox={`0 0 36 47`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="34" height="45" rx="3" fill="white" fillOpacity="0.5" stroke="rgba(37,99,235,0.16)" strokeWidth="1" />
        <line x1="9" y1="1" x2="9" y2="46" stroke="rgba(239,68,68,0.2)" strokeWidth="1" />
        {[10,16,22,28,34,40].map(y => (
          <line key={y} x1="12" y1={y} x2="31" y2={y} stroke="rgba(37,99,235,0.18)" strokeWidth="0.8" />
        ))}
        {[8,16,24,32,40].map(cy => (
          <circle key={cy} cx="4.5" cy={cy} r="1.4" fill="none" stroke="rgba(37,99,235,0.22)" strokeWidth="0.8" />
        ))}
      </svg>
    </motion.div>
  );
}

function Feather({ x, y, dur, delay }: { x: string; y: string; dur: number; delay: number }) {
  return (
    <motion.div
      className="fixed pointer-events-none select-none"
      style={{ left: x, top: y, zIndex: 2, willChange: 'transform' }}
      animate={{ y: [0, -44, 0], x: [0, 7, 0], rotate: [0, 14, 0], opacity: [0.28, 0.5, 0.28] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <svg width="15" height="30" viewBox="0 0 18 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 35 C9 35 2 22 2 14 C2 6 6 1 9 1 C12 1 16 6 16 14 C16 22 9 35 9 35Z"
          fill="white" fillOpacity="0.5" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" />
        <line x1="9" y1="35" x2="9" y2="4" stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" />
        {[8,13,18,23,28].map(y => (
          <g key={y}>
            <line x1="9" y1={y} x2="4" y2={y-3} stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" />
            <line x1="9" y1={y} x2="14" y2={y-3} stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

// Deterministic spread: pages + feathers across full page height
const PAGES = [
  { x:'4%',  y:'5%',  dur:9,  rotA:-8, rotB:6,  delay:0,   size:30 },
  { x:'12%', y:'38%', dur:11, rotA:5,  rotB:-9, delay:1.2, size:26 },
  { x:'8%',  y:'70%', dur:10, rotA:-6, rotB:8,  delay:2.1, size:32 },
  { x:'22%', y:'18%', dur:8,  rotA:9,  rotB:-4, delay:0.5, size:28 },
  { x:'32%', y:'55%', dur:12, rotA:-10,rotB:5,  delay:3.0, size:24 },
  { x:'28%', y:'88%', dur:9,  rotA:4,  rotB:-8, delay:1.7, size:30 },
  { x:'46%', y:'8%',  dur:13, rotA:-5, rotB:10, delay:0.8, size:26 },
  { x:'50%', y:'48%', dur:10, rotA:7,  rotB:-5, delay:2.5, size:28 },
  { x:'44%', y:'78%', dur:11, rotA:-9, rotB:6,  delay:0.3, size:32 },
  { x:'64%', y:'22%', dur:9,  rotA:6,  rotB:-8, delay:1.5, size:24 },
  { x:'70%', y:'60%', dur:12, rotA:-4, rotB:9,  delay:2.8, size:30 },
  { x:'68%', y:'92%', dur:8,  rotA:8,  rotB:-6, delay:0.6, size:26 },
  { x:'82%', y:'12%', dur:11, rotA:-7, rotB:5,  delay:1.9, size:28 },
  { x:'88%', y:'45%', dur:9,  rotA:5,  rotB:-10,delay:3.2, size:32 },
  { x:'80%', y:'80%', dur:13, rotA:-8, rotB:7,  delay:0.9, size:24 },
  { x:'94%', y:'30%', dur:10, rotA:10, rotB:-5, delay:2.2, size:30 },
  { x:'92%', y:'65%', dur:8,  rotA:-6, rotB:8,  delay:1.1, size:26 },
];

const FEATHERS = [
  { x:'7%',  y:'25%', dur:14, delay:0.7 },
  { x:'18%', y:'60%', dur:11, delay:2.3 },
  { x:'35%', y:'33%', dur:13, delay:0.4 },
  { x:'42%', y:'72%', dur:12, delay:1.8 },
  { x:'58%', y:'15%', dur:15, delay:0.2 },
  { x:'63%', y:'50%', dur:10, delay:2.9 },
  { x:'75%', y:'82%', dur:14, delay:1.3 },
  { x:'87%', y:'20%', dur:11, delay:0.6 },
  { x:'91%', y:'55%', dur:13, delay:2.0 },
  { x:'96%', y:'88%', dur:12, delay:1.0 },
];

export function GlobalParticles() {
  return (
    <>
      {PAGES.map((p, i) => <NotebookPage key={`gp-${i}`} {...p} />)}
      {FEATHERS.map((f, i) => <Feather key={`gf-${i}`} {...f} />)}
    </>
  );
}
