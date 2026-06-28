import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Star, Award, BookOpen, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40 z-10" />
        <img 
          src="/images/hero-bg.png" 
          alt="Warm golden hour classroom" 
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-secondary/30 blur-[1px]"
            style={{
              width: Math.random() * 8 + 4 + 'px',
              height: Math.random() * 8 + 4 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: Math.random() * 4 + 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            variants={containerVars}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={itemVars} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20 backdrop-blur-sm">
              <Star className="w-4 h-4 fill-primary" />
              <span>India's Premium Coaching Academy</span>
            </motion.div>
            
            <motion.h1 variants={itemVars} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
              Dream <span className="text-primary">•</span> Learn <span className="text-secondary">•</span> Achieve
            </motion.h1>
            
            <motion.p variants={itemVars} className="text-lg sm:text-xl text-foreground/80 mb-8 leading-relaxed max-w-lg">
              Expert guidance for TNPSC, government exams, and competitive training. Step into a place where your ambition is taken seriously and your success is our mission.
            </motion.p>
            
            <motion.div variants={itemVars} className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                Enroll Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base bg-background/50 backdrop-blur-sm border-border hover:bg-background/80 hover:-translate-y-0.5 transition-all">
                Book Free Demo
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Floating Cards */}
          <div className="relative h-[500px] hidden lg:block">
            <motion.div 
              initial={{ opacity: 0, y: 40, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="absolute top-10 right-10 z-20"
            >
              <div className="bg-card/80 backdrop-blur-md border border-card-border p-6 rounded-2xl shadow-xl max-w-[240px]">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-primary fill-primary" />
                </div>
                <h3 className="font-bold text-lg mb-1">5.0 Rating</h3>
                <p className="text-sm text-muted-foreground">Based on 2,000+ student reviews on Google</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: -40, x: -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
              className="absolute bottom-20 left-10 z-30"
            >
              <div className="bg-card/80 backdrop-blur-md border border-card-border p-6 rounded-2xl shadow-xl max-w-[240px]">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-bold text-lg mb-1">TNPSC Experts</h3>
                <p className="text-sm text-muted-foreground">Top ranked faculty from across Tamil Nadu</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
