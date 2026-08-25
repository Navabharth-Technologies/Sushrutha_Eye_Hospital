import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import './SpecialtyOverview.css';

const SpecialtyOverview = ({ data }) => {
  return (
    <section className="specialty-overview">
      <div className="specialty-overview-container">
        <div className="overview-text">
          <h2>What Is {data.title}?</h2>
          <p>{data.overview}</p>
        </div>
        <div className="overview-features">
          <h3>Key Features</h3>
          <ul className="features-list">
            {data.keyFeatures && data.keyFeatures.map((feat, i) => (
              <li key={i}><CheckCircle2 size={20} className="feature-icon" /> <span>{feat}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
export default SpecialtyOverview;
