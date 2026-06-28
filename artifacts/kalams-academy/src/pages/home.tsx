import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { WhyUs } from '@/components/WhyUs';
import { Courses } from '@/components/Courses';
import { Timeline } from '@/components/Timeline';
import { Faculty } from '@/components/Faculty';
import { Testimonials } from '@/components/Testimonials';
import { StudyMaterials } from '@/components/StudyMaterialsPreview';
import { Gallery } from '@/components/Gallery';
import { AdmissionForm } from '@/components/AdmissionForm';
import { CurrentAffairs } from '@/components/CurrentAffairs';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingElements } from '@/components/FloatingElements';
import { GlobalParticles } from '@/components/GlobalParticles';

export function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      {/* Global floating particles — site-wide, z-index 2, pointer-events-none */}
      <GlobalParticles />

      <Navbar />
      <Hero />
      <Stats />
      <WhyUs />
      <Courses />
      <Timeline />
      <Faculty />
      <Testimonials />
      <StudyMaterials />
      <Gallery />
      <CurrentAffairs />
      <AdmissionForm />
      <Contact />
      <Footer />
      <FloatingElements />
    </main>
  );
}
