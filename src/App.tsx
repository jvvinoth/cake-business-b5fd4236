import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CakeGallery from './components/CakeGallery';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <CakeGallery />
        <HowItWorks />
        <Testimonials />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;
