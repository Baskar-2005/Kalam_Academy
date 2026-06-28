import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

function KalamsLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-${compact ? '2' : '3'}`}>
      <svg
        width={compact ? 36 : 48}
        height={compact ? 36 : 48}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path d="M50 67 C50 67 20 62 18 40 L18 28 C18 28 48 28 50 50 C52 28 82 28 82 28 L82 40 C80 62 50 67 50 67Z" fill="url(#navBookGrad)" />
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
          <linearGradient id="navBookGrad" x1="18" y1="28" x2="82" y2="67" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="leading-none">
        <div className={`font-extrabold text-[#1E293B] tracking-tight ${compact ? 'text-base' : 'text-lg'} leading-none`}>
          KALAM'S
        </div>
        <div className={`font-bold text-primary tracking-[0.2em] ${compact ? 'text-[10px]' : 'text-xs'} leading-tight`}>
          ACADEMY
        </div>
        {!compact && (
          <div className="text-[9px] text-foreground/50 tracking-widest font-medium">Dream • Learn • Achieve</div>
        )}
      </div>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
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
      {/* Full-width top navbar — visible when NOT scrolled */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'pointer-events-none opacity-0' : 'bg-background/80 backdrop-blur-md border-b border-border/40'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <KalamsLogo />

            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-foreground/75 hover:text-primary transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="text-sm font-medium">Login</Button>
              <Button className="rounded-full px-5 h-9 text-sm shadow-md shadow-primary/20 hover:shadow-primary/40 transition-all">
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

      {/* Floating pill navbar — visible when scrolled */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            key="floating-nav"
            initial={{ y: -80, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -80, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl"
          >
            <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-background/85 backdrop-blur-xl border border-white/40 shadow-xl shadow-black/10">
              <KalamsLogo compact />

              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="px-3 py-1.5 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/8 rounded-xl transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-xs h-8 px-3 hidden md:inline-flex">Login</Button>
                <Button size="sm" className="rounded-xl px-4 h-8 text-xs shadow-md shadow-primary/20 hover:shadow-primary/35 transition-all">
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

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed z-40 left-4 right-4 bg-background/95 backdrop-blur-xl border border-border shadow-2xl rounded-2xl overflow-hidden ${
              scrolled ? 'top-[4.5rem]' : 'top-[4.8rem]'
            }`}
          >
            <div className="p-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-2.5 text-base font-medium text-foreground hover:bg-muted rounded-xl transition-colors"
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
