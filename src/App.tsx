import { useLenis } from './hooks/useLenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Services from './components/Services';
import Products from './components/Products';
import Testimonial from './components/Testimonial';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useLenis();

  return (
    <div className="grain-overlay">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Products />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
