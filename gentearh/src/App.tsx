import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { SolutionsSplit } from './components/SolutionsSplit';
import { CorporateSolutions } from './components/CorporateSolutions';
import { CandidateServices } from './components/CandidateServices';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-gold selection:text-white">
      <Header />
      
      <main>
        <Hero />
        <AboutUs />
        <SolutionsSplit />
        <CorporateSolutions />
        <div className="w-full h-8 bg-white"></div>
        <CandidateServices />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
