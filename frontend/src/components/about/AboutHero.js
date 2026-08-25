import React from 'react';
import './AboutHero.css';
import heroImage from '../../assets/images/about/hero.jpg';

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="about-hero-bg"></div>
      <div className="container about-hero-container">
        <div className="about-hero-content">
          <span className="about-hero-subtitle">Healing Hands. Caring Hearts.</span>
          <h1 className="about-hero-title">About Northwest Hospital</h1>
          <p className="about-hero-desc">
            Northwest Hospital is a modern multi-specialty hospital located in Rajajinagar, Bengaluru, created to provide quick and dependable healthcare when it matters most. We are specially focused on Trauma and Accidental Emergency care, along with advanced surgical services and critical care support.
          </p>
        </div>
        <div className="about-hero-visual">
          <div className="hero-img-wrapper">
            <img src={heroImage} alt="Northwest Hospital Care Team" className="about-hero-img" />
            <div className="hero-accent-shape hero-accent-navy"></div>
            <div className="hero-accent-shape hero-accent-teal"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
