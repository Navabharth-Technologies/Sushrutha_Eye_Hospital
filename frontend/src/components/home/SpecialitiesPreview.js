import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { specialties } from '../../data/specialties';
import { eyeServiceIcons, CataractIcon } from '../EyeServiceIcons';
import './SpecialitiesPreview.css';

const SpecialitiesPreview = () => {
  return (
    <section className="specialities-section section-padding bg-light">
      <div className="container">
        <div className="specialities-header">
          <div className="header-content">
            <h4 className="section-subtitle">Clinical Services</h4>
            <h2 className="section-title">Comprehensive Eye Care Across Every Subspecialty</h2>
            <p className="section-desc">
              From routine eye examinations to complex surgeries, precise diagnosis and personalised treatment under one roof.
            </p>
          </div>
          <Link to="/contact" className="btn btn-outline-navy hidden-mobile">
            Book Appointment
          </Link>
        </div>

        <div className="specialities-image-grid mt-5">
          {specialties.map((spec) => (
            <Link to={`/specialities/${spec.slug}`} key={spec.id} className="speciality-image-card">
              <div className="speciality-img-wrapper">
                <img
                  src={process.env.PUBLIC_URL + spec.image}
                  alt={spec.name}
                  className="speciality-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.background = 'linear-gradient(135deg, #1D2A5C, #169DD8)';
                  }}
                />
                <div className="speciality-img-overlay"></div>
              </div>
              <div className="speciality-card-content">
                <div className="speciality-icon-badge">
                  {eyeServiceIcons[spec.slug] || <CataractIcon size={24} />}
                </div>
                <h3 className="speciality-card-title">{spec.name}</h3>
                <p className="speciality-card-desc">{spec.shortDesc}</p>
                <span className="speciality-card-link">
                  Learn More <ArrowRight size={16} className="link-arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-5 mobile-only-block">
          <Link to="/specialities" className="btn btn-outline-navy">View All Services</Link>
        </div>
      </div>
    </section>
  );
};

export default SpecialitiesPreview;
