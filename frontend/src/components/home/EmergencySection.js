import React from 'react';
import { Phone, Ambulance } from 'lucide-react';
import './EmergencySection.css';
import emergencyImg from '../../assets/images/emergency_care.png';

const EmergencySection = () => {
  return (
    <section className="emergency-section section-padding">
      <div className="container emergency-container">
        
        <div className="emergency-content">
          <h4 className="section-subtitle">24x7 Critical Care</h4>
          <h2 className="section-title text-white">Emergency Care That Saves Lives</h2>
          
          <p className="emergency-description">
            When seconds matter, trust Northwest Hospital – a trusted Trauma & Accident Emergency Hospital in Bangalore. Our 24×7 emergency team delivers rapid response, advanced critical care, and compassionate treatment. Call now or book an appointment for expert, life-saving care.
          </p>

          <div className="emergency-features">
            <div className="e-feature">
              <Ambulance size={24} className="e-icon" />
              <span>ACLS/BLS Ambulance</span>
            </div>
            <div className="e-feature">
              <div className="e-icon text-icon">ICU</div>
              <span>Advanced Critical Care</span>
            </div>
            <div className="e-feature">
              <div className="e-icon text-icon">OT</div>
              <span>Emergency Operation Theatres</span>
            </div>
          </div>

          <div className="emergency-actions">
            <a href="tel:+919035515866" className="btn btn-red btn-large">
              <Phone size={20} className="btn-icon" /> Call Emergency
            </a>
          </div>
        </div>

        <div className="emergency-visual">
          <div className="emergency-img-wrapper">
            <img src={emergencyImg} alt="Northwest Hospital Emergency Care" className="emergency-img" />
            <div className="red-accent-border"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default EmergencySection;
