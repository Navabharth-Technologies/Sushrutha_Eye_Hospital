import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MagneticButton from '../MagneticButton';
import { hospitalInfo } from '../../data/hospitalInfo';
import './Hero.css';
import heroImg1 from '../../assets/images/seh_banner_1.png';
import heroImg2 from '../../assets/images/seh_banner_2.png';

const images = [heroImg1, heroImg2];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-bg-accent">
        {images.map((img, index) => (
          <div
            key={index}
            className={`hero-bg-slide ${index === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}
        <div className="hero-overlay"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content text-left">
          <h1 className="hero-title">
            {hospitalInfo.tagline}<br />
            {hospitalInfo.subTagline}
          </h1>

          <h3 className="hero-subtitle">
            {hospitalInfo.name}, Mysuru — Dedicated Eye Care Since {hospitalInfo.established}
          </h3>

          <p className="hero-description">
            Founded by {hospitalInfo.founder}, we offer comprehensive, ethical, and affordable eye care—including cataract surgery, LASIK &amp; PRK refractive surgery, glaucoma, retina, cornea, pediatric &amp; squint, uvea, oculoplasty, diabetic eye care, and emergency services.
          </p>

          <div className="hero-actions">
            <MagneticButton
              className="btn btn-teal btn-large"
              onClick={() => navigate('/contact')}
            >
              Book Appointment
            </MagneticButton>
            <MagneticButton
              onClick={() => {
                window.location.href = `tel:+91${hospitalInfo.phonePrimary}`;
              }}
              className="btn btn-white btn-large"
              style={{ cursor: 'pointer', border: 'none' }}
            >
              Call {hospitalInfo.phonePrimaryDisplay}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* 4 Info Cards matching template */}
      <div className="container hero-stats-container">
        <div className="hero-stats-wrapper">
          <div className="hero-stat-item">
            <h3 className="stat-value">1993</h3>
            <p className="stat-label">ESTABLISHED IN MYSURU</p>
          </div>
          <div className="hero-stat-item">
            <h3 className="stat-value">30+</h3>
            <p className="stat-label">YEARS OF EYE CARE</p>
          </div>
          <div className="hero-stat-item">
            <h3 className="stat-value">LASIK</h3>
            <p className="stat-label">PRK &amp; LASER EYE CARE</p>
          </div>
          <div className="hero-stat-item">
            <h3 className="stat-value">1 Roof</h3>
            <p className="stat-label">PHARMA, OPTICALS &amp; LAB</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
