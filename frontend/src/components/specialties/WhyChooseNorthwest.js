import React from 'react';
import { ShieldCheck } from 'lucide-react';
import './WhyChooseNorthwest.css';

const WhyChooseNorthwest = ({ data }) => {
  if (!data.whyNorthwest || data.whyNorthwest.length === 0) return null;
  return (
    <section className="why-choose-section">
      <div className="why-choose-container">
        <div className="why-header">
          <h2>Why Choose Northwest</h2>
          <p>Excellence in {data.title}</p>
        </div>
        <div className="why-grid">
          {data.whyNorthwest.map((item, i) => (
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
export default WhyChooseNorthwest;
