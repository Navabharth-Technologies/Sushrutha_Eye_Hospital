import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { medicalSpecialtiesData } from '../../data/medicalSpecialtiesData';
import MasterSectionAccordion from '../../components/emergency/MasterSectionAccordion';
import FAQAccordion from '../../components/emergency/FAQAccordion';
import ServiceMarquee from '../../components/emergency/ServiceMarquee';
import FinalCTA from '../../components/home/FinalCTA';
import AppointmentModal from '../../components/AppointmentModal';
import '../../components/emergency/EmergencyLayout.css'; // Inherit emergency styles

const MedicalSpecialty = ({ slug: routeSlug }) => {
  const { slug: paramSlug } = useParams();
  const slug = routeSlug || paramSlug;
  const data = medicalSpecialtiesData[slug];
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (data && data.title) {
      document.title = `${data.title} - Northwest Hospital`;
    }
  }, [data, slug]);

  if (!data) return <div style={{padding: '100px', textAlign: 'center'}}>Specialty Not Found</div>;

  // We map the slug to the correct image in public/images/specialities
  const getHeroImage = (slug) => {
    const map = {
      'general-medicine': '/images/specialities/gen_med.png',
      'paediatrics': '/images/specialities/paediatrics.png',
      'neurology': '/images/specialities/neuro.png',
      'medical-oncology': '/images/specialities/oncology.png',
      'nephrology': '/images/specialities/nephrology.png',
      'endocrinology': '/images/specialities/endocrinology_new.jpg',
      'dermatology': '/images/specialities/dermatology_preview.jpg',
      'gastroenterology': '/images/specialities/gastroenterology_preview.jpg',
      'general-surgery': '/images/specialities/general_surgery.jpg',
      'paediatric-surgery': '/images/specialities/paediatric_surgery.jpg',
      'orthopedic-surgery': '/images/specialities/orthopedic_surgery_new.jpg',
      'plastic-surgery': '/images/specialities/plastic_surgery_new.jpg',
      'obg-gynaecology': '/images/specialities/obg_gynaecology.jpg',
      'neuro-surgery': '/images/specialities/neuro_surgery.jpg',
      'surgical-oncology': '/images/specialities/surgical_oncology.jpg',
      'ent-surgery': '/images/specialities/ent_surgery.jpg',
      'urology': '/images/specialities/urology.jpg',
      'vascular-surgery': '/images/specialities/vascular_surgery.jpg',
      'pulmonology': '/images/specialities/pulmonology.jpg',
      'ophthalmology': '/images/specialities/ophthalmology.jpg',
      'critical-care-medicine': '/images/specialities/critical_care_new.jpg',
      'interventional-radiology': '/images/specialities/interventional_radiology.jpg',
      'rheumatology': '/images/specialities/rheumatology.jpg',
      'craniomaxillofacial-surgery': '/images/specialities/craniomaxillofacial_surgery.jpg',
      'anesthesiology': '/images/specialities/anesthesiology.jpg',
      'pain-palliative-medicine': '/images/specialities/pain_palliative.jpg',
      'vascular-endovascular-surgery': '/images/specialities/vascular_endovascular.jpg',
      'surgical-gastroenterology': '/images/specialities/surgical_gastroenterology.jpg',
      // Add more here as needed later
    };
    return map[slug] || '/images/specialities/gen_med.png';
  };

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
              <img src={process.env.PUBLIC_URL + getHeroImage(slug)} alt={data.title} className="emergency-hero-img" />
              <div className="emergency-hero-badge">
                <i className="fas fa-stethoscope"></i>
                <span>Expert Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      {/* Services Marquee */}
      {data.services && data.services.length > 0 && (
        <section className="em-page-section">
          <h2 className="em-page-section-title">Our {data.title} Care Areas</h2>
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

export default MedicalSpecialty;
