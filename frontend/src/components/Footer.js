import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './SocialIcons';
import './Footer.css';
import logo from '../assets/images/SEHLogo.png';
import { specialties, supportiveServices } from '../data/specialties';
import { hospitalInfo } from '../data/hospitalInfo';

const columnVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: custom * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-accent-line" aria-hidden="true" />
      <div className="container footer-container">

        <motion.div
          className="footer-brand"
          variants={columnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0}
        >
          <Link to="/" className="footer-logo-link">
            <img src={logo} alt={hospitalInfo.name} className="footer-logo-img" />
          </Link>

          <p style={{ fontSize: '0.88rem', opacity: 0.85, margin: 0, lineHeight: 1.5 }}>
            <em>{hospitalInfo.tagline}</em><br />
            {hospitalInfo.subTagline}
          </p>

          <div className="footer-contact-info">
            <p>
              <MapPin size={16} className="footer-icon-inline" />
              <a href={hospitalInfo.mapsUrl} target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>
                {hospitalInfo.addressLines.map((line, i) => (
                  <React.Fragment key={i}>{line}{i < hospitalInfo.addressLines.length - 1 && <br />}</React.Fragment>
                ))}
              </a>
            </p>
            <p>
              <Mail size={16} className="footer-icon-inline" />
              <a href={`mailto:${hospitalInfo.email}`}>{hospitalInfo.email}</a>
            </p>
            <p>
              <Phone size={16} className="footer-icon-inline" />
              <a href={`tel:+91${hospitalInfo.phonePrimary}`}>{hospitalInfo.phonePrimaryDisplay}</a>
            </p>
            <p>
              <Phone size={16} className="footer-icon-inline" />
              <a href={`tel:+91${hospitalInfo.phoneSecondary}`}>{hospitalInfo.phoneSecondaryDisplay}</a>
            </p>
            <p>
              <Clock size={16} className="footer-icon-inline" />
              <span>
                {hospitalInfo.timings.map((t, i) => (
                  <React.Fragment key={i}>{t}{i < hospitalInfo.timings.length - 1 && <br />}</React.Fragment>
                ))}
              </span>
            </p>
          </div>

          <div className="footer-social" aria-label="Social Media">
            <a
              href={hospitalInfo.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon social-ig"
              aria-label="Sushrutha Eye Hospital on Instagram"
              title="Instagram"
            >
              <InstagramIcon size={16} />
            </a>
            <a
              href={hospitalInfo.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon social-fb"
              aria-label="Sushrutha Eye Hospital on Facebook"
              title="Facebook"
            >
              <FacebookIcon size={16} />
            </a>
            <a
              href={hospitalInfo.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon social-yt"
              aria-label="Sushrutha Eye Hospital on YouTube"
              title="YouTube"
            >
              <YoutubeIcon size={16} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="footer-specialities-group"
          variants={columnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={1}
        >
          <h4 className="footer-heading text-center">Clinical Services</h4>
          <div className="footer-specialities-cols">
            <ul className="footer-list">
              {specialties.slice(0, 5).map(spec => (
                <li key={spec.id}><Link to={`/specialities/${spec.slug}`}>{spec.name}</Link></li>
              ))}
            </ul>
            <ul className="footer-list">
              {specialties.slice(5).map(spec => (
                <li key={spec.id}><Link to={`/specialities/${spec.slug}`}>{spec.name}</Link></li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          className="footer-sidebar"
          variants={columnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={2}
        >
          <div className="footer-emergency-links">
            <h4 className="footer-heading">Supportive Services</h4>
            <ul className="footer-list">
              {supportiveServices.map(srv => (
                <li key={srv.slug}><Link to={srv.path}>{srv.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-quick-links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/equipments">Our Equipments</Link></li>
              <li><Link to="/doctors">Our Doctors</Link></li>
              <li><Link to="/insurance">Insurance &amp; Cashless</Link></li>
              <li><Link to="/blogs">Blog</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </motion.div>

      </div>

      <motion.div
        className="footer-bottom-bar"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        <div className="container footer-bottom-container">
          <p className="copyright-text">&copy; 2026 – {hospitalInfo.name}, Mysuru. All Rights Reserved.</p>
          <div className="footer-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span className="separator">|</span>
            <Link to="/terms-of-use">Terms of Use</Link>
          </div>
        </div>
      </motion.div>

      {/* Floating Action Buttons */}
      <div className="floating-actions">
        <a href={hospitalInfo.whatsappUrl} className="float-btn float-whatsapp" aria-label="WhatsApp" target="_blank" rel="noreferrer">
          <MessageCircle size={22} />
        </a>
        <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="float-btn float-phone" aria-label="Call">
          <Phone size={20} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
