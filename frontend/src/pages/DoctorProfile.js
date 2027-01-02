import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Calendar, GraduationCap, Clock, Award, CheckCircle, User, Phone, Mail } from 'lucide-react';
import { doctorsData } from '../data/doctorsData';
import { hospitalInfo } from '../data/hospitalInfo';
import FinalCTA from '../components/home/FinalCTA';
import './DoctorProfile.css';

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctorsData.find((d) => d.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (doctor) {
      document.title = `${doctor.name} - ${hospitalInfo.name}`;
    }
  }, [doctor, id]);

  if (!doctor) {
    return (
      <div className="doctor-not-found container">
        <div className="not-found-content">
          <h1>Doctor Not Found</h1>
          <p>We couldn&apos;t find the profile you&apos;re looking for.</p>
          <Link to="/doctors" className="btn btn-primary">Back to Our Doctors</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-profile-page">
      <div className="profile-navigation">
        <div className="container">
          <Link to="/doctors" className="back-link">
            <ChevronLeft size={20} /> Back to Our Doctors
          </Link>
        </div>
      </div>

      <section className="profile-hero-premium">
        <div className="hero-abstract-bg"></div>
        <div className="container position-relative">
          <div className="hero-glass-container">
            <div
              className="glass-image-wrapper"
              style={{
                background: 'linear-gradient(135deg, #1D2A5C, #333292)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '280px',
                color: '#fff',
                overflow: 'hidden',
              }}
            >
              {doctor.image ? (
                <img
                  src={process.env.PUBLIC_URL + doctor.image}
                  alt={doctor.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: '300px',
                    maxHeight: '380px',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                    display: 'block',
                  }}
                />
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <User size={72} style={{ opacity: 0.9, marginBottom: '12px' }} />
                  <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.8 }}>Official photo to be updated</p>
                </div>
              )}
            </div>

            <div className="glass-content-wrapper">
              <div className="glass-badge">{doctor.specialty}</div>
              <h1 className="glass-name">{doctor.name}</h1>
              {doctor.designation && <h3 className="glass-designation">{doctor.designation}</h3>}

              <div className="glass-quick-stats">
                <div className="glass-stat">
                  <div className="glass-icon-wrap"><GraduationCap size={22} /></div>
                  <div className="glass-text-wrap">
                    <strong>Qualifications</strong>
                    <span>{doctor.qualifications}</span>
                  </div>
                </div>
                <div className="glass-stat">
                  <div className="glass-icon-wrap"><Clock size={22} /></div>
                  <div className="glass-text-wrap">
                    <strong>Experience</strong>
                    <span>{doctor.experience}</span>
                  </div>
                </div>
              </div>

              <div className="glass-actions">
                <Link to="/contact" className="btn-glass-book" style={{ textDecoration: 'none' }}>
                  <Calendar size={20} /> Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="profile-details">
        <div className="container">
          <div className="profile-details-layout">
            <div className="profile-main-content">
              {doctor.experienceTimeline && doctor.experienceTimeline.length > 0 && (
                <div className="detail-card">
                  <h3 className="detail-card-title">
                    <Clock className="detail-icon" size={24} /> Education &amp; Experience
                  </h3>
                  <div className="detail-card-body">
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '10px', lineHeight: 1.6 }}>
                      {doctor.experienceTimeline.map((entry, idx) => (
                        <li key={idx}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {doctor.expertise && doctor.expertise.length > 0 && (
                <div className="detail-card">
                  <h3 className="detail-card-title">
                    <Award className="detail-icon" size={24} /> Field of Expertise
                  </h3>
                  <div className="detail-card-body">
                    <div className="expertise-grid">
                      {doctor.expertise.map((item, index) => (
                        <div key={index} className="expertise-item">
                          <CheckCircle className="check-icon" size={18} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {doctor.memberships && doctor.memberships.length > 0 && (
                <div className="detail-card">
                  <h3 className="detail-card-title">
                    <GraduationCap className="detail-icon" size={24} /> Memberships &amp; Fellowships
                  </h3>
                  <div className="detail-card-body">
                    <div className="expertise-grid">
                      {doctor.memberships.map((item, index) => (
                        <div key={index} className="expertise-item">
                          <CheckCircle className="check-icon" size={18} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="profile-sidebar">
              <div className="info-sidebar-card">
                <h4 className="sidebar-title">At a Glance</h4>
                <div className="sidebar-item">
                  <strong>Hospital</strong>
                  <span>{hospitalInfo.name}</span>
                </div>
                {doctor.designation && (
                  <div className="sidebar-item">
                    <strong>Designation</strong>
                    <span>{doctor.designation}</span>
                  </div>
                )}
                <div className="sidebar-item">
                  <strong>Qualifications</strong>
                  <span>{doctor.qualifications}</span>
                </div>
                {doctor.phone && (
                  <div className="sidebar-item">
                    <strong>Phone</strong>
                    <a href={`tel:${doctor.phone.replace(/\s+/g, '')}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Phone size={14} /> {doctor.phone}
                    </a>
                  </div>
                )}
                {doctor.email && (
                  <div className="sidebar-item">
                    <strong>Email</strong>
                    <a href={`mailto:${doctor.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', wordBreak: 'break-word' }}>
                      <Mail size={14} /> {doctor.email}
                    </a>
                  </div>
                )}
                <div className="sidebar-divider"></div>
                <Link to="/contact" className="btn btn-primary btn-book-sidebar" style={{ textDecoration: 'none' }}>
                  <Calendar size={18} /> Request Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
};

export default DoctorProfile;
