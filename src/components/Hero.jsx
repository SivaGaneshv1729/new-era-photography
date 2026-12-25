import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="v2-hero">
      <video
        className="v2-hero-video"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/Cover/architecture.webp"
        src="https://res.cloudinary.com/ngnxyvnm/video/upload/f_auto,q_auto,w_1280/v1790794686/hero-video.mp4"
      />
      <div className="v2-hero-scrim" />

      <div className="container">
        <div className="v2-hero-content">
          <span className="eyebrow" style={{ color: '#E6CCB2' }}>
            Karna Studio &mdash; Photography &amp; Film
          </span>
          <h1 className="heading-xl">
            Visual stories crafted with quiet precision.
          </h1>
          <p className="body-lead" style={{ color: 'rgba(255,255,255,0.82)', marginTop: 20 }}>
            Editorial photography, commercial campaigns, documentaries, and short films
            produced for brands and storytellers who value restraint and craft.
          </p>
          <div className="v2-hero-actions">
            <button type="button" className="btn-primary" onClick={() => scrollTo('#work')}>
              Explore Portfolio <ArrowRight size={15} />
            </button>
            <button type="button" className="btn-ghost" onClick={() => scrollTo('#contact')}>
              Inquire Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
