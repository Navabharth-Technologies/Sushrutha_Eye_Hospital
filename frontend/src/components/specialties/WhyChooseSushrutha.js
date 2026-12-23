import React from 'react';
import { ShieldCheck } from 'lucide-react';
import './WhyChooseSushrutha.css';

const WhyChooseSushrutha = ({ data }) => {
  if (!data.whySushrutha || data.whySushrutha.length === 0) return null;
  return (
    <section className="why-choose-section">
      <div className="why-choose-container">
        <div className="why-header">
          <h2>Why Choose Sushrutha Eye Hospital</h2>
          <p>Excellence in {data.title}</p>
        </div>
        <div className="why-grid">
          {data.whySushrutha.map((item, i) => (
            <div key={i} className="why-item">
              <ShieldCheck className="why-icon" size={24} />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default WhyChooseSushrutha;
