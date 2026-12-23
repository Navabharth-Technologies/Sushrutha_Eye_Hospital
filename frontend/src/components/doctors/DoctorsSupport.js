import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Phone } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './DoctorsSupport.css';
import supportImg from '../../assets/images/seh_banner_1.png';

const DoctorsSupport = () => {
  return (
    <section className="doctors-support section-padding">
      <div className="container">
        <div className="support-wrapper">
          <div className="support-image-wrapper">
            <div className="support-image-container">
              <img
                src={supportImg}
                alt="Sushrutha Eye Hospital, Mysuru"
                className="support-image"
              />
              <div className="support-experience-badge">
                <span className="badge-number">30+</span>
                <span className="badge-text">Years of Care</span>
              </div>
            </div>
          </div>
          <div className="support-content">
            <h4 className="section-subtitle">{hospitalInfo.tagline}</h4>
            <h2 className="section-title">Experienced Specialists. One Trusted Eye Hospital.</h2>
            <p className="support-description">
              At {hospitalInfo.name}, our team works together across multiple clinical specialties, supported by {hospitalInfo.name} Pharma, Opticals, and Laboratory under one roof in Mysuru.
            </p>
            <div className="support-actions mt-4">
              <Link to="/contact" className="btn btn-primary support-btn" style={{ textDecoration: 'none' }}>
                <Calendar size={18} /> Book Appointment
              </Link>
              <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="btn btn-outline-navy support-btn">
                <Phone size={18} /> Call {hospitalInfo.phonePrimaryDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorsSupport;
