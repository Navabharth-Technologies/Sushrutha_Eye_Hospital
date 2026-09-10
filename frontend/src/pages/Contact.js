import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight, Clock, ShieldAlert, CheckCircle, Navigation, Stethoscope } from 'lucide-react';
import { specialties } from '../data/specialties';
import AppointmentModal from '../components/AppointmentModal';
import './Contact.css';

const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    enquiryType: '',
    date: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.enquiryType === 'Doctor appointments') {
      setIsAppointmentModalOpen(true);
    } else {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        enquiryType: '',
        date: '',
        message: ''
      });
    }
  };

  const emergencyServices = [
    { name: 'Critical Care', icon: <ShieldAlert size={24} /> },
    { name: 'Radiology', icon: <Stethoscope size={24} /> },
    { name: 'Pharmacy', icon: <Clock size={24} /> },
    { name: 'Laboratory', icon: <Stethoscope size={24} /> },
    { name: 'Ambulance', icon: <Phone size={24} /> }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <div className="contact-hero-text">
            <h1 className="contact-title" style={{ animation: 'fadeInUp 0.6s ease forwards' }}>Contact Us</h1>
            <h2 className="contact-subtitle" style={{ animation: 'fadeInUp 0.6s ease 0.2s forwards', opacity: 0 }}>
              Emergency or Consultation? We're Here
            </h2>
            <p className="contact-desc" style={{ animation: 'fadeInUp 0.6s ease 0.4s forwards', opacity: 0 }}>
              Need medical help, an urgent consultation, or emergency support? Northwest Hospital in Rajajinagar, Bengaluru, is here to assist you with timely care and expert guidance. Our team is available 24×7 to help you reach the right department, book appointment, or access emergency services quickly.
            </p>
            <p className="contact-desc" style={{ animation: 'fadeInUp 0.6s ease 0.6s forwards', opacity: 0 }}>
              Whether you are visiting for a routine check-up, specialist consultation, surgery-related care, or trauma and accident emergencies, we ensure a smooth and supportive experience from the moment you contact us.
            </p>
          </div>
          <div className="contact-hero-image" style={{ animation: 'fadeIn 1s ease 0.8s forwards', opacity: 0 }}>
            <img src={process.env.PUBLIC_URL + "/images/contact_hero.jpg"} alt="Northwest Hospital Reception" />
          </div>
        </div>
      </section>

      {/* Emergency Action Bar */}
      <section className="contact-emergency-bar">
        <div className="container">
          <div className="emergency-bar-content">
            <div className="emergency-indicator">
              <span className="pulsing-dot"></span>
              <h3>Need Immediate Help?</h3>
            </div>
            <div className="emergency-numbers-wrapper">
              <a href="tel:+919035515866" className="emergency-number-large">
                <Phone size={20} />
                <div>
                  <span className="emergency-label">24/7 Emergency Call</span>
                  <strong>+91 9035515866</strong>
                </div>
              </a>
              <div className="emergency-divider"></div>
              <a href="tel:+919035515867" className="emergency-number-large">
                <Phone size={20} />
                <div>
                  <span className="emergency-label">24/7 Emergency Call</span>
                  <strong>+91 9035515867</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Quick Contact Cards */}
      <section className="contact-quick-cards-premium">
        <div className="container">
          <div className="quick-cards-grid">
            <a href="tel:+919035515866" className="quick-card emergency-card">
              <div className="quick-icon-wrapper red">
                <ShieldAlert size={22} />
              </div>
              <h4>24×7 Emergency</h4>
              <p>Call Now</p>
            </a>
            
            <a href="tel:+919035515866" className="quick-card">
              <div className="quick-icon-wrapper">
                <Phone size={22} />
              </div>
              <h4>Phone</h4>
              <p>+91 9035515866</p>
            </a>
            
            <a href="mailto:info@northwesthospitals.com" className="quick-card">
              <div className="quick-icon-wrapper">
                <Mail size={22} />
              </div>
              <h4>Email Us</h4>
              <p>info@northwesthospitals.com</p>
            </a>
            
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Northwest+Hospital+Rajajinagar+Bengaluru" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="quick-card location-card"
            >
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
            
            {/* Left: Contact Form */}
            <div className="contact-form-container">
              <div className="form-header">
                <h3>Have any Question?</h3>
                <p>Send us a message or request an appointment.</p>
              </div>
              
              {isSubmitted ? (
                <div className="form-success-state">
                  <CheckCircle size={48} className="success-icon" />
                  <h4>Thank You</h4>
                  <p>Your request has been received.</p>
                  <p>Northwest Hospital will assist you with the next steps.</p>
                </div>
              ) : (
                <form className="dynamic-contact-form" onSubmit={handleSubmit}>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required 
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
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
                  
                  <div className="form-group">
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Enquiry Type *</label>
                      <select 
                        name="enquiryType" 
                        value={formData.enquiryType}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled hidden>Select Purpose...</option>
                        <option value="Doctor appointments">Doctor appointments</option>
                        <option value="Emergency care support">Emergency care support</option>
                        <option value="Health check-up inquiries">Health check-up inquiries</option>
                        <option value="Insurance & billing assistance">Insurance & billing assistance</option>
                        <option value="General information about our services">General information about our services</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label>Preferred Date</label>
                      <input 
                        type="date" 
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  
                  {formData.enquiryType === 'Emergency care support' && (
                    <div className="emergency-form-alert">
                      <ShieldAlert size={20} />
                      <div>
                        <strong>For immediate medical emergencies, please call our 24×7 Emergency numbers.</strong>
                        <p>+91 9035515866 | +91 9035515867</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="form-group">
                    <label>Message *</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="How can we help you?"
                      rows="4"
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary btn-submit">
                    <span>{formData.enquiryType === 'Doctor appointments' ? 'Book Appointment' : 'Send Enquiry'}</span>
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </div>
            
            {/* Right: Location Details */}
            <div className="location-details-container">
              <div className="location-card-main">
                <div className="location-header">
                  <MapPin size={24} className="text-teal" />
                  <h3>Our Address</h3>
                </div>
                <div className="address-body">
                  <p className="address-text">
                    #61, 20th Main Rd, Near Metro Station, 1st Block Rajajinagar, Bengaluru, Karnataka 560010
                  </p>
                  
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Northwest+Hospital+Rajajinagar+Bengaluru" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-premium-action btn-directions"
                  >
                    <Navigation size={18} /> Get Directions
                  </a>
                </div>
              </div>
              
              <div className="map-visual-wrapper">
                <iframe 
                  title="Northwest Hospital Location"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  loading="lazy" 
                  allowFullScreen 
                  src="https://maps.google.com/maps?q=Northwest%20Hospital%20Rajajinagar%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
                ></iframe>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Specialities Access (Marquee) */}
      <section className="contact-specialities section-padding bg-light">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="section-title">Explore Our Specialities</h2>
            <p className="section-subtitle">Comprehensive healthcare services under one roof.</p>
          </div>
        </div>
          
        <div className="marquee-container">
          <div className="marquee-track left">
            {[...specialties, ...specialties].map((spec, index) => (
              <Link 
                key={`left-${spec.id}-${index}`} 
                to={`/specialities/${spec.id}`} 
                className="speciality-pill"
              >
                {spec.name}
              </Link>
            ))}
          </div>
          
          <div className="marquee-track right">
            {[...specialties.slice().reverse(), ...specialties.slice().reverse()].map((spec, index) => (
              <Link 
                key={`right-${spec.id}-${index}`} 
                to={`/specialities/${spec.id}`} 
                className="speciality-pill"
              >
                {spec.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 24x7 Emergency Services */}
      <section className="contact-emergency-services section-padding">
        <div className="container text-center">
          <h2 className="section-title mb-5">24×7 Emergency Services</h2>
          <div className="emergency-services-grid">
            {emergencyServices.map((service, index) => (
              <div key={index} className="emergency-service-item">
                <div className="service-icon">
                  {service.icon}
                </div>
                <h4>{service.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </div>
  );
};

export default Contact;
