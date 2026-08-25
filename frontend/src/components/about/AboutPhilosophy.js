import React from 'react';
import './AboutPhilosophy.css';
import philosophyImage from '../../assets/images/about/philosophy.jpg';

const AboutPhilosophy = () => {
  return (
    <section className="about-philosophy section-padding">
      <div className="container">
        <div className="philosophy-layout">
          <div className="philosophy-visual">
            <img src={philosophyImage} alt="Compassionate Care" className="philosophy-img" />
            <div className="philosophy-accent-box"></div>
          </div>
          <div className="philosophy-content">
            <h4 className="section-subtitle">Our Philosophy</h4>
            <h2 className="philosophy-quote">"Healing begins with compassion and timely care."</h2>
            <p className="philosophy-desc">
              At Northwest Hospital, we believe healing begins with compassion and timely care, supported by technology, skilled specialists, and a strong commitment to patient safety.
            </p>
            <div className="philosophy-signature mt-5">
              <span className="signature-text">Healing Hands. Caring Hearts.</span>
              <div className="signature-line"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPhilosophy;
