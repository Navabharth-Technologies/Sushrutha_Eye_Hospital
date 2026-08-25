import React from 'react';
import { Phone, Calendar, MapPin } from 'lucide-react';
import './FinalCTA.css';

const FinalCTA = ({ onBookAppointment }) => {
  return (
    <section className="final-cta-section section-padding">
      <div className="container">
        <div className="cta-box">
          <div className="cta-content">
            <h2 className="cta-title">Emergency Care That Saves Lives</h2>
            <p className="cta-description">
              Our 24×7 trauma and emergency team is ready. Call now or book your appointment.
            </p>
          </div>
          
          <div className="cta-actions">
            <a href="tel:+919035515866" className="btn btn-red cta-btn">
              <Phone size={18} className="btn-icon" /> Call Emergency
            </a>
            <button onClick={onBookAppointment} className="btn btn-primary cta-btn" style={{ cursor: 'pointer', border: 'none', fontFamily: 'inherit' }}>
              <Calendar size={18} className="btn-icon" /> Book Appointment
            </button>
            <a href="https://maps.google.com/?q=Northwest+Hospital+Rajajinagar" target="_blank" rel="noreferrer" className="btn btn-outline-white cta-btn">
              <MapPin size={18} className="btn-icon" /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
