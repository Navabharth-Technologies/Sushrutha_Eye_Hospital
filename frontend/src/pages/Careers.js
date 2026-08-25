import React, { useEffect } from 'react';
import { Mail, ArrowRight, Heart, Zap, Award, Users } from 'lucide-react';
import './Careers.css';

const Careers = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Career - Northwest Hospital";
  }, []);

  const values = [
    {
      icon: <Heart size={32} className="career-value-icon" />,
      title: "Compassion",
      desc: "We put our patients first, treating everyone with empathy, respect, and deep care."
    },
    {
      icon: <Zap size={32} className="career-value-icon" />,
      title: "Innovation",
      desc: "Embracing new technologies and modern practices to provide the best healthcare solutions."
    },
    {
      icon: <Award size={32} className="career-value-icon" />,
      title: "Excellence",
      desc: "Committed to maintaining the highest medical standards in every aspect of our work."
    },
    {
      icon: <Users size={32} className="career-value-icon" />,
      title: "Teamwork",
      desc: "A collaborative environment where every staff member's voice and expertise matter."
    }
  ];

  return (
    <div className="career-page">
      {/* Hero Section */}
      <section className="career-hero" style={{ background: "url('/images/career_hero.jpg') center/cover no-repeat" }}>
        <div className="career-hero-overlay"></div>
        <div className="career-hero-content container">
          <span className="career-badge">Join Our Team</span>
          <h1 className="career-title">Build Your Career With <span className="text-gradient">Northwest Hospitals</span></h1>
          <p className="career-subtitle">
            At Northwest Hospitals, we believe in creating a workplace where compassion, innovation, and excellence come together to deliver outstanding patient care.
          </p>
          <button className="career-cta-btn" onClick={() => document.getElementById('apply-section').scrollIntoView({ behavior: 'smooth' })}>
            View Opportunities <ArrowRight size={20} style={{ marginLeft: '8px' }} />
          </button>
        </div>
      </section>

      {/* Values Section */}
      <section className="career-values-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Why Work With Us?</h2>
            <p>We are always looking for dedicated healthcare professionals and support staff who are passionate about making a difference in people's lives.</p>
          </div>
          
          <div className="career-values-grid">
            {values.map((val, idx) => (
              <div className="career-value-card" key={idx}>
                <div className="career-icon-wrapper">
                  {val.icon}
                </div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Application Section */}
      <section id="apply-section" className="career-apply-section">
        <div className="container">
          <div className="career-apply-container">
            <div className="career-apply-content">
              <h2>Grow Your Career in Healthcare</h2>
              <p>
                Interested in joining our hospital team? We offer a collaborative environment that values learning, teamwork, and professional development.
              </p>
              <div className="career-contact-box">
                <div className="career-contact-icon">
                  <Mail size={24} />
                </div>
                <div className="career-contact-info">
                  <h4>Send us your resume</h4>
                  <p>Our team will review your details and get back to you soon.</p>
                  <a href="mailto:info@northwesthospitals.com" className="career-email-link">info@northwesthospitals.com</a>
                </div>
              </div>
            </div>
            <div className="career-apply-image">
              <img src={process.env.PUBLIC_URL + "/images/career_apply.jpg"} alt="Healthcare professionals" />
              <div className="career-image-overlay">
                <div className="career-stat">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Caring for the community</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
