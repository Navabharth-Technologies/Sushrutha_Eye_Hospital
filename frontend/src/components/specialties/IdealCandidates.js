import React from 'react';
import { Users } from 'lucide-react';
import './IdealCandidates.css';

const IdealCandidates = ({ data }) => {
  if (!data.idealCandidates || data.idealCandidates.length === 0) return null;
  return (
    <section className="ideal-candidates-section">
      <div className="ideal-container">
        <h2>Conditions & Candidates</h2>
        <div className="ideal-grid">
          {data.idealCandidates.map((c, i) => (
             <div key={i} className="ideal-item">
               <Users className="ideal-icon" size={20} />
               <span>{c}</span>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default IdealCandidates;
