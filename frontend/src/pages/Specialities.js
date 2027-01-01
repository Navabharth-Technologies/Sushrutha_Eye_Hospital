import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { specialties, supportiveServices } from '../data/specialties';
import { hospitalInfo } from '../data/hospitalInfo';
import { eyeServiceIcons, CataractIcon } from '../components/EyeServiceIcons';
import FinalCTA from '../components/home/FinalCTA';
import '../components/home/SpecialitiesPreview.css';
import '../components/home/SurgicalSpecialities.css';

const Specialities = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Our Services - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="specialities-page">
      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Clinical Services</h4>
            <h1 className="section-title">Our Ophthalmology Specialities</h1>
            <p style={{ maxWidth: '700px', margin: '12px auto 0', color: 'var(--color-text-muted)' }}>
              Comprehensive eye care under one roof at {hospitalInfo.name}, Mysuru — trusted since {hospitalInfo.established}.
            </p>
          </div>

          <div className="specialities-bento-grid">
            {specialties.map((spec, idx) => (
              <Link to={`/specialities/${spec.slug}`} key={spec.id} className="speciality-tile">
                <img
                  src={process.env.PUBLIC_URL + spec.image}
                  alt={spec.name}
                  className="speciality-tile-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.opacity = '0';
                  }}
                />
                <span className="speciality-tile-accent" aria-hidden="true" />
                <div className="speciality-tile-scrim" aria-hidden="true" />
                <div className="speciality-tile-top">
                  <span className="speciality-tile-icon">
                    {eyeServiceIcons[spec.slug] || <CataractIcon size={22} />}
                  </span>
                  <span className="speciality-tile-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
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
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Under One Roof</h4>
            <h2 className="section-title">Supportive Services &amp; Equipments</h2>
          </div>

          <div className="facility-grid-top" style={{ maxWidth: '1080px', margin: '0 auto' }}>
            {supportiveServices.map((srv) => (
              <Link to={srv.path} key={srv.slug} className="facility-sketch-card">
                <div className="facility-sketch-art-wrap">
                  <img src={process.env.PUBLIC_URL + srv.image} alt={srv.name} className="facility-sketch-art" />
                </div>
                <div className="facility-sketch-body">
                  <h3 className="facility-sketch-title">{srv.name}</h3>
                  <p className="facility-sketch-desc">{srv.shortDesc}</p>
                  <span className="facility-sketch-link">
                    Explore <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="facility-grid-bottom" style={{ marginTop: '28px' }}>
            <Link to="/equipments" className="facility-sketch-card">
              <div className="facility-sketch-art-wrap">
                <img src={process.env.PUBLIC_URL + '/images/sketches/equipments_sketch.png'} alt="Our Equipments" className="facility-sketch-art" />
              </div>
              <div className="facility-sketch-body">
                <h3 className="facility-sketch-title">Our Equipments</h3>
                <p className="facility-sketch-desc">Modern ophthalmic diagnostic and surgical platforms.</p>
                <span className="facility-sketch-link">
                  Explore <ArrowRight size={15} />
                </span>
              </div>
            </Link>
            <Link to="/insurance" className="facility-sketch-card">
              <div className="facility-sketch-art-wrap">
                <img src={process.env.PUBLIC_URL + '/images/sketches/insurance_sketch.png'} alt="Insurance & Cashless" className="facility-sketch-art" />
              </div>
              <div className="facility-sketch-body">
                <h3 className="facility-sketch-title">Insurance &amp; Cashless</h3>
                <p className="facility-sketch-desc">Company packages and medical insurance facilities with dedicated desk support.</p>
                <span className="facility-sketch-link">
                  Explore <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
};

export default Specialities;
