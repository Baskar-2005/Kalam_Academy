import { useEffect, useRef, useState } from 'react';
import CountUp from 'react-countup';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 15000, label: 'Students Enrolled', suffix: '+' },
  { value: 92, label: 'Success Rate', suffix: '%' },
  { value: 15, label: 'Years Experience', suffix: '+' },
  { value: 50, label: 'Expert Faculty', suffix: '+' }
];

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 tracking-tight">
                {isInView ? (
                  <CountUp end={stat.value} duration={2.5} separator="," />
                ) : (
                  "0"
                )}
                <span className="text-secondary">{stat.suffix}</span>
              </div>
              <div className="text-sm md:text-base font-medium text-primary-foreground/80 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
