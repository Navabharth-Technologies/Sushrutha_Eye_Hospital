import React from 'react';
import './ConsultationJourney.css';

const ConsultationJourney = ({ data }) => {
  const steps = [];
  if (data.preConsultation && data.preConsultation.length > 0) {
    steps.push({ title: 'Pre-Consultation', content: data.preConsultation });
  }
  if (data.whatToExpect && data.whatToExpect.length > 0) {
    steps.push({ title: 'During Consultation', content: data.whatToExpect });
  }
  if (data.postConsultation && data.postConsultation.length > 0) {
    steps.push({ title: 'Post-Consultation', content: data.postConsultation });
  }

  if (steps.length === 0) return null;

  return (
    <section className="consultation-journey-section">
      <div className="journey-container">
        <h2>Your Consultation Journey</h2>
        <div className="journey-timeline">
          {steps.map((step, idx) => (
             <div key={idx} className="journey-step">
               <div className="step-number">0{idx + 1}</div>
               <div className="step-content">
                 <h3>{step.title}</h3>
                 <ul>
                   {step.content.map((item, i) => <li key={i}>{item}</li>)}
                 </ul>
               </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ConsultationJourney;
