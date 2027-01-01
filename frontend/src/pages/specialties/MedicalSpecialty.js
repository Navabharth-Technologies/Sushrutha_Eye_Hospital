import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ShieldCheck, Phone, CheckCircle, Microscope, User } from 'lucide-react';
import { medicalSpecialtiesData } from '../../data/medicalSpecialtiesData';
import { hospitalInfo } from '../../data/hospitalInfo';
import { eyeServiceIcons, CataractIcon, getFeatureIcon } from '../../components/EyeServiceIcons';
import FAQAccordion from '../../components/emergency/FAQAccordion';
import ServiceMarquee from '../../components/emergency/ServiceMarquee';
import CataractVideosSection from '../../components/CataractVideosSection';
import PatientGuideSections from '../../components/specialties/PatientGuideSections';
import VisualReferenceSection from '../../components/specialties/VisualReferenceSection';
import FinalCTA from '../../components/home/FinalCTA';
import '../../components/emergency/EmergencyLayout.css';

const MedicalSpecialty = ({ slug: routeSlug }) => {
  const { slug: paramSlug } = useParams();
  const slug = routeSlug || paramSlug;
  const data = medicalSpecialtiesData[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (data && data.title) {
      document.title = `${data.title} - ${hospitalInfo.name}`;
    }
  }, [data, slug]);

  if (!data) {
    return <Navigate to="/specialities" replace />;
  }

  const enquiryPhone = data.enquiryPhone || {
    raw: hospitalInfo.phonePrimary,
    display: hospitalInfo.phonePrimaryDisplay,
    label: hospitalInfo.phonePrimaryDisplay,
  };

  return (
    <div className="emergency-layout">
      {/* Split Hero Section */}
      <section className="emergency-modern-hero">
        <div className="emergency-hero-container">
          <div className="emergency-hero-text-col">
            <h1 className="emergency-hero-title">{data.title}</h1>
            <p className="emergency-hero-subtitle">{data.heroIntro}</p>
            <div className="emergency-hero-ctas">
              <Link to="/contact" className="btn-primary-em" style={{ textDecoration: 'none' }}>
                Book Appointment
              </Link>
              <a href={`tel:+91${enquiryPhone.raw}`} className="btn-secondary-em">
                <Phone size={16} style={{ marginRight: '6px' }} /> {enquiryPhone.display}
              </a>
            </div>
            {data.enquiryNote && (
              <p style={{ marginTop: '12px', fontSize: '0.88rem', color: 'var(--color-navy)', fontWeight: 600 }}>
                {data.enquiryNote}
              </p>
            )}
          </div>
          <div className="emergency-hero-image-col">
            <div className="emergency-hero-image-wrapper">
              <img
                src={process.env.PUBLIC_URL + data.heroImage}
                alt={data.title}
                className="emergency-hero-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.background = 'linear-gradient(135deg, #1D2A5C, #169DD8)';
                }}
              />
              <div className="emergency-hero-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                {eyeServiceIcons[slug] || <CataractIcon size={18} />}
                <span>Specialized Eye Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights (Hexagon Layout) */}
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

      {/* Priority Patient Guide Highlights (shown before FAQs — e.g. Cataract key sections) */}
      {data.priorityGuideSections && data.priorityGuideSections.length > 0 && (
        <PatientGuideSections
          sections={data.priorityGuideSections}
          subtitle={data.priorityGuideSubtitle || 'Essential Guide'}
          heading={data.priorityGuideHeading || `Key Information About ${data.title}`}
        />
      )}

      {/* Overview (shown when no priorityGuideSections override) */}
      {(!data.priorityGuideSections || data.priorityGuideSections.length === 0) && data.overview && (
        <section className="em-page-section em-page-section-alt">
          <h2 className="em-page-section-title">Overview</h2>
          <p className="em-overview">{data.overview}</p>
        </section>
      )}

      {/* Specialists Highlight (e.g. Retina Specialists) */}
      {data.specialists && data.specialists.length > 0 && (
        <section className="em-page-section em-page-section-alt">
          <div className="container">
            <div className="text-center mb-4">
              <h4 className="section-subtitle">Our Specialists</h4>
              <h2 className="section-title">{data.specialistsHeading || `Meet Our ${data.title} Specialists`}</h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', maxWidth: '720px', margin: '0 auto' }}>
              {data.specialists.map((doc, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: '#fff',
                    border: '1px solid var(--color-border)',
                    borderRadius: '14px',
                    padding: '14px 22px',
                    boxShadow: '0 6px 18px rgba(29, 42, 92, 0.05)',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--color-teal-light, #EEF6FC)',
                      color: 'var(--color-navy)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <User size={20} />
                  </div>
                  <strong style={{ color: 'var(--color-navy)', fontSize: '1rem' }}>{doc}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Conditions Treated & Diagnostic Evaluation */}
      {((data.conditions && data.conditions.length > 0) || (data.diagnostics && data.diagnostics.length > 0)) && (
        <section className="em-page-section">
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '28px',
                maxWidth: '1080px',
                margin: '0 auto',
              }}
            >
              {data.conditions && data.conditions.length > 0 && (
                <div
                  style={{
                    background: '#fff',
                    borderRadius: '16px',
                    padding: '28px',
                    border: '1px solid var(--color-border)',
                    boxShadow: '0 8px 24px rgba(29, 42, 92, 0.06)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <span style={{ color: 'var(--color-teal)', display: 'flex' }}>
                      {eyeServiceIcons[slug] || <CataractIcon size={24} />}
                    </span>
                    <h3 style={{ margin: 0, color: 'var(--color-navy)', fontSize: '1.2rem' }}>Conditions Managed</h3>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
                    {data.conditions.map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--color-text-main)', lineHeight: 1.55 }}>
                        <CheckCircle size={18} style={{ color: 'var(--color-teal)', flexShrink: 0, marginTop: '3px' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {data.diagnostics && data.diagnostics.length > 0 && (
                <div
                  style={{
                    background: 'var(--color-teal-light, #EEF6FC)',
                    borderRadius: '16px',
                    padding: '28px',
                    border: '1px solid var(--color-border)',
                    boxShadow: '0 8px 24px rgba(29, 42, 92, 0.04)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <span style={{ color: 'var(--color-navy)', display: 'flex' }}>
                      <Microscope size={24} />
                    </span>
                    <h3 style={{ margin: 0, color: 'var(--color-navy)', fontSize: '1.2rem' }}>Diagnostic Evaluation</h3>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
                    {data.diagnostics.map((item, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--color-text-main)', lineHeight: 1.55 }}>
                        <CheckCircle size={18} style={{ color: 'var(--color-navy)', flexShrink: 0, marginTop: '3px' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Care Areas Marquee */}
      {data.services && data.services.length > 0 && (
        <section className="em-page-section em-page-section-alt">
          <h2 className="em-page-section-title">Treatment &amp; Care Options</h2>
          <ServiceMarquee services={data.services} />
        </section>
      )}

      {/* Visual Reference Guides from Website Changes Draft 1 */}
      <VisualReferenceSection slug={slug} />

      {/* Cataract Post-Op Instruction Videos (English & Kannada) */}
      {data.includeCataractVideos && (
        <CataractVideosSection
          subtitle="Post-Operative Care"
          title="Cataract Post-Op Instruction Videos (English & Kannada)"
          description="Watch our official step-by-step recovery guidance videos in English or Kannada before and after your cataract surgery."
          sectionId="cataract-post-op-videos"
        />
      )}

      {/* Why Choose Sushrutha Eye Hospital */}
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

      {/* Service-Wise FAQs */}
      {data.faqs && data.faqs.length > 0 && (
        <section className="em-page-section em-page-section-alt">
          <h2 className="em-page-section-title">{data.faqHeading || 'Frequently Asked Questions'}</h2>
          <FAQAccordion faqs={data.faqs} />
        </section>
      )}

      {/* Complete Patient Guide (shown after FAQs per Draft 1) */}
      {data.completeGuideSections && data.completeGuideSections.length > 0 && (
        <PatientGuideSections
          sections={data.completeGuideSections}
          subtitle="Complete Patient Guide"
          heading={data.completeGuideHeading || `Complete Guide to ${data.title}`}
        />
      )}

      <FinalCTA />
    </div>
  );
};

export default MedicalSpecialty;
