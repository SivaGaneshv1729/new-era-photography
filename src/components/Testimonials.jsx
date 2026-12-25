import React from 'react';

const testimonials = [
  {
    quote: 'The visual storytelling and cinematography completely transformed how we perceive our own brand.',
    name: 'John Doe',
    role: 'Art Director',
    avatar: 'https://cdn.21st.dev/assets/mirror/f7/f72a5321d9c055324b83d9aca5fa248af5f99213b63da015c188955f8b5f0223.jpg',
  },
  {
    quote: 'Every shot feels meticulously crafted. The attention to lighting and composition is world-class.',
    name: 'Sophia Lee',
    role: 'Creative Lead',
    avatar: 'https://cdn.21st.dev/assets/mirror/57/57501d26f0a1500d35e3feb532be175cda3d4ad5d9ab7dd2ddbc346a81687641.jpg',
  },
  {
    quote: 'An extraordinary eye for emotion. The resulting portfolio speaks volumes with almost zero retouching.',
    name: 'Michael Johnson',
    role: 'Editor in Chief',
    avatar: 'https://cdn.21st.dev/assets/mirror/55/55053b4b68b2e6eb9cd8d3057617e989f97b0fccf54eb0d46ab3f2907d2c27bb.jpg',
  },
];

const Testimonials = () => (
  <section id="reviews" className="section">
    <div className="container">
      <span className="eyebrow">Client Notes</span>
      <h2 className="heading-lg">Words from people we have worked with.</h2>

      <div className="v2-quotes-grid">
        {testimonials.map((t) => (
          <blockquote key={t.name} className="v2-quote-card">
            <p className="v2-quote-text">&ldquo;{t.quote}&rdquo;</p>
            <footer className="v2-quote-author">
              <img src={t.avatar} alt={t.name} loading="lazy" decoding="async" />
              <div>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
