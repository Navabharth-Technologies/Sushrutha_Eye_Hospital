import React from 'react';
import { Phone, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './EmergencySection.css';
import bannerImg from '../../assets/images/eye_emergency.png';

const EmergencySection = () => {
  return (
    <section className="emergency-section section-padding">
      <div className="container emergency-container">

        <div className="emergency-content">
          <h4 className="section-subtitle">LASIK, PRK &amp; Eye Emergencies</h4>
          <h2 className="section-title text-white">Precision Vision Care When You Need It Most</h2>

          <p className="emergency-description">
            {hospitalInfo.aboutParagraphs[1]}
          </p>

          <div className="emergency-features">
            <div className="e-feature">
              <Sparkles size={24} className="e-icon" />
              <span>LASIK &amp; PRK Center</span>
            </div>
            <div className="e-feature">
              <Eye size={24} className="e-icon" />
              <span>Diabetic Eye Care</span>
            </div>
            <div className="e-feature">
              <ShieldCheck size={24} className="e-icon" />
              <span>Emergency Eye Services</span>
            </div>
          </div>

          <div className="emergency-actions">
            <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="btn btn-red btn-large">
              <Phone size={20} className="btn-icon" /> Call {hospitalInfo.phonePrimaryDisplay}
            </a>
          </div>
        </div>

        <div className="emergency-visual">
          <div className="emergency-img-wrapper">
            <img
              src={bannerImg}
              alt="Sushrutha Eye Hospital Modern Operating Suite"
              className="emergency-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.background = 'linear-gradient(135deg, #1D2A5C, #333292)';
              }}
            />
            <div className="red-accent-border"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default EmergencySection;
