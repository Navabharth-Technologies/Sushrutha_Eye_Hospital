import React from 'react';
import './AboutCapabilities.css';
import facilitiesImage from '../../assets/images/about/facilities.jpg';
import { Stethoscope, Activity, FileDigit, Scissors, Truck, FlaskConical, Pill, ShieldAlert } from 'lucide-react';

const AboutCapabilities = () => {
  return (
    <section className="about-capabilities section-padding">
      <div className="container">
        <div className="capabilities-header text-center mb-5">
          <h2 className="section-title">Advanced Trauma, Emergency & Critical Care</h2>
        </div>

        <div className="capabilities-layout">
          <div className="capabilities-visual">
            <div className="capabilities-img-wrapper">
              <img src={facilitiesImage} alt="Northwest Facilities" className="capabilities-img" />
              <div className="capabilities-floating-badge">
                <span className="badge-number">24×7</span>
                <span className="badge-text">Emergency<br/>Services</span>
              </div>
            </div>
          </div>
          
          <div className="capabilities-list-section">
            <p className="capabilities-intro-text" style={{ fontSize: '1rem', color: '#475569', lineHeight: '1.7', marginBottom: '24px' }}>
              Northwest Hospital is equipped with modern operation theatres, advanced ICU and NICU facilities, and a full range of diagnostic and imaging services. Our teams work round the clock to support patients who need emergency care, surgery, monitoring, or recovery support. With continuous services and experienced specialists available at all times, we continue to be a trusted hospital in Bangalore.
            </p>
            
            <div className="cap-grid">
              <div className="cap-item">
                <div className="cap-icon-box"><Scissors size={20} /></div>
                <span>Modern Operation Theatres</span>
              </div>
              <div className="cap-item">
                <div className="cap-icon-box"><Activity size={20} /></div>
                <span>Advanced ICU & NICU</span>
              </div>
              <div className="cap-item">
                <div className="cap-icon-box"><FileDigit size={20} /></div>
                <span>CT Scan, X-Ray & Ultrasound, Echo</span>
              </div>
              <div className="cap-item">
                <div className="cap-icon-box"><Truck size={20} /></div>
                <span>Ambulance Support</span>
              </div>
              <div className="cap-item">
                <div className="cap-icon-box"><FlaskConical size={20} /></div>
                <span>Laboratory Services</span>
              </div>
              <div className="cap-item">
                <div className="cap-icon-box"><Pill size={20} /></div>
                <span>Pharmacy Services</span>
              </div>
              <div className="cap-item">
                <div className="cap-icon-box"><Stethoscope size={20} /></div>
                <span>Experienced Specialists</span>
              </div>
              <div className="cap-item">
                <div className="cap-icon-box"><ShieldAlert size={20} /></div>
                <span>24×7 Emergency Care</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCapabilities;
