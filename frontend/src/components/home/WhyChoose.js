import React from 'react';
import { Clock, Stethoscope, Monitor, Eye, Heart, ShieldCheck } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './WhyChoose.css';

const icons = [
  <Clock size={32} />,
  <Stethoscope size={32} />,
  <Monitor size={32} />,
  <Eye size={32} />,
  <Heart size={32} />,
  <ShieldCheck size={32} />,
];

const WhyChoose = () => {
  return (
    <section className="why-choose-section section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Why Choose Us</h4>
          <h2 className="section-title">Why Choose {hospitalInfo.name}</h2>
          <p style={{ maxWidth: '720px', margin: '14px auto 0', color: 'var(--color-text-muted)' }}>
            {hospitalInfo.whyChooseSummary}
          </p>
        </div>

        <div className="why-choose-grid">
          {hospitalInfo.highlights.map((feature, idx) => (
            <div key={idx} className="why-card">
              <div className="why-card-bg-number">0{idx + 1}</div>
              <div className="why-icon">
                {icons[idx]}
              </div>
              <h3 className="why-title">{feature.title}</h3>
              <p className="why-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
