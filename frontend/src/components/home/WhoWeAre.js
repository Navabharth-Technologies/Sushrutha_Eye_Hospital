import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './WhoWeAre.css';
import whoWeAreImg from '../../assets/images/who_we_are.png';

const capabilities = [
  "Advanced Emergency Care",
  "ICU & NICU Support",
  "Advanced Diagnostics",
  "Medical & Surgical Care",
  "Experienced Specialists",
  "Round-the-clock Support"
];

const WhoWeAre = () => {
  return (
    <section className="who-we-are-section section-padding">
      <div className="container who-we-are-container">
        
        <div className="who-we-are-visual">
          <div className="image-decoration-box"></div>
          <img src={whoWeAreImg} alt="Northwest Hospital Care" className="who-we-are-img" />
          <div className="experience-badge">
            <h3>24x7</h3>
            <span>Care Available</span>
          </div>
        </div>

        <div className="who-we-are-content">
          <h4 className="section-subtitle">Who We Are</h4>
          <h2 className="section-title">
            Advanced Emergency Care, ICU, NICU, and Experienced Specialists Round the Clock
          </h2>
          
          <p className="section-description">
            Northwest Hospital is a Trauma & Accident Emergency Hospital in Bangalore, located in Rajajinagar, delivering advanced medical, surgical, and critical care services. Built on compassion, technology, and trust, we provide rapid emergency response, modern infrastructure, and expert-led treatment. 
          </p>
          <p className="section-description">
            Our patient-first approach ensures timely, affordable, and safe healthcare under one roof, supported by advanced diagnostics, ICUs, NICUs, and experienced specialists available round the clock.
          </p>

          <ul className="capabilities-list">
            {capabilities.map((cap, idx) => (
              <li key={idx}><CheckCircle className="check-icon" size={20} /> {cap}</li>
            ))}
          </ul>

          <Link to="/about" className="btn btn-primary mt-4">Know More</Link>
        </div>

      </div>
    </section>
  );
};

export default WhoWeAre;
