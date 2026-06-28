import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Senthil Kumar',
    exam: 'Cleared TNPSC Group 2',
    rating: 5,
    text: 'The faculty at Kalam\'s Academy didn\'t just teach syllabus; they taught me how to think like an officer. The daily practice tests were the game changer for my preparation.',
  },
  {
    name: 'Anitha Raj',
    exam: 'Cleared SSC CGL',
    rating: 5,
    text: 'I struggled with Quantitative Aptitude for years. The shortcut methods and individual mentoring sessions here completely transformed my speed and accuracy.',
  },
  {
    name: 'Karthikeyan V',
    exam: 'Cleared RRB NTPC',
    rating: 5,
    text: 'The study materials are incredibly precise and up-to-date. I didn\'t have to refer to any other book. The mock interview sessions also built my confidence tremendously.',
  },
  {
    name: 'Lakshmi P (Parent)',
    exam: 'Parent of Group 4 Aspirant',
    rating: 5,
    text: 'As a parent, seeing the dedication of the mentors gave me peace of mind. They track student progress meticulously and keep parents informed. Highly recommended.',
  },
  {
    name: 'Mohamed Tariq',
    exam: 'Cleared IBPS PO',
    rating: 5,
    text: 'The competitive environment in the classroom pushes you to do better every single day. The infrastructure and computer lab facilities are top-notch.',
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-white"
          >
            Student Success Stories
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-primary-foreground/80"
          >
            Hear from those who walked the path and achieved their dreams.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay, EffectFade]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true, dynamicBullets: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="pb-16"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/20 text-center relative">
                  <Quote className="absolute top-6 left-6 w-12 h-12 text-white/10 rotate-180" />
                  <Quote className="absolute bottom-6 right-6 w-12 h-12 text-white/10" />
                  
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  
                  <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 italic text-white/90">
                    "{testimonial.text}"
                  </p>
                  
                  <div>
                    <h4 className="font-bold text-lg text-white">{testimonial.name}</h4>
                    <p className="text-sm text-secondary font-medium mt-1">{testimonial.exam}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      
      {/* Custom Swiper Styles for this section */}
      <style dangerouslySetInnerHTML={{__html: `
        .swiper-pagination-bullet { background: rgba(255,255,255,0.5); opacity: 1; }
        .swiper-pagination-bullet-active { background: #F59E0B; }
      `}} />
    </section>
  );
}
