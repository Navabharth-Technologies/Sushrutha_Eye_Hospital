import React from 'react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './AboutHero.css';
import heroImage from '../../assets/images/seh_banner_1.png';

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="about-hero-bg"></div>
      <div className="container about-hero-container">
        <div className="about-hero-content">
          <span className="about-hero-subtitle">{hospitalInfo.tagline}</span>
          <h1 className="about-hero-title">About {hospitalInfo.name}</h1>
          <p className="about-hero-desc">
            {hospitalInfo.aboutParagraphs[0]}
          </p>
        </div>
        <div className="about-hero-visual">
          <div className="hero-img-wrapper">
            <img src={heroImage} alt={hospitalInfo.name} className="about-hero-img" />
            <div className="hero-accent-shape hero-accent-navy"></div>
            <div className="hero-accent-shape hero-accent-teal"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
