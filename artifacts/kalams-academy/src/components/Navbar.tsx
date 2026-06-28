import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function KalamsLogo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <div className={`flex items-center gap-${compact ? '2' : '2.5'}`}>
      <svg
        width={compact ? 34 : 44}
        height={compact ? 34 : 44}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M50 67 C50 67 20 62 18 40 L18 28 C18 28 48 28 50 50 C52 28 82 28 82 28 L82 40 C80 62 50 67 50 67Z"
          fill="url(#navBookGradA)"
        />
        <rect x="48" y="28" width="4" height="39" rx="2" fill="#1d4ed8" />
        <circle cx="50" cy="14" r="5" fill="#F59E0B" />
        <path d="M50 18 L50 27" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M44 22 L56 22" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M44 22 L41 26" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <path d="M56 22 L59 26" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <path d="M45 10 L50 7 L55 10 L50 13Z" fill={light ? 'white' : '#1E293B'} />
        <path d="M43 10 L57 10" stroke={light ? 'white' : '#1E293B'} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M50 3 L51 6 L54 6 L52 8 L53 11 L50 9 L47 11 L48 8 L46 6 L49 6Z" fill="#F59E0B" />
        <defs>
          <linearGradient id="navBookGradA" x1="18" y1="28" x2="82" y2="67" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="leading-none">
        <div className={`font-extrabold tracking-tight leading-none ${compact ? 'text-sm' : 'text-base'} ${light ? 'text-white' : 'text-[#1E293B]'}`}>
          KALAM'S
        </div>
        <div className={`font-bold text-primary tracking-[0.18em] leading-tight ${compact ? 'text-[9px]' : 'text-[10px]'}`}>
          ACADEMY
        </div>
        {!compact && (
          <div className={`text-[8px] tracking-widest font-medium ${light ? 'text-white/60' : 'text-foreground/45'}`}>
            Dream • Learn • Achieve
          </div>
        )}
      </div>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 70);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Courses', href: '#courses' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* ─── Top bar: fully transparent, no background ─── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'opacity-0 pointer-events-none translate-y-[-6px]' : 'opacity-100'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-3">
            <KalamsLogo />

            <nav className="hidden md:flex space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-[#1E293B]/80 hover:text-primary transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" size="sm" className="text-sm font-medium text-foreground/80">Login</Button>
              <Button className="rounded-full px-5 h-9 text-sm font-semibold shadow-md shadow-primary/20 hover:shadow-primary/40 transition-all">
                Enroll Now <ChevronRight className="ml-1 w-3.5 h-3.5" />
              </Button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ─── Floating pill nav: appears on scroll ─── */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            key="floating-nav"
            initial={{ y: -70, opacity: 0, scale: 0.94 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -70, opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[860px]"
          >
            <div className="flex items-center justify-between px-4 py-2.5 rounded-[20px] bg-white/88 backdrop-blur-2xl border border-white/50 shadow-[0_8px_40px_rgba(0,0,0,0.10),0_0_0_1px_rgba(255,255,255,0.6)_inset]">
              <KalamsLogo compact />

              <nav className="hidden md:flex items-center gap-0.5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="px-3.5 py-1.5 text-sm font-semibold text-foreground/65 hover:text-primary hover:bg-primary/6 rounded-xl transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-xs h-8 px-3 hidden md:inline-flex text-foreground/70">Login</Button>
                <Button size="sm" className="rounded-[14px] px-4 h-8 text-xs font-semibold shadow-md shadow-primary/25 hover:shadow-primary/40 transition-all">
                  Enroll Now
                </Button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-1.5 text-foreground"
                  data-testid="button-mobile-menu-float"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Mobile menu ─── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed z-40 left-3 right-3 bg-white/95 backdrop-blur-2xl border border-border shadow-2xl rounded-2xl overflow-hidden ${
              scrolled ? 'top-[4.8rem]' : 'top-16'
            }`}
          >
            <div className="p-4 space-y-0.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-2.5 text-base font-semibold text-foreground/80 hover:bg-primary/6 hover:text-primary rounded-xl transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-nav-${link.name.toLowerCase()}`}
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
