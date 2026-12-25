import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import '../index.css';

const Hero = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="hero hero-section" id="home">
      
      {/* Brand Name Text (Revealed when video fades) */}
      <motion.div 
        style={{ position: 'absolute', zIndex: 1, textAlign: 'center' }}
      >
        <motion.h1 
          className="display-text" 
          style={{ 
            fontSize: 'clamp(4rem, 12vw, 10rem)', 
            color: 'white', 
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '8px',
            lineHeight: '1'
          }}
          animate={isPaused ? { scale: 1 } : { scale: [0.98, 1.05] }}
          transition={{ duration: 16, repeat: Infinity, repeatType: 'reverse', ease: "linear" }}
        >
          KARNA
        </motion.h1>
      </motion.div>

      {/* Looping Hero Video (auto-optimized via Cloudinary for mobile vs desktop) */}
      <motion.video 
        autoPlay 
        loop 
        muted 
        playsInline
        preload="metadata"
        src="https://res.cloudinary.com/ngnxyvnm/video/upload/f_auto,q_auto,w_1280/v1790794686/hero-video.mp4"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 2
        }}
        // 16-second animation cycle starting with text
        animate={isPaused ? { opacity: 0 } : { opacity: [0, 0, 1, 1, 0] }}
        transition={isPaused ? { duration: 0.5 } : { 
          duration: 16, 
          times: [0, 0.0625, 0.15625, 0.90625, 1], 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Top Gradient Overlay to ensure Navbar is visible */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '25%',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
        zIndex: 3,
        pointerEvents: 'none'
      }} />

      {/* Bottom Gradient Overlay for smooth transition to gallery section */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '20%',
        background: 'linear-gradient(to top, rgba(0,0,0,1), transparent)',
        zIndex: 3,
        pointerEvents: 'none'
      }} />

      {/* Pause Button */}
      <button
        onClick={() => setIsPaused(!isPaused)}
        className="hero-pause-btn"
        aria-label={isPaused ? 'Play hero video' : 'Pause hero video'}
        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--primary-red)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
      >
        {isPaused ? <Play size={22} /> : <Pause size={22} />}
      </button>
    </section>
  );
};

export default Hero;
