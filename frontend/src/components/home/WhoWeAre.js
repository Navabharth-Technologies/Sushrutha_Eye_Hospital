import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Award, MapPin, Eye } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './WhoWeAre.css';
import whoWeAreImg from '../../assets/images/who_we_are.png';

const WhoWeAre = () => {
  return (
    <section className="who-we-are-section section-padding">
      <div className="container who-we-are-container">

        {/* Left Column: Framed Image + Compact Stat Strip */}
        <div className="who-we-are-visual">
          <div className="who-we-are-frame">
            <div className="image-decoration-box"></div>
            <img
              src={whoWeAreImg}
              alt="Sushrutha Eye Hospital Eye Care"
              className="who-we-are-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.background = 'linear-gradient(135deg, #1D2A5C, #169DD8)';
              }}
            />
            <div className="experience-badge">
              <h3>30+</h3>
              <span>Years Since 1993</span>
            </div>
          </div>

          <div className="who-we-are-mini-stats">
            <div className="mini-stat-card">
              <Award size={20} className="mini-stat-icon" />
              <div>
                <strong>Est. {hospitalInfo.established}</strong>
                <span>Founded by Dr. C. A. Padma Prabhu</span>
              </div>
            </div>
            <div className="mini-stat-card">
              <Eye size={20} className="mini-stat-icon" />
              <div>
                <strong>Multiple Subspecialties</strong>
                <span>LASIK, PRK, Cataract &amp; More</span>
              </div>
            </div>
            <div className="mini-stat-card">
              <MapPin size={20} className="mini-stat-icon" />
              <div>
                <strong>Mysuru</strong>
                <span>Dewans Road, Chamrajpura</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Content + Structured 2x3 Cards */}
        <div className="who-we-are-content">
          <h4 className="section-subtitle">Who We Are</h4>
          <h2 className="section-title">
            Trusted, Comprehensive &amp; Affordable Eye Care in Mysuru Since {hospitalInfo.established}
          </h2>

          <p className="section-description">
            {hospitalInfo.aboutParagraphs[0]}
          </p>
          <p className="section-description">
            {hospitalInfo.aboutParagraphs[2]}
          </p>

          <ul className="capabilities-list">
            {hospitalInfo.whyChooseUs.map((cap, idx) => (
              <li key={idx}>
                <CheckCircle className="check-icon" size={18} />
                <span>{cap}</span>
              </li>
            ))}
          </ul>

          <div className="who-we-are-actions">
            <Link to="/about" className="btn btn-primary">Know More</Link>
            <Link to="/contact" className="btn btn-outline-navy">Book Appointment</Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhoWeAre;
