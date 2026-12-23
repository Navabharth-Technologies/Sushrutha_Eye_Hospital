import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Stethoscope, GraduationCap, Clock, User } from 'lucide-react';
import './DoctorCard.css';

const DoctorCard = ({ doctor }) => {
  return (
    <div className="doctor-card">
      <div
        className="doctor-image-wrapper"
        style={{
          background: 'linear-gradient(135deg, #1D2A5C 0%, #333292 60%, #169DD8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '220px',
          color: '#fff',
          position: 'relative',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: '86px',
              height: '86px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px',
            }}
          >
            <User size={40} />
          </div>
          <span style={{ fontSize: '0.78rem', opacity: 0.85 }}>Photo to be updated</span>
        </div>
        <div className="doctor-specialty-badge">{doctor.specialty}</div>
      </div>

      <div className="doctor-content">
        <h3 className="doctor-name">{doctor.name}</h3>
        {doctor.designation && (
          <p className="doctor-designation">
            <Stethoscope size={16} className="text-teal" />
            <span>{doctor.designation}</span>
          </p>
        )}

        <div className="doctor-meta">
          <div className="meta-item">
            <GraduationCap size={16} className="text-teal" />
            <span>{doctor.qualifications}</span>
          </div>
          <div className="meta-item">
            <Clock size={16} className="text-teal" />
            <span>{doctor.experience}</span>
          </div>
        </div>

        <div className="doctor-actions">
          <Link to={`/doctors/${doctor.id}`} className="btn-view-profile">
            View Profile
          </Link>
          <Link to="/contact" className="btn btn-primary btn-book" style={{ textDecoration: 'none' }}>
            <Calendar size={18} /> Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
