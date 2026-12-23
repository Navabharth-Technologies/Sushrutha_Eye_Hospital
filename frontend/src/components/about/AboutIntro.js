import React from 'react';
import { Clock, Eye, ShieldCheck, Users, HeartHandshake } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './AboutIntro.css';

const AboutIntro = () => {
  return (
    <section className="about-intro section-padding">
      <div className="container">
        <div className="about-intro-grid">
          <div className="about-intro-text">
            <h4 className="section-subtitle">Overview &amp; Objective</h4>
            <h2 className="section-title">Over Three Decades of Dedicated Eye Care in Mysuru</h2>
            <div className="intro-text-body">
              <p>{hospitalInfo.aboutParagraphs[1]}</p>
              <p className="mt-3">{hospitalInfo.aboutParagraphs[2]}</p>
            </div>
          </div>

          <div className="about-intro-highlights-grid">
            <div className="highlight-card">
              <Clock className="highlight-icon" />
              <h5>Serving Since {hospitalInfo.established}</h5>
            </div>
            <div className="highlight-card">
              <Eye className="highlight-icon" />
              <h5>LASIK &amp; PRK Center</h5>
            </div>
            <div className="highlight-card">
              <ShieldCheck className="highlight-icon" />
              <h5>Ethical &amp; Transparent Care</h5>
            </div>
            <div className="highlight-card">
              <Users className="highlight-icon" />
              <h5>Experienced Specialists</h5>
            </div>
            <div className="highlight-card highlight-card-wide">
              <HeartHandshake className="highlight-icon" />
              <h5>Affordable &amp; Personalised Treatment</h5>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
