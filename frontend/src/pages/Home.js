import React, { useEffect } from 'react';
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
import { hospitalInfo } from '../data/hospitalInfo';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${hospitalInfo.name} - ${hospitalInfo.tagline}`;
  }, []);

  return (
    <div className="home-page">
      <Hero />
      <WhoWeAre />
      <SpecialitiesPreview />
      <HospitalVideo />
      <SurgicalSpecialities />
      <EmergencySection />
      <WhyChoose />
      <PatientJourney />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </div>
  );
};

export default Home;
