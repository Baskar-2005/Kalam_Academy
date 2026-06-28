import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const contactItems = [
  {
    icon: Phone,
    bg: 'bg-primary/10',
    color: 'text-primary',
    title: 'Call Us',
    detail: '+91 98765 43210',
    sub: 'Mon–Sun: 7 AM – 9 PM',
    href: 'tel:+919876543210',
  },
  {
    icon: Mail,
    bg: 'bg-secondary/10',
    color: 'text-secondary',
    title: 'Email Us',
    detail: 'admissions@kalamsacademy.in',
    sub: 'Reply within 4 hours',
    href: 'mailto:admissions@kalamsacademy.in',
  },
  {
    icon: MapPin,
    bg: 'bg-green-500/10',
    color: 'text-green-600',
    title: 'Visit Academy',
    detail: '123, Education Hub, Anna Nagar',
    sub: 'Chennai, Tamil Nadu 600040',
    href: 'https://maps.google.com',
  },
];

export function Contact() {
  return (
    <section className="py-24 bg-muted/20 relative overflow-hidden" id="contact">
      {/* Ambient blobs */}
      <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 left-0 w-[400px] h-[400px] rounded-full bg-secondary/8 blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 border border-primary/20">
            <MapPin className="w-4 h-4" />
            Find Us
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 tracking-tight">Get in Touch</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Have questions? Our counseling team is ready to help you choose the right path.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact cards + CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ x: 4, scale: 1.01 }}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-card/70 backdrop-blur-sm border border-border/60 shadow-sm hover:shadow-md transition-all group cursor-pointer block"
                  data-testid={`link-contact-${item.title.toLowerCase().replace(' ', '-')}`}
                >
                  <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-0.5">{item.title}</div>
                    <div className="font-bold text-foreground">{item.detail}</div>
                    <div className="text-sm text-muted-foreground">{item.sub}</div>
                  </div>
                  <div className={`ml-auto w-8 h-8 rounded-full ${item.bg} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0`}>
                    <ChevronRight className={`w-4 h-4 ${item.color}`} />
                  </div>
                </motion.a>
              );
            })}

            {/* Hours card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="p-5 rounded-2xl bg-primary/8 border border-primary/20"
            >
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-5 h-5 text-primary" />
                <span className="font-bold text-foreground">Working Hours</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {[
                  ['Monday – Friday', '7:00 AM – 9:00 PM'],
                  ['Saturday', '7:00 AM – 7:00 PM'],
                  ['Sunday', '9:00 AM – 5:00 PM'],
                  ['Holidays', 'By appointment'],
                ].map(([day, time]) => (
                  <div key={day} className="flex flex-col">
                    <span className="text-muted-foreground text-xs">{day}</span>
                    <span className="font-semibold text-foreground">{time}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <Button size="lg" className="rounded-full px-7 shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all flex-1 sm:flex-none" data-testid="button-book-counseling">
                Book Counseling Session
              </Button>
              <Button
                size="lg"
                className="rounded-full px-7 flex-1 sm:flex-none hover:-translate-y-0.5 transition-all"
                style={{ background: '#25D366', color: 'white' }}
                data-testid="button-whatsapp-contact"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp Us
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="h-[560px] rounded-3xl overflow-hidden border border-border shadow-2xl shadow-black/8 relative"
          >
            {/* OpenStreetMap embed centered on Anna Nagar, Chennai */}
            <iframe
              title="Kalam's Academy Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=80.1850%2C13.0750%2C80.2150%2C13.1050&layer=mapnik&marker=13.0900%2C80.2000"
              className="w-full h-full border-0"
              loading="lazy"
              style={{ filter: 'saturate(1.1) brightness(1.02)' }}
            />

            {/* Overlay info card pinned at bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-4 left-4 right-4 bg-background/92 backdrop-blur-lg border border-border/60 shadow-xl rounded-2xl p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-foreground text-sm">Kalam's Academy — Anna Nagar</div>
                  <div className="text-xs text-muted-foreground mt-0.5 truncate">123, Education Hub, Anna Nagar, Chennai – 600040</div>
                </div>
                <a
                  href="https://maps.google.com/?q=Anna+Nagar+Chennai"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-open-maps"
                >
                  <Button size="sm" variant="outline" className="rounded-xl text-xs shrink-0">
                    Directions
                  </Button>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
