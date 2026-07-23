import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TechnicalSkills } from './components/TechnicalSkills';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProfessionalHighlights } from './components/ProfessionalHighlights';
import { CareerPathTree } from './components/CareerPathTree';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <HeroSection />
        
        <div id="about" className="scroll-mt-24"></div>
        <ExperienceSection />
        
        <ProjectsSection />
        <TechnicalSkills />
        
        <ProfessionalHighlights />

        <CareerPathTree />

        <ContactSection />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
