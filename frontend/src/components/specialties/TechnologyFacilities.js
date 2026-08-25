import React from 'react';
import { Microscope } from 'lucide-react';
import './TechnologyFacilities.css';

const TechnologyFacilities = ({ data }) => {
  if (!data.facilities || data.facilities.length === 0) return null;
  return (
    <section className="tech-facilities-section">
      <div className="tech-container">
        <h2>Technology & Facilities</h2>
        <div className="tech-list">
          {data.facilities.map((fac, i) => (
             <div key={i} className="tech-item">
               <Microscope className="tech-icon" size={20} />
               <span>{fac}</span>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default TechnologyFacilities;
