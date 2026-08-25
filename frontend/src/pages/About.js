import React, { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero';
import AboutIntro from '../components/about/AboutIntro';
import AboutCapabilities from '../components/about/AboutCapabilities';
import AboutPhilosophy from '../components/about/AboutPhilosophy';
import AboutMissionVision from '../components/about/AboutMissionVision';
import FinalCTA from '../components/home/FinalCTA';

const About = () => {
  // Ensure we start at the top of the page when navigating to About
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBookAppointment = () => {
    window.location.href = "https://wa.me/919035515866";
  };

  return (
    <div className="about-page">
      <AboutHero />
      <AboutIntro />
      <AboutCapabilities />
      <AboutPhilosophy />
      <AboutMissionVision />
      <FinalCTA onBookAppointment={handleBookAppointment} />
    </div>
  );
};

export default About;
