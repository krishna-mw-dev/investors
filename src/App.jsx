import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/layout/Preloader';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/layout/CustomCursor';
import SocialSidebar from './components/layout/SocialSidebar';
import Hero from './components/sections/Hero';
import Ticker from './components/sections/Ticker';
import About from './components/sections/About';
import Properties from './components/sections/Properties';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import WhyUs from './components/sections/WhyUs';
import Location from './components/sections/Location';
import CTA from './components/sections/CTA';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="bg-navy text-platinum font-outfit min-h-screen">
      <Preloader />
      <CustomCursor />
      <SocialSidebar />
      <Navbar />

      <main>
        <Hero />
        <Ticker />
        <About />
        <Properties />
        <Services />
        <Testimonials />
        <WhyUs />
        <Location />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
