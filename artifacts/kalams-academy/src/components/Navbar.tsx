import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function KalamsLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center ${compact ? 'gap-2' : 'gap-2.5'}`}>
      <svg
        width={compact ? 32 : 42}
        height={compact ? 32 : 42}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path d="M50 67 C50 67 20 62 18 40 L18 28 C18 28 48 28 50 50 C52 28 82 28 82 28 L82 40 C80 62 50 67 50 67Z" fill="url(#nbGrad)" />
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
          <linearGradient id="nbGrad" x1="18" y1="28" x2="82" y2="67" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" /><stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="leading-none">
        <div className={`font-extrabold tracking-tight leading-none text-[#1E293B] ${compact ? 'text-sm' : 'text-base'}`}>KALAM'S</div>
        <div className={`font-bold text-primary tracking-[0.18em] leading-tight ${compact ? 'text-[9px]' : 'text-[10px]'}`}>ACADEMY</div>
        {!compact && <div className="text-[8px] tracking-widest font-medium text-foreground/40">Dream • Learn • Achieve</div>}
      </div>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Home',       href: '#' },
    { name: 'Courses',    href: '#courses' },
    { name: 'Faculty',    href: '#faculty' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Contact',    href: '#contact' },
  ];

  return (
    <>
      {/* ═══ SINGLE NAVBAR that morphs between transparent & pill ═══ */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-0">
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
        >
          <motion.div
            animate={scrolled ? {
              maxWidth: '880px',
              marginTop: '12px',
              borderRadius: '20px',
              paddingLeft: '16px',
              paddingRight: '16px',
              paddingTop: '10px',
              paddingBottom: '10px',
              backgroundColor: 'rgba(255,255,255,0.88)',
              backdropFilter: 'blur(24px)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.10), inset 0 0 0 1px rgba(255,255,255,0.6)',
            } : {
              maxWidth: '1280px',
              marginTop: '0px',
              borderRadius: '0px',
              paddingLeft: '32px',
              paddingRight: '32px',
              paddingTop: '16px',
              paddingBottom: '16px',
              backgroundColor: 'rgba(255,253,248,0)',
              backdropFilter: 'blur(0px)',
              boxShadow: '0 0 0 rgba(0,0,0,0)',
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100%-2rem)] flex items-center justify-between border border-transparent"
            style={scrolled ? { borderColor: 'rgba(255,255,255,0.45)' } : { borderColor: 'transparent' }}
          >
            {/* Logo */}
            <KalamsLogo compact={scrolled} />

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-0.5">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-1.5 text-sm font-semibold rounded-xl transition-all ${
                    scrolled
                      ? 'text-foreground/65 hover:text-primary hover:bg-primary/6'
                      : 'text-[#1E293B]/80 hover:text-primary'
                  }`}
                  data-testid={`link-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-2.5">
              <Button variant="ghost" size="sm" className="text-sm font-medium text-foreground/75 h-8">Login</Button>
              <Button
                size="sm"
                className={`font-semibold shadow-md shadow-primary/20 hover:shadow-primary/40 transition-all ${
                  scrolled ? 'rounded-[14px] px-4 h-8 text-xs' : 'rounded-full px-5 h-9 text-sm'
                }`}
              >
                Enroll Now <ChevronRight className="ml-1 w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-foreground"
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* ═══ Mobile menu ═══ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-40 left-3 right-3 top-[72px] bg-white/96 backdrop-blur-2xl border border-border shadow-2xl rounded-2xl overflow-hidden"
          >
            <div className="p-4 space-y-0.5">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-base font-semibold text-foreground/80 hover:bg-primary/6 hover:text-primary rounded-xl transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 flex flex-col gap-2 border-t mt-2">
                <Button variant="outline" className="w-full rounded-xl">Login</Button>
                <Button className="w-full rounded-xl">Enroll Now</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
