import React from 'react';
import { Link } from 'react-router-dom';
import { hospitalInfo } from '../../data/hospitalInfo';
import './AboutPhilosophy.css';

const AboutPhilosophy = () => {
  return (
    <section className="about-philosophy section-padding">
      <div className="container">
        <div className="philosophy-layout">
          <div className="philosophy-visual" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #1D2A5C, #333292)', borderRadius: '20px', color: '#fff', padding: '48px 36px', minHeight: '280px', textAlign: 'center' }}>
            <div>
              <p style={{ textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.8rem', opacity: 0.85, marginBottom: '12px' }}>Founded {hospitalInfo.established}</p>
              <h3 style={{ color: '#fff', fontSize: '1.8rem', marginBottom: '10px' }}>{hospitalInfo.founder}</h3>
              <p style={{ opacity: 0.9, margin: 0 }}>Founder, {hospitalInfo.name}</p>
              <div style={{ width: '60px', height: '3px', background: '#169DD8', margin: '20px auto' }}></div>
              <p style={{ fontSize: '0.95rem', opacity: 0.9, margin: 0 }}>Assistant Medical Director: Dr. Pallavi Prabhu</p>
            </div>
          </div>
          <div className="philosophy-content">
            <h4 className="section-subtitle">Medical Director Message</h4>
            <h2 className="philosophy-quote">"Good vision is not just about seeing better – it is about living better."</h2>
            <p className="philosophy-desc">
              For over 30 years, {hospitalInfo.name} has remained committed to ethical, compassionate, high-quality, and affordable eye care for patients across Mysuru and Karnataka. From your first consultation to your recovery, your vision remains our priority.
            </p>
            <div className="philosophy-signature mt-4">
              <span className="signature-text">{hospitalInfo.subTagline}</span>
              <div className="signature-line"></div>
            </div>
            <Link to="/doctors" className="btn btn-primary mt-4">Meet Our Doctors</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPhilosophy;
