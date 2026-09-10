import React, { useEffect, useState } from 'react';
import AboutHero from '../components/about/AboutHero';
import AboutIntro from '../components/about/AboutIntro';
import AboutCapabilities from '../components/about/AboutCapabilities';
import AboutPhilosophy from '../components/about/AboutPhilosophy';
import AboutMissionVision from '../components/about/AboutMissionVision';
import FinalCTA from '../components/home/FinalCTA';
import AppointmentModal from '../components/AppointmentModal';

const About = () => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  // Ensure we start at the top of the page when navigating to About
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBookAppointment = () => {
    setIsAppointmentModalOpen(true);
  };

  return (
    <div className="about-page">
      <AboutHero />
      <AboutIntro />
      <AboutCapabilities />
      <AboutPhilosophy />
      <AboutMissionVision />
      <FinalCTA onBookAppointment={handleBookAppointment} />
      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </div>
  );
};

export default About;
