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
            <h1 className="section-title">Leadership &amp; Doctors at {hospitalInfo.name}</h1>
            <p className="results-count" style={{ maxWidth: '680px' }}>
              Full ophthalmologist profiles including official photographs, designations, experience, qualifications, and biodata are being updated by the hospital team.
            </p>
          </div>

          <div className="doctors-grid mt-5">
            {doctorsData.map((doctor) => (
              <div key={doctor.id} className="doctor-grid-item" style={{ animation: 'fadeInUp 0.5s ease forwards' }}>
                <DoctorCard doctor={doctor} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <DoctorsSupport />
      <FinalCTA />
    </div>
  );
};

export default Doctors;
