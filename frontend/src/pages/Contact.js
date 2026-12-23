import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight, CheckCircle, Navigation, MessageCircle, ShieldCheck, User } from 'lucide-react';
import { specialties, supportiveServices } from '../data/specialties';
import { hospitalInfo } from '../data/hospitalInfo';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    enquiryType: '',
    date: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Contact Us - ${hospitalInfo.name}`;
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const lines = [
      `Hello ${hospitalInfo.name},`,
      '',
      `*New Website Enquiry*`,
      `*Name:* ${formData.fullName.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
    ];

    if (formData.email.trim()) {
      lines.push(`*Email:* ${formData.email.trim()}`);
    }
    if (formData.enquiryType) {
      lines.push(`*Enquiry Type:* ${formData.enquiryType}`);
    }
    if (formData.date) {
      lines.push(`*Preferred Date:* ${formData.date}`);
    }

    lines.push(`*Message:* ${formData.message.trim()}`);

    const encodedMessage = encodeURIComponent(lines.join('\n'));
    const url = `https://wa.me/${hospitalInfo.whatsappNumber}?text=${encodedMessage}`;

    setLastWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');

    setIsSubmitted(true);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      enquiryType: '',
      date: '',
      message: '',
    });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container contact-hero-container">
          <div className="contact-hero-text">
            <h1 className="contact-title" style={{ animation: 'fadeInUp 0.6s ease forwards' }}>Contact Us &amp; Enquiry</h1>
            <h2 className="contact-subtitle" style={{ animation: 'fadeInUp 0.6s ease 0.2s forwards', opacity: 0 }}>
              {hospitalInfo.tagline}
              <br />
              We&apos;re Here to Help
            </h2>
            <p className="contact-desc" style={{ animation: 'fadeInUp 0.6s ease 0.4s forwards', opacity: 0 }}>
              Looking to book a consultation, enquire about cataract surgery, LASIK/PRK, insurance, or reach our team? Contact {hospitalInfo.name}, Dewans Road, Mysuru. Online appointment booking will be integrated with EMR soon—meanwhile please call us, message us on WhatsApp, or submit the enquiry form below.
            </p>
          </div>
        </div>
        <div className="contact-hero-image" style={{ animation: 'fadeIn 1s ease 0.6s forwards', opacity: 0 }}>
          <img
            src={process.env.PUBLIC_URL + '/images/contact_hero.png'}
            alt="Sushrutha Eye Hospital Reception"
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.background = 'linear-gradient(135deg, #1D2A5C, #169DD8)';
            }}
          />
        </div>
      </section>

      {/* Phone Action Bar */}
      <section className="contact-emergency-bar">
        <div className="container">
          <div className="emergency-bar-content">
            <div className="emergency-indicator">
              <span className="pulsing-dot"></span>
              <h3>Reception &amp; Appointment Enquiry</h3>
            </div>
            <div className="emergency-numbers-wrapper">
              <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="emergency-number-large">
                <Phone size={20} />
                <div>
                  <span className="emergency-label">Reception / WhatsApp</span>
                  <strong>{hospitalInfo.phonePrimaryDisplay}</strong>
                </div>
              </a>
              <div className="emergency-divider"></div>
              <a href={`tel:+91${hospitalInfo.phoneSecondary}`} className="emergency-number-large">
                <Phone size={20} />
                <div>
                  <span className="emergency-label">Enquiry Line</span>
                  <strong>{hospitalInfo.phoneSecondaryDisplay}</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="contact-quick-cards-premium">
        <div className="container">
          <div className="quick-cards-grid">
            <a href={hospitalInfo.whatsappUrl} target="_blank" rel="noreferrer" className="quick-card">
              <div className="quick-icon-wrapper" style={{ background: 'rgba(37, 211, 102, 0.14)', color: '#16a34a' }}>
                <MessageCircle size={22} />
              </div>
              <h4>WhatsApp Business</h4>
              <p>{hospitalInfo.phonePrimaryDisplay}</p>
            </a>

            <a href={`tel:+91${hospitalInfo.phoneSecondary}`} className="quick-card">
              <div className="quick-icon-wrapper">
                <Phone size={22} />
              </div>
              <h4>Official Contact</h4>
              <p>{hospitalInfo.phoneSecondaryDisplay}</p>
            </a>

            <a href={`mailto:${hospitalInfo.email}`} className="quick-card">
              <div className="quick-icon-wrapper">
                <Mail size={22} />
              </div>
              <h4>Email Us</h4>
              <p style={{ wordBreak: 'break-word' }}>{hospitalInfo.email}</p>
            </a>

            <a href={hospitalInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="quick-card location-card">
              <div className="quick-icon-wrapper">
                <Navigation size={22} />
              </div>
              <h4>Location</h4>
              <p>Get Directions</p>
            </a>
          </div>
        </div>
      </section>

      {/* Main Interactive Section: Form + Location */}
      <section className="contact-interactive-premium section-padding">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="section-title">Reach Out to Us</h2>
            <div className="heading-underline-premium"></div>
          </div>

          <div className="interactive-grid-premium">
            <div className="contact-form-container">
              <div className="form-header">
                <h3>Send an Enquiry / Request Appointment</h3>
                <p>Our reception desk will get back to you promptly.</p>
              </div>

              {isSubmitted ? (
                <div className="form-success-state">
                  <CheckCircle size={48} className="success-icon" />
                  <h4>Ready to Send on WhatsApp</h4>
                  <p>We&apos;ve opened WhatsApp to send your enquiry to {hospitalInfo.phonePrimaryDisplay}.</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '6px' }}>
                    Just tap <strong>Send</strong> in WhatsApp to complete your message.
                  </p>
                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '20px' }}>
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ background: '#16a34a', borderColor: '#16a34a', gap: '8px' }}
                    >
                      <MessageCircle size={18} />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setIsSubmitted(false)}
                      style={{ background: '#f1f5f9', color: 'var(--color-navy)' }}
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form className="dynamic-contact-form" onSubmit={handleSubmit}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Your full name" />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 9XXXX XXXXX" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" />
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Enquiry Type *</label>
                      <select name="enquiryType" value={formData.enquiryType} onChange={handleChange} required>
                        <option value="" disabled hidden>Select Purpose...</option>
                        <option value="Appointment Request">Appointment Request</option>
                        <option value="Cataract / Refractive Enquiry">Cataract / LASIK &amp; PRK Enquiry</option>
                        <option value="Insurance & Cashless">Insurance &amp; Cashless</option>
                        <option value="Emergency Eye Support">Emergency Eye Support</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Preferred Date</label>
                      <input type="date" name="date" value={formData.date} onChange={handleChange} />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Message *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required placeholder="How can we help you?" rows="4"></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-submit" style={{ gap: '8px' }}>
                    <MessageCircle size={18} />
                    <span>Send Enquiry via WhatsApp</span>
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </div>

            <div className="location-details-container">
              <div className="location-card-main">
                <div className="location-header">
                  <MapPin size={24} className="text-teal" />
                  <h3>Our Address</h3>
                </div>
                <div className="address-body">
                  <p className="address-text">{hospitalInfo.address}</p>
                  <a href={hospitalInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-premium-action btn-directions">
                    <Navigation size={18} /> Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="map-visual-wrapper">
                <iframe
                  title="Sushrutha Eye Hospital Mysuru Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={hospitalInfo.mapsEmbedUrl}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Persons from PDF */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Key Contacts</h4>
            <h2 className="section-title">Hospital Leadership Contacts</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', maxWidth: '820px', margin: '0 auto' }}>
            {hospitalInfo.contacts.map((person, idx) => (
              <div
                key={idx}
                style={{
                  background: '#fff',
                  border: '1px solid var(--color-border)',
                  borderRadius: '16px',
                  padding: '28px',
                  boxShadow: '0 8px 24px rgba(29, 42, 92, 0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-teal-light, #EEF6FC)', color: 'var(--color-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={22} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0, color: 'var(--color-navy)' }}>{person.name}</h4>
                    {person.designation && (
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--color-teal)', fontWeight: 600 }}>{person.designation}</p>
                    )}
                  </div>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: '0.95rem' }}>
                  <a href={`tel:+91${person.phone}`} style={{ color: 'var(--color-text-main)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={15} style={{ color: 'var(--color-teal)' }} /> {person.phoneDisplay}
                  </a>
                </p>
                <p style={{ margin: 0, fontSize: '0.92rem' }}>
                  <a href={`mailto:${person.email}`} style={{ color: 'var(--color-text-main)', display: 'inline-flex', alignItems: 'center', gap: '8px', wordBreak: 'break-word' }}>
                    <Mail size={15} style={{ color: 'var(--color-teal)' }} /> {person.email}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialities Marquee */}
      <section className="contact-specialities section-padding">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="section-title">Explore Our Eye Care Services</h2>
            <p className="section-subtitle">Clinical &amp; supportive services under one roof.</p>
          </div>
        </div>

        <div className="marquee-container">
          <div className="marquee-track left">
            {[...specialties, ...specialties].map((spec, index) => (
              <Link key={`left-${spec.id}-${index}`} to={`/specialities/${spec.slug}`} className="speciality-pill">
                {spec.name}
              </Link>
            ))}
          </div>
          <div className="marquee-track right">
            {[...supportiveServices, ...specialties.slice().reverse(), ...supportiveServices].map((spec, index) => (
              <Link key={`right-${spec.slug}-${index}`} to={spec.path || `/specialities/${spec.slug}`} className="speciality-pill">
                {spec.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Supportive Services Banner */}
      <section className="contact-emergency-services section-padding bg-light">
        <div className="container text-center">
          <h2 className="section-title mb-5">Under-One-Roof Facilities</h2>
          <div className="emergency-services-grid">
            {supportiveServices.map((srv) => (
              <Link key={srv.slug} to={srv.path} className="emergency-service-item" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="service-icon"><ShieldCheck size={24} /></div>
                <h4>{srv.name}</h4>
              </Link>
            ))}
            <Link to="/insurance" className="emergency-service-item" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="service-icon"><ShieldCheck size={24} /></div>
              <h4>Insurance &amp; Cashless</h4>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
