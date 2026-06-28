import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import BookingFlowSection from './components/BookingFlowSection';
import AboutSection from './components/AboutSection';
import AccessSection from './components/AccessSection';
import BookingFormSection from './components/BookingFormSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <BookingFlowSection />
        <AboutSection />
        <AccessSection />
        <BookingFormSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
