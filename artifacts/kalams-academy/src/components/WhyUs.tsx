import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Users, Target, Calendar, Clock, GraduationCap, Video, BrainCircuit } from 'lucide-react';

const features = [
  { icon: Users, title: 'Experienced Faculty', description: 'Learn from Tamil Nadu\'s top-ranked educators with proven track records.' },
  { icon: Target, title: 'One-to-One Mentoring', description: 'Personalized attention to identify your weak spots and turn them into strengths.' },
  { icon: Calendar, title: 'Daily Practice Tests', description: 'Regular assessments to build confidence and time-management skills.' },
  { icon: BookOpen, title: 'Comprehensive Material', description: 'Updated study notes, previous year questions, and current affairs.' },
  { icon: Clock, title: 'Small Batch Size', description: 'Limited students per batch ensures focused learning and zero distractions.' },
  { icon: GraduationCap, title: 'Doubt Clearing', description: 'Dedicated sessions to resolve every single query before moving forward.' },
];

export function WhyUs() {
  return (
    <section className="py-24 bg-muted/50" id="why-us">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground font-medium text-sm mb-4"
          >
            The Kalam Advantage
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6 text-foreground"
          >
            Why Choose Kalam's Academy?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            We don't just teach; we mentor, guide, and support you until you achieve your dream government job.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/70 backdrop-blur-sm border-card-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
