import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, Clock, Award, Users, BookOpen } from 'lucide-react';

const courses = [
  {
    id: 'tnpsc',
    title: 'TNPSC Mastery',
    category: 'Government Exams',
    description: 'Comprehensive coaching for Group 1, Group 2/2A, and Group 4 exams. Covers complete syllabus with regular mock tests.',
    duration: '6-12 Months',
    success: '94%',
    highlights: ['Bilingual Material', 'Daily Current Affairs', 'Interview Guidance'],
    icon: Award,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    id: 'ssc',
    title: 'SSC & Banking',
    category: 'Central Exams',
    description: 'Targeted preparation for SSC CGL, CHSL, IBPS PO, and Clerk. Focuses on speed and accuracy with shortcut techniques.',
    duration: '6 Months',
    success: '88%',
    highlights: ['Speed Math', 'Computer Lab Access', 'Weekly Mock Tests'],
    icon: BookOpen,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  {
    id: 'railway',
    title: 'Railway (RRB)',
    category: 'Central Exams',
    description: 'Specialized batches for RRB NTPC, Group D, and ALP. Exhaustive coverage of technical and non-technical subjects.',
    duration: '4-6 Months',
    success: '85%',
    highlights: ['Technical Expert Faculty', 'Previous Year Qs', 'Psychometric Test Prep'],
    icon: Users,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    id: 'aptitude',
    title: 'Aptitude & Reasoning',
    category: 'Skill Development',
    description: 'Master quantitative aptitude and logical reasoning. Essential for all competitive exams and campus placements.',
    duration: '3 Months',
    success: '98%',
    highlights: ['Shortcut Methods', 'Topic-wise Practice', 'Doubt Sessions'],
    icon: Clock,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  }
];

export function Courses() {
  const [activeCourse, setActiveCourse] = useState(courses[0].id);

  return (
    <section className="py-24 bg-background relative" id="courses">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4"
          >
            Our Programs
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-6 text-foreground"
          >
            Comprehensive Courses
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Structured curriculum, expert faculty, and proven methodologies to help you crack the toughest exams.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 flex flex-col gap-4">
            {courses.map((course) => (
              <button
                key={course.id}
                onClick={() => setActiveCourse(course.id)}
                className={`text-left p-6 rounded-2xl transition-all duration-300 border ${
                  activeCourse === course.id 
                    ? 'bg-card border-primary shadow-lg shadow-primary/10 scale-[1.02]' 
                    : 'bg-muted/50 border-transparent hover:bg-muted hover:scale-[1.01]'
                }`}
              >
                <h3 className={`text-lg font-bold mb-1 ${activeCourse === course.id ? 'text-primary' : 'text-foreground'}`}>
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground">{course.category}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {courses.map((course) => (
                course.id === activeCourse && (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    <Card className="h-full bg-card/80 backdrop-blur-md border-card-border shadow-xl overflow-hidden relative">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                      
                      <CardContent className="p-8 md:p-10 relative z-10 flex flex-col h-full">
                        <div className="flex items-start justify-between mb-6">
                          <div className={`w-16 h-16 rounded-2xl ${course.bgColor} flex items-center justify-center`}>
                            <course.icon className={`w-8 h-8 ${course.color}`} />
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground mb-1">Success Rate</div>
                            <div className="text-2xl font-bold text-primary">{course.success}</div>
                          </div>
                        </div>
                        
                        <h3 className="text-3xl font-bold mb-4">{course.title}</h3>
                        <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                          {course.description}
                        </p>
                        
                        <div className="grid sm:grid-cols-2 gap-6 mb-10">
                          <div>
                            <div className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                              <Clock className="w-4 h-4" /> Duration
                            </div>
                            <div className="font-semibold">{course.duration}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground mb-2">Key Highlights</div>
                            <ul className="space-y-2">
                              {course.highlights.map((highlight, idx) => (
                                <li key={idx} className="flex items-center gap-2 font-medium text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        
                        <div className="mt-auto pt-6 border-t border-border flex flex-wrap gap-4 items-center">
                          <Button size="lg" className="rounded-full">
                            Enroll in {course.title} <ChevronRight className="ml-2 w-4 h-4" />
                          </Button>
                          <Button size="lg" variant="outline" className="rounded-full">
                            Download Syllabus
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
