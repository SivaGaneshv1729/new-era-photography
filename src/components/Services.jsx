import React from 'react';

const services = [
  {
    num: '01',
    title: 'Commercial & Product',
    desc: 'Studio-lit product photography, culinary shoots, and e-commerce visuals designed to elevate perceived brand value.',
  },
  {
    num: '02',
    title: 'Editorial & Fashion',
    desc: 'Lookbooks, campaign editorials, architectural interiors, and portrait series shot with deliberate natural and studio light.',
  },
  {
    num: '03',
    title: 'Films & Documentaries',
    desc: 'Brand films, narrative short films, cultural folk music productions, and authentic documentary storytelling.',
  },
];

const steps = [
  { num: '01', title: 'Discovery', desc: 'Align on goals, references, deliverables, and shoot timeline.' },
  { num: '02', title: 'Direction', desc: 'Moodboards, lighting plan, casting, and location scouting.' },
  { num: '03', title: 'Production', desc: 'Focused on-set execution with our BFA-trained crew.' },
  { num: '04', title: 'Post & Delivery', desc: 'Color-graded web and print masters delivered ready to publish.' },
];

const Services = () => (
  <section id="services" className="section section-alt">
    <div className="container">
      <span className="eyebrow">Services</span>
      <h2 className="heading-lg">End-to-end visual production.</h2>
      <p className="body-lead" style={{ marginTop: 14 }}>
        From initial concept boards through final color grading, we handle every stage so
        your brand stays consistent across web, print, and motion.
      </p>

      <div className="v2-services-grid">
        {services.map((s) => (
          <div key={s.num} className="v2-service-card">
            <span className="v2-service-num">{s.num}</span>
            <h3 className="heading-md">{s.title}</h3>
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.95rem', lineHeight: 1.7 }}>{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="v2-process-grid">
        {steps.map((step) => (
          <div key={step.num} className="v2-process-step">
            <span className="v2-service-num">{step.num}</span>
            <h4>{step.title}</h4>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
