import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

const faculties = [
  {
    name: 'Dr. Ramesh Kumar',
    role: 'Head of TNPSC Department',
    qualification: 'Ph.D. in History, 15+ Years Exp.',
    image: '/images/faculty-3.png',
    philosophy: 'History is not just dates; it\'s the story of our civilization. I make students live the story.',
  },
  {
    name: 'Priya Dharshini',
    role: 'Quantitative Aptitude Expert',
    qualification: 'M.Sc. Mathematics, 8+ Years Exp.',
    image: '/images/faculty-2.png',
    philosophy: 'Numbers don\'t lie, and they don\'t have to be scary. We build speed through logic, not rote memorization.',
  },
  {
    name: 'Arun Karthik',
    role: 'Current Affairs & General Studies',
    qualification: 'UPSC Interview Candidate, 10+ Years Exp.',
    image: '/images/faculty-1.png',
    philosophy: 'Connecting today\'s news with tomorrow\'s exam questions. That\'s the secret to cracking General Studies.',
  },
  {
    name: 'Nithya S',
    role: 'Reasoning & Logic Faculty',
    qualification: 'B.E., Former Bank PO, 6+ Years Exp.',
    image: '/images/faculty-4.png',
    philosophy: 'Every puzzle has a pattern. Once you see the pattern, you hold the key to the solution.',
  }
];

export function Faculty() {
  return (
    <section className="py-24 bg-background" id="faculty">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground font-medium text-sm mb-4"
          >
            Our Mentors
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6 text-foreground"
          >
            Learn from the Best
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Our faculty members are subject matter experts dedicated to your success.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {faculties.map((faculty, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden bg-card/80 backdrop-blur-sm border-card-border shadow-lg group hover:-translate-y-2 transition-all duration-300">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img 
                    src={faculty.image} 
                    alt={faculty.name} 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-1">{faculty.name}</h3>
                    <p className="text-sm font-medium text-white/80">{faculty.role}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="text-sm font-semibold text-primary mb-3">{faculty.qualification}</div>
                  <p className="text-muted-foreground text-sm italic border-l-2 border-secondary pl-3">
                    "{faculty.philosophy}"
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
