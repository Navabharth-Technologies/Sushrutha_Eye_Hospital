import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ShieldCheck, Phone } from 'lucide-react';
import { supportiveServicesData } from '../data/supportiveServicesData';
import { supportiveServices } from '../data/specialties';
import { hospitalInfo } from '../data/hospitalInfo';
import { getFeatureIcon } from '../components/EyeServiceIcons';
import FAQAccordion from '../components/emergency/FAQAccordion';
import ServiceMarquee from '../components/emergency/ServiceMarquee';
import FinalCTA from '../components/home/FinalCTA';
import '../components/emergency/EmergencyLayout.css';

const SupportiveService = () => {
  const { slug } = useParams();
  const data = supportiveServicesData[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (data && data.title) {
      document.title = `${data.title} - ${hospitalInfo.name}`;
    }
  }, [data, slug]);

  if (!data) {
    return <Navigate to="/supportive-services/sushrutha-pharma" replace />;
  }

  const isSketch = data.heroImage && data.heroImage.includes('/sketches/');

  return (
    <div className="emergency-layout">
      <section className={`emergency-modern-hero${isSketch ? ' sketch-hero' : ''}`}>
        <div className="emergency-hero-container">
          <div className="emergency-hero-text-col">
            {data.badge && <span className="sketch-hero-eyebrow">{data.badge}</span>}
            <h1 className="emergency-hero-title">{data.title}</h1>
            <p className="emergency-hero-subtitle">{data.heroIntro}</p>
            <div className="emergency-hero-ctas">
              <Link to="/contact" className="btn-primary-em" style={{ textDecoration: 'none' }}>
                Book Appointment
              </Link>
              <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="btn-secondary-em">
                <Phone size={16} style={{ marginRight: '6px' }} /> Call Reception
              </a>
            </div>
          </div>
          <div className="emergency-hero-image-col">
            {isSketch ? (
              <div className="sketch-hero-visual">
                <img
                  src={process.env.PUBLIC_URL + data.heroImage}
                  alt={data.title}
                  className="sketch-hero-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            ) : (
              <div className="emergency-hero-image-wrapper">
                <img
                  src={process.env.PUBLIC_URL + data.heroImage}
                  alt={data.title}
                  className="emergency-hero-img"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Supportive Services Cross-Nav */}
      <div className="emergency-nav-wrapper">
        <div className="emergency-nav-container">
          {supportiveServices.map((srv) => (
            <Link
              key={srv.slug}
              to={srv.path}
              className={`emergency-nav-link ${slug === srv.slug ? 'active' : ''}`}
            >
              {srv.name}
            </Link>
          ))}
        </div>
      </div>

      {data.features && data.features.length > 0 && (
        <section className="em-page-section">
          <h2 className="em-page-section-title">Key Highlights</h2>
          <div className="em-hexagon-container">
            {data.features.map((feature, idx) => (
              <div className="em-hexagon" key={idx}>
                <div className="em-hexagon-inner">
                  <div className="em-hex-icon">{getFeatureIcon(feature, 22)}</div>
                  <h4>{feature}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.overview && (
        <section className="em-page-section em-page-section-alt">
          <h2 className="em-page-section-title">Overview</h2>
          <p className="em-overview">{data.overview}</p>
        </section>
      )}

      {data.services && data.services.length > 0 && (
        <section className="em-page-section">
          <h2 className="em-page-section-title">What We Offer</h2>
          <ServiceMarquee services={data.services} />
        </section>
      )}

      {data.whySushrutha && data.whySushrutha.length > 0 && (
        <section className="em-why-banner">
          <div className="em-why-banner-container">
            <h2 className="em-why-banner-title">Why Choose {hospitalInfo.name}</h2>
            <div className="em-why-banner-grid">
              {data.whySushrutha.map((reason, idx) => (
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

      {data.faqs && data.faqs.length > 0 && (
        <section className="em-page-section em-page-section-alt">
          <h2 className="em-page-section-title">Frequently Asked Questions</h2>
          <FAQAccordion faqs={data.faqs} />
        </section>
      )}

      <FinalCTA />
    </div>
  );
};

export default SupportiveService;

