import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { specialties } from '../../data/specialties';
import { eyeServiceIcons, CataractIcon } from '../EyeServiceIcons';
import './SpecialitiesPreview.css';

const tileVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: (idx % 3) * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const SpecialitiesPreview = () => {
  return (
    <section className="specialities-section section-padding">
      <div className="container">
        <div className="specialities-header">
          <div className="header-content">
            <h4 className="section-subtitle">Clinical Services</h4>
            <h2 className="section-title">Comprehensive Eye Care Across Every Subspecialty</h2>
            <p className="section-desc">
              From routine eye examinations to complex surgeries, precise diagnosis and personalised treatment under one roof.
            </p>
          </div>
          <Link to="/contact" className="btn btn-outline-navy hidden-mobile spec-header-btn">
            Book Appointment <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="specialities-bento-grid">
          {specialties.map((spec, idx) => (
            <motion.div
              key={spec.id}
              variants={tileVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              custom={idx}
              className="speciality-tile-wrap"
            >
              <Link to={`/specialities/${spec.slug}`} className="speciality-tile">
                <img
                  src={process.env.PUBLIC_URL + spec.image}
                  alt={spec.name}
                  className="speciality-tile-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.opacity = '0';
                  }}
                />

                {/* Top Golden Accent Bar on Hover */}
                <span className="speciality-tile-accent" aria-hidden="true" />

                {/* Cinematic Midnight-Navy Gradient Scrim */}
                <div className="speciality-tile-scrim" aria-hidden="true" />

                {/* Top Floating Row: Frosted Icon + Minimal Index */}
                <div className="speciality-tile-top">
                  <span className="speciality-tile-icon">
                    {eyeServiceIcons[spec.slug] || <CataractIcon size={22} />}
                  </span>
                  <span className="speciality-tile-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Bottom Editorial Content */}
                <div className="speciality-tile-bottom">
                  <div className="speciality-tile-text">
                    <h3 className="speciality-tile-title">{spec.name}</h3>
                    <div className="speciality-tile-desc-wrap">
                      <p className="speciality-tile-desc">{spec.shortDesc}</p>
                    </div>
                  </div>
                  <span className="speciality-tile-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={2.2} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-5 mobile-only-block">
          <Link to="/specialities" className="btn btn-outline-navy">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SpecialitiesPreview;
