import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Stethoscope, Baby, Brain, Activity, Droplets, Target, Sparkles } from 'lucide-react';
import './SpecialitiesPreview.css';

const featuredSpecialities = [
  {
    id: 'general-medicine',
    name: 'General Medicine',
    description: 'Comprehensive care for adult diseases and preventive health.',
    image: '/images/specialities/gen_med.png',
    icon: <Stethoscope size={22} />
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics',
    description: 'Specialized medical care for infants, children, and adolescents.',
    image: '/images/specialities/paediatrics.png',
    icon: <Baby size={22} />
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Diagnosis and treatment of nervous system disorders.',
    image: '/images/specialities/neuro.png',
    icon: <Brain size={22} />
  },
  {
    id: 'medical-oncology',
    name: 'Medical Oncology',
    description: 'Advanced diagnostic and treatment plans for various cancers.',
    image: '/images/specialities/oncology.png',
    icon: <Target size={22} />
  },
  {
    id: 'nephrology',
    name: 'Nephrology',
    description: 'Expert care for kidney diseases and hypertension.',
    image: '/images/specialities/nephrology.png',
    icon: <Activity size={22} />
  },
  {
    id: 'endocrinology',
    name: 'Endocrinology',
    description: 'Treatment of hormone imbalances and metabolic disorders.',
    image: '/images/specialities/endocrinology_new.jpg',
    icon: <Activity size={22} />
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    description: 'Clinical and aesthetic care for skin, hair, and nails.',
    image: '/images/specialities/dermatology_preview.jpg',
    icon: <Sparkles size={22} />
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    description: 'Comprehensive digestive system and liver care.',
    image: '/images/specialities/gastroenterology_preview.jpg',
    icon: <Activity size={22} />
  }
];

const SpecialitiesPreview = ({ onBookAppointment }) => {
  return (
    <section className="specialities-section section-padding bg-light">
      <div className="container">
        <div className="specialities-header">
          <div className="header-content">
            <h4 className="section-subtitle">DEPARTMENTS & SPECIALITIES</h4>
            <h2 className="section-title">Comprehensive Care Across Every Major Medical Specialty</h2>
            <p className="section-desc">Expert doctors, advanced technology, and coordinated care across medical, surgical, and critical care departments.</p>
          </div>
          <button onClick={onBookAppointment} className="btn btn-outline-navy hidden-mobile" style={{ cursor: 'pointer', border: '1px solid var(--color-navy)', background: 'transparent' }}>
            Book Appointment
          </button>
        </div>

        <div className="specialities-image-grid mt-5">
          {featuredSpecialities.map(spec => (
            <Link to={`/specialities/${spec.id}`} key={spec.id} className="speciality-image-card">
              <div className="speciality-img-wrapper">
                <img src={process.env.PUBLIC_URL + spec.image} alt={spec.name} className="speciality-img" />
                <div className="speciality-img-overlay"></div>
              </div>
              <div className="speciality-card-content">
                <div className="speciality-icon-badge">
                  {spec.icon}
                </div>
                <h3 className="speciality-card-title">{spec.name}</h3>
                <p className="speciality-card-desc">{spec.description}</p>
                <span className="speciality-card-link">
                  Learn More <ArrowRight size={16} className="link-arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-5 mobile-only-block">
          <Link to="/specialities" className="btn btn-outline-navy">View All Specialities</Link>
        </div>
      </div>
    </section>
  );
};

export default SpecialitiesPreview;
