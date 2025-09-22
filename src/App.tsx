import About from './components/container/AboutSection/About';
import Faq from './components/container/FaqSection/Faq';
import Footer from './components/container/FooterSection';
import Hero from './components/container/HeroSection';
import Navbar from './components/container/NavbarSection/Navbar';
import Projects from './components/container/ProjectSection';
import Services from './components/container/ServiceSection';
import Testimonials from './components/container/TestimonialsSection/Testimonials';
import Contact from './components/ui/Input';
import { DarkModeProvider } from './context/DarkModeContext';

function App() {
  return (
    <DarkModeProvider>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </DarkModeProvider>
  );
}

export default App;
