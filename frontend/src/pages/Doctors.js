import React, { useState, useEffect } from 'react';
import { doctorsData } from '../data/doctorsData';
import DoctorSearch from '../components/doctors/DoctorSearch';
import DoctorCard from '../components/doctors/DoctorCard';
import DoctorsSupport from '../components/doctors/DoctorsSupport';
import FinalCTA from '../components/home/FinalCTA';
import AppointmentModal from '../components/AppointmentModal';
import './Doctors.css';

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [filteredDoctors, setFilteredDoctors] = useState(doctorsData);
  const [specialtiesList, setSpecialtiesList] = useState([]);
  
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  // Extract unique specialties on mount
  useEffect(() => {
    const specialties = [...new Set(doctorsData.map(doc => doc.specialty).filter(Boolean))];
    setSpecialtiesList(specialties.sort());
  }, []);

  // Handle filtering
  useEffect(() => {
    let result = doctorsData;
    
    if (selectedSpecialty !== 'All') {
      result = result.filter(doc => doc.specialty === selectedSpecialty);
    }
    
    if (searchTerm) {
      const lowercasedTerm = searchTerm.toLowerCase();
      result = result.filter(doc => 
        doc.name.toLowerCase().includes(lowercasedTerm) ||
        (doc.specialty && doc.specialty.toLowerCase().includes(lowercasedTerm)) ||
        (doc.expertise && doc.expertise.some(exp => exp.toLowerCase().includes(lowercasedTerm))) ||
        (doc.designation && doc.designation.toLowerCase().includes(lowercasedTerm))
      );
    }
    
    setFilteredDoctors(result);
  }, [searchTerm, selectedSpecialty]);

  return (
    <div className="doctors-page">
      <DoctorSearch 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        selectedSpecialty={selectedSpecialty}
        setSelectedSpecialty={setSelectedSpecialty}
        specialtiesList={specialtiesList}
      />
      
      <section className="doctors-directory section-padding">
        <div className="container">
          
          <div className="directory-header">
            <h2 className="section-title">Northwest Specialists</h2>
            <p className="results-count">
              Showing {filteredDoctors.length} {filteredDoctors.length === 1 ? 'Doctor' : 'Doctors'}
            </p>
          </div>
          
          {filteredDoctors.length > 0 ? (
            <div className="doctors-grid">
              {filteredDoctors.map((doctor) => (
                <div key={doctor.id} className="doctor-grid-item" style={{ animation: 'fadeInUp 0.5s ease forwards' }}>
                  <DoctorCard 
                    doctor={doctor} 
                    onBookAppointment={() => setIsAppointmentModalOpen(true)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results-container text-center py-5">
              <div className="no-results-icon mb-4">🔍</div>
              <h3 className="mb-3">No doctors found</h3>
              <p className="text-muted mb-4">We couldn't find any doctors matching your search criteria.</p>
              <button 
                className="btn btn-outline-navy"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSpecialty('All');
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
          
        </div>
      </section>
      
      <DoctorsSupport />
      <FinalCTA onBookAppointment={() => setIsAppointmentModalOpen(true)} />
      
      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </div>
  );
};

export default Doctors;
