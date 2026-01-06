
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar scrolled={scrolled} />
      
      <main>
        <section id="home" className="scroll-mt-24">
          <Hero />
        </section>

        <section id="services" className="py-20 bg-slate-50 scroll-mt-24">
          <Services />
        </section>

        <section id="reviews" className="py-20 bg-white scroll-mt-24">
          <Reviews />
        </section>

        <section id="location" className="py-20 bg-slate-50 scroll-mt-24">
          <Location />
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
