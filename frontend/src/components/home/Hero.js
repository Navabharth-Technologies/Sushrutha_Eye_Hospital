import React, { useState, useEffect } from 'react';
import { Phone, Calendar, HeartPulse, Building, Users, Ambulance } from 'lucide-react';
import MagneticButton from '../MagneticButton';
import './Hero.css';
import heroImg1 from '../../assets/images/hero_1.png';
import heroImg2 from '../../assets/images/hero_2.png';

const images = [heroImg1, heroImg2];

const Hero = ({ onBookAppointment }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds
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
            24×7 Trusted Trauma &<br/>Accident Emergency<br/>Hospital in Bangalore
          </h1>

          <h3 className="hero-subtitle">
            Advanced emergency care when every second matters
          </h3>
          
          <p className="hero-description">
            Northwest Hospital delivers rapid-response trauma and accident emergency care in Bangalore with advanced ICUs, modern operating theatres, and expert doctors available round the clock.
          </p>
          
          <div className="hero-actions">
            <MagneticButton 
              className="btn btn-teal btn-large"
              onClick={() => window.location.href = "tel:+919035515866"}
            >
              Call Emergency
            </MagneticButton>
            <MagneticButton 
              onClick={onBookAppointment} 
              className="btn btn-white btn-large" 
              style={{ cursor: 'pointer', border: 'none' }}
            >
              Book Appointment
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* 4 Info Cards at the bottom matching reference */}
      <div className="container hero-stats-container">
        <div className="hero-stats-wrapper">
          <div className="hero-stat-item">
            <h3 className="stat-value">10+</h3>
            <p className="stat-label">EXPERT DOCTORS</p>
          </div>
          <div className="hero-stat-item">
            <h3 className="stat-value">28+</h3>
            <p className="stat-label">MEDICAL & SURGICAL SPECIALITIES</p>
          </div>
          <div className="hero-stat-item">
            <h3 className="stat-value">5 +</h3>
            <p className="stat-label">EMERGENCY SERVICES</p>
          </div>
          <div className="hero-stat-item">
            <h3 className="stat-value">3L+</h3>
            <p className="stat-label">PATIENTS TREATED</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
