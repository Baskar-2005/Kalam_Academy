import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-[#1E293B] text-white/80 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-bold text-xl tracking-tighter">
                K
              </div>
              <span className="font-bold text-2xl tracking-tight">
                Kalam's Academy
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              India's premium coaching institute dedicated to transforming aspirants into achievers. Guided by the vision of Dr. APJ Abdul Kalam.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#courses" className="hover:text-primary transition-colors">Our Courses</a></li>
              <li><a href="#faculty" className="hover:text-primary transition-colors">Faculty</a></li>
              <li><a href="#materials" className="hover:text-primary transition-colors">Study Materials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Courses</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">TNPSC Group 1</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">TNPSC Group 2 & 2A</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">TNPSC Group 4 & VAO</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">SSC & Banking</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Aptitude & Reasoning</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-sm mb-4 text-white/60">Subscribe to get daily current affairs and exam updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 border border-white/20 rounded-md px-4 py-2 w-full text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-primary"
              />
              <Button className="shrink-0 bg-primary hover:bg-primary/90 text-white">Subscribe</Button>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>© {new Date().getFullYear()} Kalam's Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
