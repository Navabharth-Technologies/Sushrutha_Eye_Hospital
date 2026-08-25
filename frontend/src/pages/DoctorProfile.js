import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Calendar, GraduationCap, Clock, Award, CheckCircle, User } from 'lucide-react';
import { doctorsData } from '../data/doctorsData';
import FinalCTA from '../components/home/FinalCTA';
import AppointmentModal from '../components/AppointmentModal';
import './DoctorProfile.css';

const DoctorProfile = () => {
  const { id } = useParams();
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  
  const doctor = doctorsData.find(d => d.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!doctor) {
    return (
      <div className="doctor-not-found container">
        <div className="not-found-content">
          <h1>Doctor Not Found</h1>
          <p>We couldn't find the specialist you're looking for. They may have moved or the URL might be incorrect.</p>
          <Link to="/doctors" className="btn btn-primary">
            Back to Doctors Directory
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-profile-page">
      {/* Breadcrumb / Back Navigation */}
      <div className="profile-navigation">
        <div className="container">
          <Link to="/doctors" className="back-link">
            <ChevronLeft size={20} /> Back to Doctors
          </Link>
        </div>
      </div>

      {/* Hero Section - Premium Glassmorphism Layout */}
      <section className="profile-hero-premium">
        <div className="hero-abstract-bg"></div>
        <div className="container position-relative">
          <div className="hero-glass-container">
            <div className="glass-image-wrapper">
              <img 
                src={process.env.PUBLIC_URL + `/images/doctors/${doctor.imageName}`} 
                alt={doctor.name} 
                className="glass-main-image"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = process.env.PUBLIC_URL + '/images/placeholder-doctor.jpg';
                }}
              />
            </div>
            
            <div className="glass-content-wrapper">
              <div className="glass-badge">{doctor.specialty}</div>
              <h1 className="glass-name">{doctor.name}</h1>
              <h3 className="glass-designation">{doctor.designation}</h3>
              
              <div className="glass-quick-stats">
                <div className="glass-stat">
                  <div className="glass-icon-wrap">
                    <GraduationCap size={22} />
                  </div>
                  <div className="glass-text-wrap">
                    <strong>Qualifications</strong>
                    <span>{doctor.qualifications}</span>
                  </div>
                </div>
                {doctor.experience && (
                  <div className="glass-stat">
                    <div className="glass-icon-wrap">
                      <Clock size={22} />
                    </div>
                    <div className="glass-text-wrap">
                      <strong>Experience</strong>
                      <span>{doctor.experience}</span>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="glass-actions">
                <button onClick={() => setIsAppointmentModalOpen(true)} className="btn-glass-book">
                  <Calendar size={20} /> Book an Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Information Section */}
      <section className="profile-details">
        <div className="container">
          <div className="profile-details-layout">
            <div className="profile-main-content">
              {/* About Section */}
              <div className="detail-card">
                <h3 className="detail-card-title">
                  <User className="detail-icon" size={24} /> About {doctor.name}
                </h3>
                <div className="detail-card-body">
                  <p>{doctor.bio}</p>
                </div>
              </div>

              {/* Expertise Section */}
              {doctor.expertise && doctor.expertise.length > 0 && (
                <div className="detail-card">
                  <h3 className="detail-card-title">
                    <Award className="detail-icon" size={24} /> Areas of Expertise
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
            </div>
            
            <div className="profile-sidebar">
               <div className="info-sidebar-card">
                 <h4 className="sidebar-title">At a Glance</h4>
                 
                 <div className="sidebar-item">
                   <strong>Specialty</strong>
                   <span>{doctor.specialty}</span>
                 </div>
                 
                 <div className="sidebar-item">
                   <strong>Experience</strong>
                   <span>{doctor.experience || 'Not specified'}</span>
                 </div>
                 
                 <div className="sidebar-item">
                   <strong>Consultation</strong>
                   <span>Available by Appointment</span>
                 </div>
                 
                 <div className="sidebar-divider"></div>
                 
                 <button onClick={() => setIsAppointmentModalOpen(true)} className="btn btn-primary btn-book-sidebar">
                    <Calendar size={18} /> Schedule Visit
                 </button>
               </div>
            </div>
          </div>
        </div>
      </section>
      
      <FinalCTA />
      
      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </div>
  );
};

export default DoctorProfile;
