import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calendar, MapPin } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './FinalCTA.css';

const FinalCTA = () => {
  return (
    <section className="final-cta-section section-padding">
      <div className="container">
        <div className="cta-box">
          <div className="cta-content">
            <span className="cta-eyebrow">{hospitalInfo.subTagline}</span>
            <h2 className="cta-title">{hospitalInfo.tagline}</h2>
            <p className="cta-description">
              {hospitalInfo.address}
              <br />
              <strong>Timings:</strong> Mon–Sat: 9:30 AM – 6:30 PM &nbsp;|&nbsp; Sun: 9:30 AM – 2:00 PM
              <br />
              <strong>Email:</strong>{' '}
              <a href={`mailto:${hospitalInfo.email}`} style={{ color: '#fff', textDecoration: 'underline' }}>
                {hospitalInfo.email}
              </a>
            </p>
          </div>

          <div className="cta-actions">
            <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="cta-btn cta-btn-call">
              <Phone size={18} className="btn-icon" /> Call {hospitalInfo.phonePrimaryDisplay}
            </a>
            <Link to="/contact" className="cta-btn cta-btn-white">
              <Calendar size={18} className="btn-icon" /> Book Appointment
            </Link>
            <a href={hospitalInfo.mapsUrl} target="_blank" rel="noreferrer" className="cta-btn btn-outline-white">
              <MapPin size={18} className="btn-icon" /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
