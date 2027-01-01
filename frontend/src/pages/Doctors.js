import React, { useEffect } from 'react';
import { doctorsData } from '../data/doctorsData';
import DoctorCard from '../components/doctors/DoctorCard';
import DoctorsSupport from '../components/doctors/DoctorsSupport';
import FinalCTA from '../components/home/FinalCTA';
import { hospitalInfo } from '../data/hospitalInfo';
import './Doctors.css';

const Doctors = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Our Doctors - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="doctors-page">
      <section className="doctors-directory section-padding" style={{ paddingTop: '130px' }}>
        <div className="container">
          <div className="directory-header" style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '10px' }}>
            <h4 className="section-subtitle">Meet Your Doctors</h4>
            <h1 className="section-title">Doctors at {hospitalInfo.name}</h1>
            <p className="results-count" style={{ maxWidth: '680px' }}>
              Experienced ophthalmologists, surgeons, and subspecialty consultants dedicated to ethical and compassionate eye care.
            </p>
          </div>

          <div style={{ marginTop: '44px' }}>
            <div className="text-center mb-4">
              <h2 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.3vw, 1.9rem)' }}>
                Executive Leadership
              </h2>
            </div>
            <div className="doctors-grid">
              {doctorsData
                .filter((doctor) => doctor.isExecutiveLeadership)
                .map((doctor) => (
                  <div key={`exec-${doctor.id}`} className="doctor-grid-item" style={{ animation: 'fadeInUp 0.5s ease forwards' }}>
                    <DoctorCard doctor={doctor} />
                  </div>
                ))}
            </div>
          </div>

          <div style={{ marginTop: '64px' }}>
            <div className="text-center mb-4">
              <h2 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.3vw, 1.9rem)' }}>
                Our Team
              </h2>
            </div>
            <div className="doctors-grid">
              {doctorsData.map((doctor) => (
                <div key={doctor.id} className="doctor-grid-item" style={{ animation: 'fadeInUp 0.5s ease forwards' }}>
                  <DoctorCard doctor={doctor} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DoctorsSupport />
      <FinalCTA />
    </div>
  );
};

export default Doctors;
