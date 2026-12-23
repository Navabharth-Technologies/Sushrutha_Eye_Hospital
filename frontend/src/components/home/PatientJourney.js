import React from 'react';
import { ArrowDown } from 'lucide-react';
import './PatientJourney.css';

const steps = [
  { id: 1, title: 'Consultation & Enquiry', desc: 'Reach out or visit Dewans Road for your eye exam.' },
  { id: 2, title: 'Precise Diagnosis', desc: 'Thorough evaluation using modern ophthalmic equipment.' },
  { id: 3, title: 'Personalised Plan', desc: 'Transparent, affordable treatment options tailored to you.' },
  { id: 4, title: 'Treatment / Surgery', desc: 'Expert medical care, eyewear, or micro-incision surgery.' },
  { id: 5, title: 'Recovery & Follow-Up', desc: 'Guided post-op care including English & Kannada videos.' },
];

const PatientJourney = () => {
  return (
    <section className="journey-section section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Our Process</h4>
          <h2 className="section-title">Patient Care Journey</h2>
        </div>

        <div className="journey-timeline">
          {steps.map((step, index) => (
            <div key={step.id} className="journey-step">
              <div className="step-number">{step.id}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="step-connector">
                  <ArrowDown size={24} className="step-arrow" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PatientJourney;
