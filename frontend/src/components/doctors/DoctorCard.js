import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, Stethoscope, GraduationCap, Clock } from 'lucide-react';
import './DoctorCard.css';

const DoctorCard = ({ doctor, onBookAppointment }) => {
  return (
    <div className="doctor-card">
      <div className="doctor-image-wrapper">
        <img 
          src={process.env.PUBLIC_URL + `/images/doctors/${doctor.imageName}`} 
          alt={doctor.name} 
          className="doctor-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = process.env.PUBLIC_URL + '/images/placeholder-doctor.jpg'; // Fallback
          }}
        />
        <div className="doctor-specialty-badge">
          {doctor.specialty}
        </div>
      </div>
      
      <div className="doctor-content">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-designation">
          <Stethoscope size={16} className="text-teal" />
          <span>{doctor.designation}</span>
        </p>
        
        <div className="doctor-meta">
          <div className="meta-item">
            <GraduationCap size={16} className="text-teal" />
            <span>{doctor.qualifications}</span>
          </div>
          {doctor.experience && (
            <div className="meta-item">
              <Clock size={16} className="text-teal" />
              <span>{doctor.experience}</span>
            </div>
          )}
        </div>
        
        {/* Expertise removed from directory card for cleaner layout */}
        
        <div className="doctor-actions">
          <Link to={`/doctors/${doctor.id}`} className="btn-view-profile">
            View Profile
          </Link>
          <button 
            onClick={(e) => {
              e.preventDefault();
              if (onBookAppointment) onBookAppointment(doctor);
            }} 
            className="btn btn-primary btn-book"
          >
            <Calendar size={18} /> Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
