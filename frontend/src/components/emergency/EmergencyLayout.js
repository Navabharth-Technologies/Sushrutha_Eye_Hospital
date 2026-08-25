import React, { useEffect } from 'react';
import EmergencyServiceNav from './EmergencyServiceNav';
import FAQAccordion from './FAQAccordion';
import AppointmentModal from '../AppointmentModal';
import { ShieldCheck, Zap, UserCheck, Stethoscope, HeartHandshake } from 'lucide-react';
import MasterSectionAccordion from './MasterSectionAccordion';
import ServiceMarquee from './ServiceMarquee';
import FinalCTA from '../home/FinalCTA';
import './EmergencyLayout.css';

// eslint-disable-next-line no-unused-vars
const whyIcons = [
  <Zap size={32} />,
  <UserCheck size={32} />,
  <ShieldCheck size={32} />,
  <Stethoscope size={32} />,
  <HeartHandshake size={32} />
];

const EmergencyLayout = ({ data, heroImage, pageId }) => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = React.useState(false);
    useEffect(() => {
    window.scrollTo(0, 0);
    if (data && data.title) {
      document.title = `${data.title} - Northwest Hospital`;
    }
  }, [data]);

  if (!data) return null;

  return (
    <div className="emergency-layout">
      {/* Modern Split Hero Section */}
      <section className="emergency-modern-hero">
        <div className="emergency-hero-container">
          <div className="emergency-hero-text-col">
            <h1 className="emergency-hero-title">{data.title}</h1>
            <p className="emergency-hero-subtitle">{data.heroIntro}</p>
            <div className="emergency-hero-ctas">
              <button onClick={() => setIsAppointmentModalOpen(true)} className="btn-primary-em" style={{ border: 'none', cursor: 'pointer' }}>Book Appointment</button>
              <a href="tel:+919035515866" className="btn-secondary-em">Call Emergency</a>
            </div>
          </div>
          <div className="emergency-hero-image-col">
            <div className="emergency-hero-image-wrapper">
              <img src={process.env.PUBLIC_URL + heroImage} alt={data.title} className="emergency-hero-img" />
              <div className="emergency-hero-badge">
                <i className="fas fa-ambulance"></i>
                <span>24/7 Response</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross Navigation */}
      <EmergencyServiceNav />

      {/* Key Features (Hexagon Layout) */}
      {data.features && data.features.length > 0 && (
        <section className="em-page-section">
          <h2 className="em-page-section-title">Key Features</h2>
          <div className="em-hexagon-container">
            {data.features.map((feature, idx) => (
              <div className="em-hexagon" key={idx}>
                <div className="em-hexagon-inner">
                  <div className="em-hex-icon">
                    <i className="fas fa-plus"></i>
                  </div>
                  <h4>{feature}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Overview */}
      {data.overview && (
        <section className="em-page-section em-page-section-alt">
          <h2 className="em-page-section-title">Overview</h2>
          <p className="em-overview">{data.overview}</p>
        </section>
      )}

      {/* Services */}
      {data.services && data.services.length > 0 && (
        <section className="em-page-section">
          <h2 className="em-page-section-title">Our {data.title} Services</h2>
          <ServiceMarquee services={data.services} />
        </section>
      )}

      {/* Why Choose Northwest Hospital - Text Banner */}
      {data.whyNorthwest && data.whyNorthwest.length > 0 && (
        <section className="em-why-banner">
          <div className="em-why-banner-container">
            <h2 className="em-why-banner-title">Why Choose Northwest Hospital</h2>
            <div className="em-why-banner-grid">
              {data.whyNorthwest.map((reason, idx) => (
                <div className="em-why-banner-item" key={idx}>
                  <div className="em-why-banner-check">
                     <ShieldCheck size={24} />
                  </div>
                  <div className="em-why-banner-text">
                    <h4>{reason.title}</h4>
                    <p>{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Master Section Accordion for Technology, Conditions, Benefits */}
      <MasterSectionAccordion data={data} />

      {/* FAQs */}
      {data.faqs && data.faqs.length > 0 && (
        <section className="em-page-section em-page-section-alt">
          <h2 className="em-page-section-title">Frequently Asked Questions</h2>
          <FAQAccordion faqs={data.faqs} />
        </section>
      )}

      {/* Final Emergency CTA */}
      <FinalCTA onBookAppointment={() => setIsAppointmentModalOpen(true)} />

      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </div>
  );
};

export default EmergencyLayout;
