import React from 'react';

const About = () => (
  <section id="about" className="section">
    <div className="container">
      <div className="v2-about-grid">
        <div className="v2-about-media">
          <img src="/Cover/fashion.webp" alt="Editorial fashion work" loading="lazy" decoding="async" />
          <img src="/Cover/architecture.webp" alt="Architectural interior work" loading="lazy" decoding="async" />
        </div>

        <div>
          <span className="eyebrow">The Studio</span>
          <h2 className="heading-lg">Founded by Fine Arts students with a devotion to honest light.</h2>
          <p className="body-lead" style={{ marginTop: 20 }}>
            Karna began with a simple belief: every fleeting moment holds a story worth
            preserving. What started as a bold creative startup by BFA (Bachelor of Fine Arts)
            students has grown into a multidisciplinary studio trusted by brands, artists, and
            filmmakers.
          </p>
          <p className="body-lead" style={{ marginTop: 14 }}>
            Whether framing a minimalist product, capturing a high-energy sports event, or
            directing a regional documentary, we bring quiet precision and unwavering dedication
            to every project.
          </p>

          <div className="v2-stats">
            <div className="v2-stat">
              <strong>12</strong>
              <span>Disciplines</span>
            </div>
            <div className="v2-stat">
              <strong>220+</strong>
              <span>Curated Frames</span>
            </div>
            <div className="v2-stat">
              <strong>BFA</strong>
              <span>Founded Studio</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
