import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import InfiniteGallery from './components/InfiniteGallery';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Footer from './components/Contact';
import './index.css';

function App() {
  useEffect(() => {
    // Use native smooth scrolling on touch/mobile devices for better performance and battery life
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;
    if (isTouchDevice) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <InfiniteGallery />
        <Team />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

export default App;
