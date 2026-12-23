import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, CheckCircle, Phone, Building2 } from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import FinalCTA from '../components/home/FinalCTA';
import '../components/emergency/EmergencyLayout.css';

const processSteps = [
  {
    step: '01',
    title: 'Initial Consultation & Estimate',
    desc: 'Consult our ophthalmologist for diagnosis, procedure recommendation, and estimated treatment details.',
  },
  {
    step: '02',
    title: 'Submit Insurance Documents',
    desc: 'Share your health insurance card, photo ID, and policy details at our hospital insurance helpdesk.',
  },
  {
    step: '03',
    title: 'Pre-Authorisation Approval',
    desc: 'Our desk coordinates with your insurer or TPA to submit the cashless pre-authorisation request.',
  },
  {
    step: '04',
    title: 'Treatment & Smooth Discharge',
    desc: 'Upon approval, proceed with your eye treatment and enjoy transparent, hassle-free settlement assistance.',
  },
];

const documentsRequired = [
  'Valid Health Insurance / TPA ID Card & Policy Copy',
  'Government Photo Identity Proof (Aadhaar / PAN / Driving Licence / Passport)',
  'Consultation Notes, Previous Medical Records & Investigation Reports',
  'Duly filled Cashless Pre-Authorisation Form (provided at our hospital desk)',
  'Company / Corporate Employee ID (for company package claims, if applicable)',
];

const InsuranceCashless = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Insurance & Cashless - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="emergency-layout">
      <section className="emergency-modern-hero">
        <div className="emergency-hero-container">
          <div className="emergency-hero-text-col">
            <h1 className="emergency-hero-title">Insurance & Cashless</h1>
            <p className="emergency-hero-subtitle">
              {hospitalInfo.name} offers company packages and medical insurance facilities with dedicated desk assistance for transparent, stress-free eye care.
            </p>
            <div className="emergency-hero-ctas">
              <Link to="/contact" className="btn-primary-em" style={{ textDecoration: 'none' }}>
                Enquire Now
              </Link>
              <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="btn-secondary-em">
                <Phone size={16} style={{ marginRight: '6px' }} /> {hospitalInfo.phonePrimaryDisplay}
              </a>
            </div>
          </div>
          <div className="emergency-hero-image-col">
            <div className="emergency-hero-image-wrapper">
              <img
                src={process.env.PUBLIC_URL + '/images/sketches/insurance_sketch.png'}
                alt="Insurance and Cashless Desk at Sushrutha Eye Hospital"
                className="emergency-hero-img"
              />
              <div className="emergency-hero-badge">
                <span>Cashless Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cashless Medical Insurance Overview */}
      <section className="em-page-section">
        <div className="container">
          <div className="text-center" style={{ maxWidth: '820px', margin: '0 auto' }}>
            <h4 className="section-subtitle">Cashless Medical Insurance</h4>
            <h2 className="section-title">Support When You Need It Most</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: 1.75, marginTop: '14px' }}>
              Quality eye care should be accessible and transparent. Our hospital supports medical insurance facilities and corporate/company packages to help patients manage planned surgeries such as cataract and eligible ophthalmic procedures smoothly.
            </p>
          </div>
        </div>
      </section>

      {/* Our Process / How it works */}
      <section className="em-page-section em-page-section-alt">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">How It Works</h4>
            <h2 className="section-title">Our Cashless Process</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '24px',
            }}
          >
            {processSteps.map((item) => (
              <div
                key={item.step}
                style={{
                  background: '#fff',
                  borderRadius: '16px',
                  padding: '28px',
                  border: '1px solid var(--color-border)',
                  boxShadow: '0 8px 24px rgba(29, 42, 92, 0.05)',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    color: 'var(--color-teal)',
                    background: 'var(--color-teal-light, #EEF6FC)',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    marginBottom: '14px',
                  }}
                >
                  STEP {item.step}
                </span>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--color-navy)', marginBottom: '10px' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.65, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="em-page-section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Checklist</h4>
            <h2 className="section-title">Documents Required</h2>
          </div>

          <div
            style={{
              background: '#fff',
              borderRadius: '16px',
              border: '1px solid var(--color-border)',
              padding: '32px',
              boxShadow: '0 10px 30px rgba(29, 42, 92, 0.06)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <FileText size={24} style={{ color: 'var(--color-teal)' }} />
              <h3 style={{ margin: 0, color: 'var(--color-navy)' }}>Please Bring the Following</h3>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '14px' }}>
              {documentsRequired.map((doc, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    color: 'var(--color-text-main)',
                    lineHeight: 1.6,
                  }}
                >
                  <CheckCircle size={20} style={{ color: 'var(--color-teal)', flexShrink: 0, marginTop: '3px' }} />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Empanelled Insurance Companies */}
      <section className="em-why-banner">
        <div className="em-why-banner-container text-center">
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', marginBottom: '16px' }}>
            <Building2 size={28} />
          </div>
          <h2 className="em-why-banner-title">Empanelled Insurance Companies</h2>
          <p style={{ maxWidth: '720px', margin: '0 auto 24px', opacity: 0.9, lineHeight: 1.7 }}>
            The official list of empanelled insurance providers, TPAs, and corporate packages is being updated. To confirm whether your insurance plan or company package is eligible before your visit, please contact our reception desk.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="btn btn-white" style={{ color: 'var(--color-navy)' }}>
              <ShieldCheck size={18} style={{ marginRight: '8px' }} /> Call {hospitalInfo.phonePrimaryDisplay}
            </a>
            <Link to="/contact" className="btn btn-outline-white">
              Send Insurance Enquiry
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
};

export default InsuranceCashless;
