import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Trophy, Users, Clock3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

// ─── Animated counter value ───
function StatPill({ value, label, icon: Icon, color }: { value: string; label: string; icon: typeof Star; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/60 shadow-sm`}
    >
      <div className={`w-7 h-7 rounded-lg ${color} flex items-center justify-center shrink-0`}>
        <Icon className="w-3.5 h-3.5 text-white" />
      </div>
      <div>
        <div className="text-sm font-extrabold text-foreground leading-none">{value}</div>
        <div className="text-[10px] text-muted-foreground font-medium leading-none mt-0.5">{label}</div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 55]);
  const contentY = useTransform(scrollY, [0, 400], [0, -25]);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center overflow-hidden bg-background"
      style={{ minHeight: "92vh", paddingTop: "68px" }}
    >
      {/* ── Background image ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        {/* Deep left fade so text is always readable */}
        <div className="absolute inset-0 z-10"
          style={{ background: "linear-gradient(105deg, #FFFDF8 0%, #FFFDF8 38%, rgba(255,253,248,0.82) 58%, rgba(255,253,248,0.15) 100%)" }}
        />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
        <img
          src="/images/hero-bg.png"
          alt="Students studying"
          className="w-full h-[115%] object-cover object-center"
        />
      </motion.div>

      <div className="container relative z-20 mx-auto px-5 sm:px-8 lg:px-12 py-10">
        <div className="grid lg:grid-cols-[1fr_440px] xl:grid-cols-[1fr_480px] gap-10 xl:gap-16 items-center">

          {/* ══ LEFT: CONTENT ══ */}
          <motion.div className="max-w-2xl" style={{ y: contentY }}>

            {/* Batch announcement pill */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                NEW BATCH STARTING JULY 15, 2026
                <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>

            {/* ── Main headline — big, bold, editorial ── */}
            <div className="mb-6 space-y-0">
              {/* Line 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.28, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="leading-[1.0]"
                style={{ fontSize: "clamp(2.6rem, 6.5vw, 5.2rem)", fontWeight: 900, color: "#1E293B", letterSpacing: "-0.025em" }}
              >
                Tamil Nadu&rsquo;s{" "}
                <span
                  className="relative inline-block"
                  style={{
                    background: "linear-gradient(135deg, #2563EB 0%, #3b82f6 50%, #F59E0B 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  #1 Coaching
                </span>
              </motion.div>

              {/* Line 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.42, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="leading-[1.05]"
                style={{ fontSize: "clamp(2.6rem, 6.5vw, 5.2rem)", fontWeight: 900, letterSpacing: "-0.025em", color: "#1E293B" }}
              >
                for{" "}
                <span style={{ color: "#2563EB" }}>TNPSC</span>
                {" & "}
                <span style={{ color: "#F59E0B" }}>Govt Exams</span>
              </motion.div>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.6 }}
              className="text-base sm:text-lg text-foreground/65 mb-4 leading-relaxed max-w-lg"
            >
              Expert faculty, structured curriculum, and personalized mentoring — everything you need to <span className="font-semibold text-foreground/80">crack TNPSC Group 1, 2, 4, VAO, SSC</span> and more.
            </motion.p>

            {/* Dream • Learn • Achieve as a styled tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-3 mb-8"
            >
              {["Dream", "Learn", "Achieve"].map((word, i) => (
                <span key={word} className="flex items-center gap-3">
                  <span className={`text-sm font-bold tracking-widest uppercase ${
                    i === 0 ? "text-foreground/60" : i === 1 ? "text-primary/80" : "text-[#F59E0B]"
                  }`}>{word}</span>
                  {i < 2 && <span className="w-1 h-1 rounded-full bg-foreground/25" />}
                </span>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.82, duration: 0.55 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <Button
                size="lg"
                className="rounded-full px-8 h-12 text-sm font-bold shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all group"
                data-testid="button-enroll-hero"
              >
                <Sparkles className="mr-2 w-4 h-4 group-hover:rotate-12 transition-transform" />
                Enroll Now — Free Demo
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-7 h-12 text-sm font-semibold bg-white/70 backdrop-blur-sm border-border/50 hover:bg-white/90 hover:-translate-y-0.5 transition-all"
                data-testid="button-demo-hero"
              >
                View Courses
              </Button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.55 }}
              className="flex flex-wrap gap-2.5"
            >
              {[
                { value: "5,000+",  label: "Students Trained",  icon: Users,        color: "bg-primary",    delay: 1.0 },
                { value: "94%",     label: "Selection Rate",    icon: Trophy,       color: "bg-amber-500",  delay: 1.1 },
                { value: "10+ Yrs", label: "of Excellence",     icon: Clock3,       color: "bg-green-500",  delay: 1.2 },
                { value: "5.0 ★",  label: "Google Rating",     icon: Star,         color: "bg-rose-500",   delay: 1.3 },
                { value: "Govt.",   label: "Registered",        icon: ShieldCheck,  color: "bg-indigo-500", delay: 1.4 },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: s.delay, duration: 0.4 }}
                >
                  <StatPill value={s.value} label={s.label} icon={s.icon} color={s.color} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ══ RIGHT: IMAGE CARD COMPOSITION ══ */}
          <div className="hidden lg:flex flex-col items-end justify-center gap-4 relative">

            {/* Main image card */}
            <motion.div
              initial={{ opacity: 0, x: 40, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[380px]"
            >
              {/* Glass overlay card — top */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.7 }}
                className="absolute -top-5 -left-8 z-20 bg-white/90 backdrop-blur-xl border border-white/70 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Star className="w-4.5 h-4.5 fill-amber-500 text-amber-500" style={{ width: 18, height: 18 }} />
                </div>
                <div>
                  <div className="font-extrabold text-sm text-foreground leading-none">5.0 Google Rating</div>
                  <div className="text-xs text-muted-foreground mt-0.5">47 Verified Reviews</div>
                </div>
              </motion.div>

              {/* Rounded image frame */}
              <div className="relative overflow-hidden rounded-[28px] shadow-2xl border-4 border-white/80" style={{ aspectRatio: "4/5" }}>
                <img
                  src="/images/hero-bg.png"
                  alt="Students at Kalam's Academy"
                  className="w-full h-full object-cover object-center scale-110"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
              </div>

              {/* Bottom info card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.7 }}
                className="absolute -bottom-5 -left-6 z-20 bg-white/92 backdrop-blur-xl border border-white/70 rounded-2xl px-4 py-3.5 shadow-xl"
              >
                <div className="text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">Next Batch</div>
                <div className="font-extrabold text-foreground text-sm">TNPSC Group 1 — July 15</div>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-green-600 font-semibold">12 seats remaining</span>
                </div>
              </motion.div>

              {/* Right floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                animate-y={{ y: [0, -8, 0] }}
                className="absolute top-1/2 -right-10 z-20 bg-primary text-white rounded-2xl px-3.5 py-3 shadow-xl text-center"
              >
                <div className="text-2xl font-extrabold leading-none">94%</div>
                <div className="text-[10px] font-semibold opacity-90 leading-tight mt-0.5">Selection<br />Rate</div>
              </motion.div>

              {/* Decorative glow */}
              <div className="absolute inset-0 -z-10 blur-3xl scale-90 opacity-30 rounded-[28px] bg-primary/20" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
