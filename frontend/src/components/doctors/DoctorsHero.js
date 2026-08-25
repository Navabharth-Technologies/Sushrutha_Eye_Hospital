import React from 'react';
import { Users, Award, Clock } from 'lucide-react';
import './DoctorsHero.css';

const DoctorsHero = () => {
  return (
    <section className="doctors-hero-clean">
      <div className="container">
        <div className="hero-content-center">
          <div className="premium-badge">Northwest Specialists</div>
          
          <h1 className="hero-title-clean">
            Meet Our Doctors
          </h1>
          
          <p className="hero-description-clean">
            Experience healthcare excellence. Our elite team of medical professionals combines decades of expertise with compassionate care to bring you the best possible outcomes.
          </p>
          
          <div className="hero-stats-clean">
            <div className="stat-box">
              <Users size={28} className="stat-icon" />
              <div className="stat-text">
                <span className="stat-num">10+</span>
                <span className="stat-desc">Specialists</span>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <Award size={28} className="stat-icon" />
              <div className="stat-text">
                <span className="stat-num">15+</span>
                <span className="stat-desc">Years Avg. Exp</span>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <Clock size={28} className="stat-icon" />
              <div className="stat-text">
                <span className="stat-num">24/7</span>
                <span className="stat-desc">Emergency Care</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorsHero;
