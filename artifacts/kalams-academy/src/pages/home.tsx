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
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingElements } from '@/components/FloatingElements';

export function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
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
      <AdmissionForm />
      <Contact />
      <Footer />
      <FloatingElements /> 
    </main>
  );
}
