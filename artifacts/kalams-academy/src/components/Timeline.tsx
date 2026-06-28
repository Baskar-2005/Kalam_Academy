import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { UserPlus, BookOpen, PenTool, BarChart, Users, FileCheck, Trophy } from 'lucide-react';

const steps = [
  { title: 'Student Joins', desc: 'Counseling & batch allocation based on goals.', icon: UserPlus },
  { title: 'Foundation Classes', desc: 'Building strong basics in core subjects.', icon: BookOpen },
  { title: 'Daily Practice', desc: 'Rigorous daily assignments & tests.', icon: PenTool },
  { title: 'Weekly Tests', desc: 'Comprehensive weekend mock exams.', icon: FileCheck },
  { title: 'Performance Analysis', desc: 'One-on-one mentoring to improve weak areas.', icon: BarChart },
  { title: 'Mock Interviews', desc: 'Panel interviews with retired bureaucrats.', icon: Users },
  { title: 'Government Exam', desc: 'Appearing for the final exam with confidence.', icon: PenTool },
  { title: 'Success', desc: 'Securing the dream government job.', icon: Trophy },
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-24 bg-muted/30 overflow-hidden relative" ref={containerRef}>
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-foreground"
          >
            The Journey to Success
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our proven methodology transforms aspirants into achievers through a structured, step-by-step process.
          </p>
        </div>

        <div className="relative">
          {/* Central Line Background */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2" />
          
          {/* Animated SVG Line */}
          <svg className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-4 -translate-x-1/2 h-full z-10" preserveAspectRatio="none">
            <motion.line
              x1="50%"
              y1="0"
              x2="50%"
              y2="100%"
              stroke="var(--primary)"
              strokeWidth="4"
              style={{ pathLength }}
            />
          </svg>

          <div className="space-y-12 relative z-20">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Content */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:text-left md:pr-12' : 'md:text-right md:pl-12'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="bg-card p-6 rounded-2xl border border-card-border shadow-sm hover:shadow-md transition-shadow"
                    >
                      <h3 className="text-xl font-bold mb-2 text-foreground">{step.title}</h3>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </motion.div>
                  </div>

                  {/* Icon Node */}
                  <div className="absolute left-0 md:left-1/2 -translate-x-1/2 flex items-center justify-center mt-6 md:mt-0">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
                      className={`w-14 h-14 rounded-full border-4 border-background flex items-center justify-center ${index === steps.length - 1 ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground'}`}
                    >
                      <step.icon className="w-6 h-6" />
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
