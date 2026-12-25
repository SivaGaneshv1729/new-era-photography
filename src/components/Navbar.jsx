import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Team', href: '#team' },
  { label: 'Reviews', href: '#reviews' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`v2-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="container v2-nav-inner">
          <button type="button" className="v2-brand" onClick={() => go('#home')}>
            KARNA
          </button>

          <ul className="v2-nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => { e.preventDefault(); go(link.href); }}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button type="button" className="v2-nav-cta" onClick={() => go('#contact')}>
            Book a Shoot
          </button>

          <button
            type="button"
            className="v2-menu-btn"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="v2-drawer" role="dialog" aria-modal="true">
          <button
            type="button"
            className="v2-drawer-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); go(link.href); }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="btn-primary"
            style={{ marginTop: 12 }}
            onClick={() => go('#contact')}
          >
            Book a Shoot
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
