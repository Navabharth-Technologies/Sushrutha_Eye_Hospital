import React, { useEffect } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import './Legal.css';

const TermsOfUse = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Terms of Use - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <span className="legal-eyebrow">Legal &amp; Guidelines</span>
          <h1 className="legal-title">Terms of Use</h1>
          <p className="legal-subtitle">
            Terms and guidelines for accessing and using the {hospitalInfo.name} website.
          </p>
          <span className="legal-meta">Last Updated: December 2026</span>
        </div>
      </section>

      <div className="container">
        <div className="legal-content-container">
          <section className="legal-section">
            <h2><span className="legal-num">01</span> Acceptance of Terms</h2>
            <p>
              By accessing and using the {hospitalInfo.name} website (<strong>{hospitalInfo.domain}</strong>) and its associated services, you agree to comply with and be bound by these Terms of Use.
            </p>
          </section>

          <section className="legal-section">
            <h2><span className="legal-num">02</span> Medical Disclaimer</h2>
            <p>
              Information provided on this website is for general educational purposes only and is <strong>not a substitute for professional medical advice, diagnosis, or treatment</strong>. Always consult a qualified ophthalmologist regarding any eye condition, medication, or emergency.
            </p>
          </section>

          <section className="legal-section">
            <h2><span className="legal-num">03</span> Intellectual Property Rights</h2>
            <p>
              All content, branding, design, logos, graphics, and text on this website belong to {hospitalInfo.name} unless otherwise stated and may not be copied, modified, or reproduced without prior written permission.
            </p>
          </section>

          <section className="legal-section">
            <h2><span className="legal-num">04</span> Contact Information</h2>
            <p>For any queries regarding these Terms of Use, please contact our hospital office:</p>
            <div className="legal-contact-card">
              <strong>{hospitalInfo.name}</strong>
              <div className="legal-contact-row">
                <MapPin size={16} />
                <a href={hospitalInfo.mapsUrl} target="_blank" rel="noreferrer">{hospitalInfo.address}</a>
              </div>
              <div className="legal-contact-row">
                <Mail size={16} />
                <a href={`mailto:${hospitalInfo.email}`}>{hospitalInfo.email}</a>
              </div>
              <div className="legal-contact-row">
                <Phone size={16} />
                <span>
                  <a href={`tel:+91${hospitalInfo.phonePrimary}`}>{hospitalInfo.phonePrimaryDisplay}</a>
                  {'  |  '}
                  <a href={`tel:+91${hospitalInfo.phoneSecondary}`}>{hospitalInfo.phoneSecondaryDisplay}</a>
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
