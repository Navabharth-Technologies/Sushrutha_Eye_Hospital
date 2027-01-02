import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Navigation,
  MessageCircle,
  ShieldCheck,
  Clock,
  User,
  Calendar,
  MessageSquare,
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../components/SocialIcons';
import { specialties, supportiveServices } from '../data/specialties';
import { hospitalInfo } from '../data/hospitalInfo';
import './Contact.css';

const ENQUIRY_PURPOSES = [
  'Appointment Request',
  'Cataract / LASIK & PRK Enquiry',
  'Insurance & Cashless',
];

const getOffsetIsoDate = (daysAhead) => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
};

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    enquiryType: 'Appointment Request',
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
      `Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      formData.email ? `Email: ${formData.email}` : null,
      `Purpose: ${formData.enquiryType}`,
      formData.date ? `Preferred Date: ${formData.date}` : null,
      `Message: ${formData.message}`,
    ].filter((line) => line !== null);

    const whatsappUrl = `https://wa.me/${hospitalInfo.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    setLastWhatsappUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setIsSubmitted(true);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      enquiryType: 'Appointment Request',
      date: '',
      message: '',
    });
  };

  return (
    <div className="contact-page">
      {/* Modern Split Hero */}
      <section className="contact-hero">
        <div className="contact-hero-grid-bg" aria-hidden="true" />
        <div className="container contact-hero-container">
          <motion.div
            className="contact-hero-text"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="contact-title">
              <span className="contact-title-dot" />
              Contact Us &amp; Enquiry
            </span>
            <h1 className="contact-subtitle">
              {hospitalInfo.tagline}
              <br />
              <span>We&apos;re Here to Help</span>
            </h1>
            <p className="contact-desc">
              Looking to book a consultation, enquire about cataract surgery, LASIK/PRK, insurance, or reach our team? Contact {hospitalInfo.name}, Dewans Road, Mysuru. Online appointment booking will be integrated with EMR soon—meanwhile please call us, message us on WhatsApp, or submit the enquiry form below.
            </p>
          </motion.div>
        </div>

        <div className="contact-hero-image">
          <img
            src={process.env.PUBLIC_URL + '/images/hospital/hospital_reception.jpg'}
            alt="Sushrutha Eye Hospital Reception"
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.background = 'linear-gradient(135deg, #1D2A5C, #169DD8)';
            }}
          />
        </div>
      </section>

      {/* Overlapping Floating Glass Reception Dock */}
      <section className="contact-dock-section">
        <div className="container">
          <motion.div
            className="contact-dock-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="emergency-indicator">
              <span className="pulsing-dot" />
              <div>
                <span className="dock-eyebrow">Direct Support</span>
                <h3>Reception &amp; Appointment Enquiry</h3>
              </div>
            </div>

            <div className="emergency-numbers-wrapper">
              <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="dock-phone-pill is-primary">
                <Phone size={18} />
                <div>
                  <span className="emergency-label">Reception / WhatsApp</span>
                  <strong>{hospitalInfo.phonePrimaryDisplay}</strong>
                </div>
              </a>

              <a href={`tel:+91${hospitalInfo.phoneSecondary}`} className="dock-phone-pill">
                <Phone size={18} />
                <div>
                  <span className="emergency-label">Enquiry Line</span>
                  <strong>{hospitalInfo.phoneSecondaryDisplay}</strong>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modern 4-Column Quick Contact Cards */}
      <section className="contact-quick-cards-premium">
        <div className="container">
          <div className="quick-cards-grid">
            <a href={hospitalInfo.whatsappUrl} target="_blank" rel="noreferrer" className="quick-card">
              <span className="quick-card-sweep" aria-hidden="true" />
              <div className="quick-card-top">
                <div className="quick-icon-wrapper is-wa">
                  <MessageCircle size={22} />
                </div>
                <ArrowUpRight size={17} className="quick-arrow" />
              </div>
              <h4>WhatsApp Business</h4>
              <p>{hospitalInfo.phonePrimaryDisplay}</p>
            </a>

            <a href={`tel:+91${hospitalInfo.phoneSecondary}`} className="quick-card">
              <span className="quick-card-sweep" aria-hidden="true" />
              <div className="quick-card-top">
                <div className="quick-icon-wrapper">
                  <Phone size={22} />
                </div>
                <ArrowUpRight size={17} className="quick-arrow" />
              </div>
              <h4>Official Contact</h4>
              <p>{hospitalInfo.phoneSecondaryDisplay}</p>
            </a>

            <a href={`mailto:${hospitalInfo.email}`} className="quick-card">
              <span className="quick-card-sweep" aria-hidden="true" />
              <div className="quick-card-top">
                <div className="quick-icon-wrapper">
                  <Mail size={22} />
                </div>
                <ArrowUpRight size={17} className="quick-arrow" />
              </div>
              <h4>Email Us</h4>
              <p className="quick-email-text">
                {hospitalInfo.email.split('@')[0]}
                <wbr />@{hospitalInfo.email.split('@')[1]}
              </p>
            </a>

            <a href={hospitalInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="quick-card">
              <span className="quick-card-sweep" aria-hidden="true" />
              <div className="quick-card-top">
                <div className="quick-icon-wrapper">
                  <Navigation size={22} />
                </div>
                <ArrowUpRight size={17} className="quick-arrow" />
              </div>
              <h4>Location</h4>
              <p>Get Directions</p>
            </a>
          </div>
        </div>
      </section>

      {/* Main Interactive Section: WhatsApp Form + Address & Map */}
      <section className="contact-interactive-premium section-padding">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h4 className="section-subtitle">Get In Touch</h4>
            <h2 className="section-title">Reach Out to Us</h2>
          </div>

          <div className="interactive-grid-premium">
            <div className="contact-form-container">
              <span className="contact-form-top-bar" aria-hidden="true" />
              <div className="form-header">
                <span className="form-eyebrow">Quick Reception Desk</span>
                <h3>Send an Enquiry / Request Appointment</h3>
                <p>Select your purpose, fill in your details, and connect straight via WhatsApp.</p>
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
                  {/* 01. Interactive Purpose Chips */}
                  <div className="form-section-group">
                    <div className="form-step-label">
                      <span className="form-step-num">01</span>
                      <span>How can we help you? *</span>
                    </div>
                    <div className="purpose-chip-grid" role="radiogroup" aria-label="Enquiry purpose">
                      {ENQUIRY_PURPOSES.map((purpose) => {
                        const isSelected = formData.enquiryType === purpose;
                        return (
                          <button
                            key={purpose}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            className={`purpose-chip ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => setFormData((prev) => ({ ...prev, enquiryType: purpose }))}
                          >
                            {purpose}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 02. Patient Details */}
                  <div className="form-section-group">
                    <div className="form-step-label">
                      <span className="form-step-num">02</span>
                      <span>Your Contact Details</span>
                    </div>
                    <div className="form-grid-2">
                      <div className="form-group">
                        <label>Full Name *</label>
                        <div className="input-icon-wrap">
                          <User size={16} className="input-field-icon" />
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Phone Number *</label>
                        <div className="input-icon-wrap">
                          <Phone size={16} className="input-field-icon" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="+91 9XXXX XXXXX"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label>Email Address</label>
                        <div className="input-icon-wrap">
                          <Mail size={16} className="input-field-icon" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <div className="date-label-row">
                          <label>Preferred Date</label>
                          <div className="date-quick-chips">
                            <button
                              type="button"
                              className={`date-quick-btn ${formData.date === getOffsetIsoDate(0) ? 'is-active' : ''}`}
                              onClick={() => setFormData((prev) => ({ ...prev, date: getOffsetIsoDate(0) }))}
                            >
                              Today
                            </button>
                            <button
                              type="button"
                              className={`date-quick-btn ${formData.date === getOffsetIsoDate(1) ? 'is-active' : ''}`}
                              onClick={() => setFormData((prev) => ({ ...prev, date: getOffsetIsoDate(1) }))}
                            >
                              Tomorrow
                            </button>
                          </div>
                        </div>
                        <div className="input-icon-wrap">
                          <Calendar size={16} className="input-field-icon" />
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            min={getOffsetIsoDate(0)}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 03. Message */}
                  <div className="form-section-group">
                    <div className="form-step-label">
                      <span className="form-step-num">03</span>
                      <span>Your Message *</span>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <div className="input-icon-wrap is-textarea">
                        <MessageSquare size={16} className="input-field-icon" />
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          placeholder="Share symptoms, doctor preference, or any question..."
                          rows="3"
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="btn-contact-submit">
                    <MessageCircle size={18} />
                    <span>Send Enquiry via WhatsApp</span>
                    <ArrowRight size={17} />
                  </button>
                </form>
              )}
            </div>

            <div className="location-details-container">
              <div className="location-card-main">
                <div className="location-header">
                  <span className="location-pin-badge">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <span className="location-eyebrow">Visit Us</span>
                    <h3>Hospital Address</h3>
                  </div>
                </div>
                <div className="address-body">
                  <p className="address-text">{hospitalInfo.address}</p>
                  <a href={hospitalInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-directions-modern">
                    <Navigation size={16} />
                    <span>Open in Google Maps</span>
                    <ArrowUpRight size={16} />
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

      {/* Modern Split Panel: Timings & Dedicated Enquiry Lines */}
      <section className="contact-directory-section">
        <div className="container">
          <div className="contact-directory-panel">
            <div className="directory-navy-col">
              <div className="directory-col-head">
                <span className="directory-icon-box">
                  <Clock size={20} />
                </span>
                <div>
                  <span className="directory-eyebrow">Visiting Hours</span>
                  <h3>Hospital Timings</h3>
                </div>
              </div>

              <div className="directory-timings-list">
                {hospitalInfo.timings.map((line, i) => (
                  <div key={i} className="directory-timing-item">
                    {line}
                  </div>
                ))}
              </div>

              <div className="directory-emails-block">
                <span className="directory-eyebrow">General Queries &amp; Assistance</span>
                <div className="directory-email-links">
                  {hospitalInfo.emails.map((em) => (
                    <a key={em} href={`mailto:${em}`}>
                      <Mail size={14} />
                      <span>{em}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="directory-emails-block">
                <span className="directory-eyebrow">Follow Us</span>
                <div className="directory-social-row">
                  <a
                    href={hospitalInfo.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="directory-social-pill"
                  >
                    <InstagramIcon size={15} />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={hospitalInfo.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="directory-social-pill"
                  >
                    <FacebookIcon size={15} />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={hospitalInfo.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="directory-social-pill"
                  >
                    <YoutubeIcon size={15} />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="directory-lines-col">
              <div className="directory-col-head is-light">
                <span className="directory-icon-box is-light">
                  <Phone size={20} />
                </span>
                <div>
                  <span className="directory-eyebrow is-light">Department Desks</span>
                  <h3>Dedicated Enquiry Lines</h3>
                </div>
              </div>

              <div className="directory-lines-grid">
                {hospitalInfo.enquiryLines.map((line, i) => (
                  <div key={i} className="directory-line-card">
                    <span className="directory-line-label">{line.label}</span>
                    <div className="directory-line-numbers">
                      {line.numbers.map((num) => (
                        <a key={num.raw} href={`tel:+91${num.raw}`} className="directory-call-pill">
                          <Phone size={13} />
                          <span>{num.display}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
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

      {/* Under-One-Roof Facilities */}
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
