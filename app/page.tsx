import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { AdditionalProjects } from '@/components/AdditionalProjects';
import { Education } from '@/components/Education';
import { Contact } from '@/components/Contact';

export default function HomePage() {
  return (
    <div className="space-y-0">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <AdditionalProjects />
      <Education />
      <Contact />
    </div>
  );
}
