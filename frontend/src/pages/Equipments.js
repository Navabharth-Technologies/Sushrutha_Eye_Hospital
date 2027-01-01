import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import { diagnosticEquipmentGroups, therapeuticEquipmentGroups } from '../data/equipmentsData';
import FinalCTA from '../components/home/FinalCTA';
import '../components/emergency/EmergencyLayout.css';
import './EquipmentShowcase.css';

const diagCount = diagnosticEquipmentGroups.reduce((acc, g) => acc + g.items.length, 0);
const therCount = therapeuticEquipmentGroups.reduce((acc, g) => acc + g.items.length, 0);

const Equipments = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Our Equipments - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="eq-showcase-page">
      <section className="emergency-modern-hero">
        <div className="emergency-hero-container">
          <div className="emergency-hero-text-col">
            <span className="sketch-hero-eyebrow">Modern Eye Tech</span>
            <h1 className="emergency-hero-title">Our Equipments</h1>
            <p className="emergency-hero-subtitle">
              Explore our complete range of diagnostic and surgical ophthalmic platforms across cataract, refractive, cornea, glaucoma, and vitreoretinal care at {hospitalInfo.name}, Mysuru.
            </p>
            <div className="emergency-hero-ctas">
              <Link to="/equipments/diagnostic" className="btn-primary-em" style={{ textDecoration: 'none' }}>
                Diagnostic Systems
              </Link>
              <Link to="/equipments/therapeutic" className="btn-secondary-em" style={{ textDecoration: 'none' }}>
                Therapeutic &amp; Surgical
              </Link>
            </div>
          </div>
          <div className="emergency-hero-image-col">
            <div className="emergency-hero-image-wrapper">
              <img
                src={process.env.PUBLIC_URL + '/images/banners/facility_equipments.png'}
                alt="Ophthalmic Equipments at Sushrutha Eye Hospital"
                className="emergency-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="eq-hub-grid">
            <Link to="/equipments/diagnostic" className="eq-hub-card">
              <div className="eq-hub-img-wrap">
                <img
                  src={process.env.PUBLIC_URL + '/images/equipments/real/zeiss-iol-master-700.jpg'}
                  alt="Diagnostic Ophthalmic Systems"
                />
              </div>
              <div className="eq-hub-body">
                <span className="eq-hub-tag">{diagCount} Diagnostic Platforms</span>
                <h2 className="eq-hub-title">Diagnostic Equipments</h2>
                <p className="eq-hub-desc">
                  Optical biometry, corneal topography, visual field perimetry, specular microscopy, OCT, fundus imaging, and A/B-scan ultrasound.
                </p>
                <span className="eq-hub-cta">
                  Explore Diagnostic <ArrowRight size={17} />
                </span>
              </div>
            </Link>

            <Link to="/equipments/therapeutic" className="eq-hub-card">
              <div className="eq-hub-img-wrap">
                <img
                  src={process.env.PUBLIC_URL + '/images/equipments/real/alcon-centurion.jpg'}
                  alt="Therapeutic and Surgical Systems"
                />
              </div>
              <div className="eq-hub-body">
                <span className="eq-hub-tag">{therCount} Surgical Platforms</span>
                <h2 className="eq-hub-title">Therapeutic &amp; Surgical</h2>
                <p className="eq-hub-desc">
                  Advanced phacoemulsification consoles, high-precision operating microscopes, excimer laser, vitrectomy systems, and C3R UV-A cross-linking.
                </p>
                <span className="eq-hub-cta">
                  Explore Therapeutic <ArrowRight size={17} />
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

export default Equipments;
