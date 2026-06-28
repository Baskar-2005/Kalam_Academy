import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Newspaper, RefreshCw, ChevronRight, BookOpen,
  Globe, TrendingUp, Landmark, FlaskConical, Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Category = "All" | "Tamil Nadu" | "India" | "Economy" | "Science" | "Awards";

interface NewsItem {
  id: number;
  category: Category;
  title: string;
  detail: string;
  tag: string;
  relevance: string[];
  icon: typeof Globe;
  color: string;
  bg: string;
}

const allNews: NewsItem[] = [
  {
    id: 1,
    category: "Tamil Nadu",
    title: "Tamil Nadu CM announces Smart Village Mission 2026",
    detail: "Chief Minister launches digital infrastructure scheme covering 12,000 villages across 38 districts with broadband connectivity.",
    tag: "Tamil Nadu",
    relevance: ["TNPSC Gr.1", "TNPSC Gr.2"],
    icon: Landmark,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: 2,
    category: "India",
    title: "Union Cabinet approves National Skill Development Mission 3.0",
    detail: "Cabinet clears Rs 8,400 crore scheme to skill 2 crore youth in AI, green energy, and semiconductor sectors by 2028.",
    tag: "Central Govt",
    relevance: ["SSC CGL", "TNPSC Gr.1"],
    icon: Globe,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    id: 3,
    category: "Economy",
    title: "RBI keeps repo rate unchanged at 6.25% in June 2026 meet",
    detail: "MPC maintains status quo citing manageable inflation at 4.1% and steady GDP growth projection of 7.2% for FY2026-27.",
    tag: "Economy",
    relevance: ["Banking", "SSC CGL", "TNPSC Gr.1"],
    icon: TrendingUp,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    id: 4,
    category: "Science",
    title: "ISRO-NASA NISAR satellite completes first full orbit successfully",
    detail: "Joint radar satellite maps earth surface changes, agricultural shifts, and water table levels across South Asia.",
    tag: "Science & Tech",
    relevance: ["TNPSC Gr.1", "SSC CGL"],
    icon: FlaskConical,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    id: 5,
    category: "Tamil Nadu",
    title: "TN launches free residential coaching for TNPSC aspirants",
    detail: "State announces free coaching for 10,000 BC/MBC/SC/ST candidates preparing for Group 1 and Group 2 exams this year.",
    tag: "Tamil Nadu",
    relevance: ["TNPSC All Groups"],
    icon: BookOpen,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: 6,
    category: "Awards",
    title: "Padma Awards 2026 announced with 4 recipients from Tamil Nadu",
    detail: "TN recipients include Dr. Sivakami in literature, T. Rajasekaran in traditional medicine, and two others in performing arts.",
    tag: "Awards",
    relevance: ["TNPSC Gr.4", "SSC", "Banking"],
    icon: Award,
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    id: 7,
    category: "India",
    title: "Supreme Court upholds OBC reservations in local body elections",
    detail: "Five-judge bench rules that triple test conditions adequately protect backward class representation in local governance.",
    tag: "Polity",
    relevance: ["TNPSC Gr.1", "TNPSC Gr.2"],
    icon: Landmark,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    id: 8,
    category: "Economy",
    title: "India forex reserves cross 700 billion dollars for the first time",
    detail: "Foreign exchange reserves hit a historic high of 703.4 billion USD as of June 20, 2026 driven by FII inflows and exports.",
    tag: "Economy",
    relevance: ["Banking", "SSC CGL"],
    icon: TrendingUp,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    id: 9,
    category: "Science",
    title: "DRDO hypersonic missile tested successfully at Mach 6 speed",
    detail: "HSTDV-2 tested for 300 seconds at APJ Abdul Kalam Island, Odisha — a major milestone in indigenous defence capability.",
    tag: "Defence",
    relevance: ["TNPSC Gr.1", "SSC CGL", "CAPF"],
    icon: FlaskConical,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

const CATEGORIES: Category[] = ["All", "Tamil Nadu", "India", "Economy", "Science", "Awards"];

function formatDate(d: Date) {
  return d.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}
function formatTime(d: Date) {
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

export function CurrentAffairs() {
  const [active, setActive] = useState<Category>("All");
  const [now, setNow] = useState(new Date());
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const filtered = active === "All" ? allNews : allNews.filter((n) => n.category === active);

  return (
    <section className="py-20 bg-gradient-to-b from-background to-primary/4 relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 left-0 w-[300px] h-[300px] rounded-full bg-secondary/6 blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="max-w-2xl mx-auto text-center mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 border border-primary/20">
            <Newspaper className="w-4 h-4" />
            Live Current Affairs
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-3 tracking-tight">
            Today&rsquo;s Top Stories
          </h2>
          <p className="text-muted-foreground text-base">
            Curated daily for TNPSC, SSC, Banking &amp; Railway aspirants. Stay ahead of every exam.
          </p>
        </motion.div>

        {/* Live date bar */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 p-3.5 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/60"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-semibold text-foreground">{formatDate(now)}</span>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              Updated {formatTime(now)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Sourced for TNPSC, SSC, Banking</span>
            <Button
              size="sm"
              variant="outline"
              className="rounded-xl text-xs h-7 gap-1.5"
              onClick={() => setAnimKey((k) => k + 1)}
              data-testid="button-refresh-news"
            >
              <RefreshCw className="w-3 h-3" /> Refresh
            </Button>
          </div>
        </motion.div>

        {/* Category filters */}
        <motion.div
          className="flex flex-wrap gap-2 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all border ${
                active === cat
                  ? "bg-primary text-white border-primary shadow-md shadow-primary/25"
                  : "bg-card text-foreground/70 border-border hover:border-primary/40 hover:text-primary"
              }`}
              data-testid={`filter-news-${cat.toLowerCase().replace(" ", "-")}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* News grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active}-${animKey}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filtered.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  whileHover={{ y: -4 }}
                  className="group bg-card/80 backdrop-blur-sm border border-border/60 rounded-2xl p-5 cursor-default transition-all hover:border-primary/30 hover:shadow-lg"
                  data-testid={`card-news-${item.id}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center`}>
                      <Icon className={`w-[18px] h-[18px] ${item.color}`} />
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${item.bg} ${item.color} tracking-wide uppercase`}>
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground text-sm leading-snug mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {item.detail}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.relevance.map((r) => (
                      <span
                        key={r}
                        className="text-[10px] bg-primary/8 text-primary px-2 py-0.5 rounded-full font-semibold border border-primary/15"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm text-muted-foreground mb-3">
            Students enrolled at Kalam&rsquo;s Academy receive daily current affairs PDF notes + MCQs every morning.
          </p>
          <Button
            className="rounded-full px-8 shadow-md shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
            data-testid="button-current-affairs-enroll"
          >
            Access Full Current Affairs <ChevronRight className="ml-1 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
