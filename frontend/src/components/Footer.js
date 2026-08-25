import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import './Footer.css';
import logo from '../assets/images/logo.png';
import { specialties } from '../data/specialties';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link">
            {/* Using a filter to make the colored logo white since the footer is dark */}
            <img src={logo} alt="Northwest Hospital" className="footer-logo-img" />
          </Link>
          
          <div className="footer-contact-info">
            <p>
              <MapPin size={16} className="footer-icon-inline" />
              <span>#61, 20th Main Rd, Near Metro<br/>Station, 1st Block Rajajinagar,<br/>Bengaluru, Karnataka 560010</span>
            </p>
            <p>
              <Mail size={16} className="footer-icon-inline" />
              <a href="mailto:info@northwesthospitals.com">info@northwesthospitals.com</a>
            </p>
            <p>
              <Phone size={16} className="footer-icon-inline" />
              <a href="tel:+919035515866">+91 9035515866</a>
            </p>
            <p>
              <Phone size={16} className="footer-icon-inline" />
              <a href="tel:+919035515867">+91 9035515867</a>
            </p>
          </div>

          <div className="footer-social">
            <a href="https://www.facebook.com/Northwesthospital" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://www.instagram.com/northwesthospital_/" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>

        <div className="footer-specialities-group">
          <h4 className="footer-heading text-center">Our Specialities</h4>
          <div className="footer-specialities-cols">
            
            <ul className="footer-list">
              {specialties.slice(0, 8).map(spec => (
                <li key={spec.id}><Link to={`/specialities/${spec.slug}`}>{spec.name}</Link></li>
              ))}
            </ul>

            <ul className="footer-list">
              {specialties.slice(8, 18).map(spec => (
                <li key={spec.id}><Link to={`/specialities/${spec.slug}`}>{spec.name}</Link></li>
              ))}
            </ul>

            <ul className="footer-list">
              {specialties.slice(18).map(spec => (
                <li key={spec.id}><Link to={`/specialities/${spec.slug}`}>{spec.name}</Link></li>
              ))}
            </ul>

          </div>
        </div>

        <div className="footer-sidebar">
          <div className="footer-emergency-links">
            <h4 className="footer-heading">24×7 Emergency<br/>Services</h4>
            <ul className="footer-list">
              <li><Link to="/critical-care">Critical Care</Link></li>
              <li><Link to="/radiology">Radiology</Link></li>
              <li><Link to="/pharmacy">Pharmacy</Link></li>
              <li><Link to="/laboratory">Laboratory</Link></li>
              <li><Link to="/ambulance">Ambulance</Link></li>
            </ul>
          </div>

          <div className="footer-quick-links mt-4">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><Link to="/careers">Career</Link></li>
              <li><Link to="/news">News & Events</Link></li>
              <li><Link to="/blogs">Blogs</Link></li>
            </ul>
          </div>
        </div>

      </div>

      <div className="footer-bottom-bar">
        <div className="container footer-bottom-container">
          <p className="copyright-text">&copy; 2026 – Northwest Hospitals All Rights Reserved</p>
          <div className="footer-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span className="separator">|</span>
            <Link to="/terms-of-use">Terms of Use</Link>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="floating-actions">
        <a href="https://wa.me/919035515866" className="float-btn float-whatsapp" aria-label="WhatsApp" target="_blank" rel="noreferrer">
          <MessageCircle size={22} />
        </a>
        <a href="tel:+919035515866" className="float-btn float-phone" aria-label="Call">
          <Phone size={20} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
