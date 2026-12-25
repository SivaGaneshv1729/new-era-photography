import React from 'react';

const teamData = [
  { name: 'Logan Dang', role: 'Lead Cinematographer', image: 'https://cdn.21st.dev/assets/localized/a15173e6535b3403cf75d3a251b152b66cb158540ae6fe0cef584477d25c296d.png' },
  { name: 'Ana Belić', role: 'Art Director', image: 'https://cdn.21st.dev/assets/localized/642c6a86e5fbd3b161614c1493159ed72ba9f28fd64bbd3dac1aaf902841acbb.png' },
  { name: 'Brian Hanley', role: 'Creative Producer', image: 'https://cdn.21st.dev/assets/localized/16f617e9aa4511f685dd437418d90bcb53817ed5031cd822d60db98848ad536f.png' },
  { name: 'Darko Stanković', role: 'Lead Photographer', image: 'https://cdn.21st.dev/assets/localized/90f8eb479a4a56a4da83ebf6be45a9ff73515b0af2cff481f665ea40189a8137.png' },
  { name: 'Elena Rostova', role: 'Lead Editor', image: 'https://cdn.21st.dev/assets/localized/a15173e6535b3403cf75d3a251b152b66cb158540ae6fe0cef584477d25c296d.png' },
];

const Team = () => (
  <section id="team" className="section section-alt">
    <div className="container">
      <span className="eyebrow">The Collective</span>
      <h2 className="heading-lg">Meet the creative minds behind the lens.</h2>

      <div className="v2-team-grid">
        {teamData.map((member) => (
          <div key={member.name} className="v2-team-card">
            <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Team;
