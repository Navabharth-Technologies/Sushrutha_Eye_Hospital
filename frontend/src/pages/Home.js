import React, { useState } from 'react';
import Hero from '../components/home/Hero';
import WhoWeAre from '../components/home/WhoWeAre';
import SpecialitiesPreview from '../components/home/SpecialitiesPreview';
import HospitalVideo from '../components/home/HospitalVideo';
import SurgicalSpecialities from '../components/home/SurgicalSpecialities';
import EmergencySection from '../components/home/EmergencySection';
import WhyChoose from '../components/home/WhyChoose';
import PatientJourney from '../components/home/PatientJourney';
import Testimonials from '../components/home/Testimonials';
import FAQ from '../components/home/FAQ';
import FinalCTA from '../components/home/FinalCTA';
import AppointmentModal from '../components/AppointmentModal';

const Home = () => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  const openModal = () => setIsAppointmentModalOpen(true);
  const closeModal = () => setIsAppointmentModalOpen(false);

  return (
    <div className="home-page">
      <Hero onBookAppointment={openModal} />
      <WhoWeAre />
      <SpecialitiesPreview onBookAppointment={openModal} />
      <HospitalVideo />
      <SurgicalSpecialities />
      <EmergencySection />
      <WhyChoose />
      <PatientJourney />
      <Testimonials />
      <FAQ />
      <FinalCTA onBookAppointment={openModal} />
      
      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={closeModal} 
      />
    </div>
  );
};

export default Home;
