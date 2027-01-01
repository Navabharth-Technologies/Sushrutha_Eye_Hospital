import React, { useEffect } from 'react';
import Hero from '../components/home/Hero';
import WhoWeAre from '../components/home/WhoWeAre';
import MysoreHeritageBanner from '../components/home/MysoreHeritageBanner';
import SpecialitiesPreview from '../components/home/SpecialitiesPreview';
import SurgicalSpecialities from '../components/home/SurgicalSpecialities';
import WhyChoose from '../components/home/WhyChoose';
import NabhAccreditation from '../components/home/NabhAccreditation';
import PatientJourney from '../components/home/PatientJourney';
import Testimonials from '../components/home/Testimonials';
import FAQ from '../components/home/FAQ';
import FinalCTA from '../components/home/FinalCTA';
import RevealOnScroll from '../components/RevealOnScroll';
import { hospitalInfo } from '../data/hospitalInfo';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${hospitalInfo.name} - ${hospitalInfo.tagline}`;
  }, []);

  return (
    <div className="home-page">
      <Hero />
      <RevealOnScroll><WhoWeAre /></RevealOnScroll>
      <RevealOnScroll><MysoreHeritageBanner /></RevealOnScroll>
      <RevealOnScroll><SpecialitiesPreview /></RevealOnScroll>
      <RevealOnScroll><SurgicalSpecialities /></RevealOnScroll>
      <RevealOnScroll><WhyChoose /></RevealOnScroll>
      <RevealOnScroll><NabhAccreditation /></RevealOnScroll>
      <RevealOnScroll><PatientJourney /></RevealOnScroll>
      <RevealOnScroll><Testimonials /></RevealOnScroll>
      <RevealOnScroll><FAQ /></RevealOnScroll>
      <RevealOnScroll><FinalCTA /></RevealOnScroll>
    </div>
  );
};

export default Home;
