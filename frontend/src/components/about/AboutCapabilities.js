import React from 'react';
import { CheckCircle } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './AboutCapabilities.css';
import facilitiesImage from '../../assets/images/seh_banner_2.png';

const AboutCapabilities = () => {
  return (
    <section className="about-capabilities section-padding">
      <div className="container">
        <div className="capabilities-header text-center">
          <h4 className="section-subtitle">Why Choose Us</h4>
          <h2 className="section-title">What Makes Us Stand Out</h2>
          <p className="capabilities-intro-text">
            {hospitalInfo.whyChooseSummary}
          </p>
        </div>

        <div className="capabilities-layout">
          <div className="capabilities-visual">
            <div className="capabilities-img-wrapper">
              <img src={facilitiesImage} alt="Sushrutha Eye Hospital Opticals & Facilities" className="capabilities-img" />
              <div className="capabilities-floating-badge">
                <span className="badge-number">30+</span>
                <span className="badge-text">Years of<br />Excellence</span>
              </div>
            </div>
          </div>

          <div className="cap-grid">
            {hospitalInfo.whyChooseUs.map((point, idx) => (
              <div className="cap-item" key={idx}>
                <div className="cap-icon-box"><CheckCircle size={18} /></div>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCapabilities;
