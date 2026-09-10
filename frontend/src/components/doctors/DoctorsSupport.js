import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Phone } from 'lucide-react';
import AppointmentModal from '../AppointmentModal';
import './DoctorsSupport.css';

const DoctorsSupport = () => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  return (
    <section className="doctors-support section-padding">
      <div className="container">
        <div className="support-wrapper">
          <div className="support-image-wrapper">
            <div className="support-image-container">
              <img 
                src={process.env.PUBLIC_URL + "/images/expert_care.jpg"} 
                alt="Expert Care Consultation" 
                className="support-image"
              />
              <div className="support-experience-badge">
                <span className="badge-number">24/7</span>
                <span className="badge-text">Emergency Care</span>
              </div>
            </div>
          </div>
          <div className="support-content">
            <h4 className="section-subtitle">Compassionate Healing</h4>
            <h2 className="section-title">Expert Care. One Trusted Hospital.</h2>
            <p className="support-description">
              At Northwest Hospital, our dedicated team of specialists works collaboratively to provide you with the highest standard of medical care. Whether you need a routine consultation, advanced surgical intervention, or emergency care, we are here for you.
            </p>
            <div className="support-actions mt-4">
              <button onClick={() => setIsAppointmentModalOpen(true)} className="btn btn-primary support-btn" style={{ border: 'none', cursor: 'pointer' }}>
                <Calendar size={18} /> Book Appointment
              </button>
              <a href="tel:+919035515866" className="btn btn-outline-navy support-btn">
                <Phone size={18} /> Call for Emergency
              </a>
            </div>
          </div>
        </div>
      </div>
      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </section>
  );
};

export default DoctorsSupport;
