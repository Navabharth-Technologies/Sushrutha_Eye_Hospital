import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import AppointmentModal from '../AppointmentModal';
import './SpecialtyHero.css';

const SpecialtyHero = ({ data, imageMap }) => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  return (
    <div className="specialty-hero">
      <div className="specialty-hero-container">
        <div className="specialty-breadcrumb">
          <Link to="/">Home</Link> <ChevronRight size={14} /> 
          <Link to="/specialities">Specialities</Link> <ChevronRight size={14} /> 
          <span>{data.title}</span>
        </div>
        <div className="specialty-hero-content">
          <div className="specialty-hero-text">
            <span className="specialty-label">Medical Speciality</span>
            <h1>{data.heroTitle || data.title}</h1>
            <p>{data.introduction}</p>
            <div className="specialty-hero-ctas">
              <button onClick={() => setIsAppointmentModalOpen(true)} className="btn-primary" style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }}>Book Appointment</button>
              <Link to="/contact" className="btn-secondary">Contact Us</Link>
            </div>
          </div>
          <div className="specialty-hero-image">
             <img src={imageMap[data.slug]} alt={data.title} />
          </div>
        </div>
      </div>
      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </div>
  );
};
export default SpecialtyHero;
