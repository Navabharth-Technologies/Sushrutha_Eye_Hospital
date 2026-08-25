import React from 'react';
import { HeartPulse } from 'lucide-react';
import './BenefitsSection.css';

const BenefitsSection = ({ data }) => {
  if (!data.benefits || data.benefits.length === 0) return null;
  return (
    <section className="benefits-section">
      <div className="benefits-container">
        <h2>Benefits of Care</h2>
        <div className="benefits-list">
          {data.benefits.map((b, i) => (
             <div key={i} className="benefit-item">
               <HeartPulse className="benefit-icon" size={24} />
               <p>{b}</p>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default BenefitsSection;
