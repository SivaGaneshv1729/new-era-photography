import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => (
  <footer id="contact" className="v2-footer">
    <div className="container">
      <div className="v2-footer-top">
        <div>
          <span className="eyebrow" style={{ color: '#D4A373' }}>Start a Project</span>
          <h2 className="heading-lg" style={{ color: '#FAF9F6', maxWidth: 460 }}>
            Let&rsquo;s craft something timeless together.
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
            <a href="mailto:hello@karna.com" className="btn-primary" style={{ background: '#FAF9F6', color: '#141414', borderColor: '#FAF9F6' }}>
              Email Us <ArrowUpRight size={15} />
            </a>
            <a href="https://wa.me/15550198273" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ color: '#FAF9F6', borderColor: 'rgba(255,255,255,0.3)' }}>
              WhatsApp <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div>
          <h5>Contact</h5>
          <ul>
            <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Phone size={15} color="#D4A373" /> +1 (555) 019-8273
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Mail size={15} color="#D4A373" /> hello@karna.com
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <MapPin size={15} color="#D4A373" style={{ marginTop: 4, flexShrink: 0 }} />
              <span>123 Creative Ave, Studio 4<br />New York, NY 10001</span>
            </li>
          </ul>
        </div>

        <div>
          <h5>Explore</h5>
          <ul>
            <li><a href="#work">Selected Works</a></li>
            <li><a href="#services">Services &amp; Process</a></li>
            <li><a href="#about">The Studio</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#reviews">Client Notes</a></li>
          </ul>
        </div>
      </div>

      <div className="v2-footer-bottom">
        <span>&copy; {new Date().getFullYear()} KARNA Studio. All rights reserved.</span>
        <span>Photography &bull; Cinematography &bull; Direction</span>
      </div>
    </div>
  </footer>
);

export default Footer;
