import React from 'react';
import { Activity } from 'lucide-react';
import './CareAreas.css';

const CareAreas = ({ data }) => {
  if (!data.careAreas || data.careAreas.length === 0) return null;
  return (
    <section className="care-areas-section">
      <div className="care-areas-container">
        <h2>Available Care Areas</h2>
        <div className="care-areas-grid">
          {data.careAreas.map((area, i) => (
            <div key={i} className="care-area-card">
              <div className="card-icon-wrap"><Activity size={24} /></div>
              <p>{area}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default CareAreas;
