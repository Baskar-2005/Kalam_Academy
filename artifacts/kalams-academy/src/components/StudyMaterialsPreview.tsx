import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileText, FileSearch, BookOpen, Clock, Brain } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const materials = [
  { title: 'TNPSC Previous Papers', type: 'PDF', icon: FileSearch, size: '2.4 MB', category: 'Question Bank' },
  { title: 'Daily Current Affairs - Dec', type: 'PDF', icon: Clock, size: '1.1 MB', category: 'Current Affairs' },
  { title: 'General Studies Handbook', type: 'E-Book', icon: BookOpen, size: '5.6 MB', category: 'E-Books' },
  { title: 'Aptitude Formulas Cheat Sheet', type: 'PDF', icon: Brain, size: '0.8 MB', category: 'Daily Notes' },
  { title: 'History Important Dates', type: 'PDF', icon: FileText, size: '1.5 MB', category: 'Practice Papers' },
  { title: 'Weekly Mock Test #45', type: 'PDF', icon: FileSearch, size: '3.2 MB', category: 'Question Bank' },
];

const categories = ['All', 'Question Bank', 'Current Affairs', 'E-Books', 'Daily Notes', 'Practice Papers'];

export function StudyMaterials() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredMaterials = activeCategory === 'All' 
    ? materials 
    : materials.filter(m => m.category === activeCategory);

  return (
    <section className="py-24 bg-muted/30" id="materials">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground font-medium text-sm mb-4"
          >
            Free Resources
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6 text-foreground"
          >
            Study Materials
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Access our premium curated content designed to give you an edge in your preparation.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-card text-foreground hover:bg-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredMaterials.map((material, index) => (
              <motion.div
                key={material.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="bg-card/80 backdrop-blur-sm border-card-border hover:shadow-lg transition-shadow group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <material.icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-muted text-muted-foreground">
                        {material.type}
                      </span>
                    </div>
                    
                    <h3 className="font-bold text-lg mb-1 line-clamp-1">{material.title}</h3>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-sm text-muted-foreground">{material.size}</span>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full text-primary hover:text-primary-foreground hover:bg-primary">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-12">
          <Button variant="outline" className="rounded-full px-8">
            View All Materials
          </Button>
        </div>
      </div>
    </section>
  );
}
