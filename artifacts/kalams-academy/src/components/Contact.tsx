import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function Contact() {
  return (
    <section className="py-24 bg-muted/20" id="contact">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Get in Touch</h2>
              <p className="text-lg text-muted-foreground">Have questions about our courses? Our counseling team is ready to help you make the right choice.</p>
            </div>

            <div className="space-y-6 mb-8">
              <Card className="bg-card/50 backdrop-blur-sm border-transparent shadow-none">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Call Us</h4>
                    <p className="text-muted-foreground">+91 98765 43210</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-transparent shadow-none">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email Us</h4>
                    <p className="text-muted-foreground">admissions@kalamsacademy.in</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-transparent shadow-none">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-600 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Visit Academy</h4>
                    <p className="text-muted-foreground">123, Education Hub, Anna Nagar, Chennai, Tamil Nadu 600040</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full shadow-lg shadow-primary/20">Book Counseling Session</Button>
              <Button size="lg" variant="outline" className="rounded-full bg-[#25D366] text-white border-transparent hover:bg-[#20bd5a] hover:text-white">
                Chat on WhatsApp
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] bg-card rounded-3xl border shadow-lg overflow-hidden relative"
          >
            {/* Embedded Map Placeholder */}
            <div className="absolute inset-0 bg-muted flex items-center justify-center">
              <div className="text-center p-6">
                <MapPin className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="font-semibold text-lg text-muted-foreground">Interactive Map</h3>
                <p className="text-sm text-muted-foreground/80">Chennai Campus Location</p>
              </div>
            </div>
            
            {/* Overlay Info Card */}
            <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-md p-4 rounded-xl border shadow-sm">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <h4 className="font-semibold text-sm">Working Hours</h4>
                  <p className="text-xs text-muted-foreground">Monday to Sunday: 7:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
