import React, { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero';
import AboutIntro from '../components/about/AboutIntro';
import AboutLeadership from '../components/about/AboutLeadership';
import AboutGallery from '../components/about/AboutGallery';
import AboutCapabilities from '../components/about/AboutCapabilities';
import AboutPhilosophy from '../components/about/AboutPhilosophy';
import AboutMissionVision from '../components/about/AboutMissionVision';
import FinalCTA from '../components/home/FinalCTA';
import { hospitalInfo } from '../data/hospitalInfo';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `About Us - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="about-page">
      <AboutHero />
      <AboutIntro />
      <AboutLeadership />
      <AboutGallery />
      <AboutCapabilities />
      <AboutPhilosophy />
      <AboutMissionVision />
      <FinalCTA />
    </div>
  );
};

export default About;
