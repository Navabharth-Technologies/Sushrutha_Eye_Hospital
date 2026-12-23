import React, { useEffect } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import './Legal.css';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Privacy Policy - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <span className="legal-eyebrow">Legal &amp; Privacy</span>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-subtitle">
            How {hospitalInfo.name} collects, protects, and handles your personal information.
          </p>
          <span className="legal-meta">Last Updated: December 2026</span>
        </div>
      </section>

      <div className="container">
        <div className="legal-content-container">
          <section className="legal-section">
            <h2><span className="legal-num">01</span> Introduction</h2>
            <p>
              At {hospitalInfo.name}, we are committed to protecting the privacy and security of our patients, website visitors, and families. This Privacy Policy explains how personal details submitted through our website (<strong>{hospitalInfo.domain}</strong>) are handled.
            </p>
          </section>

          <section className="legal-section">
            <h2><span className="legal-num">02</span> Information We Collect</h2>
            <p>
              We only collect information you voluntarily provide when submitting an enquiry form or contacting our reception desk, including:
            </p>
            <ul>
              <li>Full name and phone number</li>
              <li>Email address (optional)</li>
              <li>Preferred consultation date, enquiry type, and message details</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><span className="legal-num">03</span> How We Use Your Information</h2>
            <ul>
              <li>To respond promptly to consultation, treatment, and insurance enquiries.</li>
              <li>To coordinate appointment requests through our reception desk.</li>
              <li>To improve our website clarity and patient communication experience.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2><span className="legal-num">04</span> Data Protection &amp; Confidentiality</h2>
            <p>
              We do not sell, rent, or trade your personal information with third parties. Access to enquiry details is restricted to authorised hospital staff solely to assist with your eye care request.
            </p>
          </section>

          <section className="legal-section">
            <h2><span className="legal-num">05</span> Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please reach out to us:</p>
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

export default PrivacyPolicy;
