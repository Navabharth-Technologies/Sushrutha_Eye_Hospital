import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import { diagnosticEquipmentGroups } from '../data/equipmentsData';
import EquipmentCatalogSection from '../components/EquipmentCatalogSection';
import FinalCTA from '../components/home/FinalCTA';
import '../components/emergency/EmergencyLayout.css';
import './EquipmentShowcase.css';

const totalDevices = diagnosticEquipmentGroups.reduce((acc, g) => acc + g.items.length, 0);

const DiagnosticEquipments = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Diagnostic Equipments - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="eq-showcase-page">
      {/* Modern Image-Free Architectural Hero */}
      <section className="eq-modern-hero">
        <div className="eq-hero-grid-bg" aria-hidden="true" />
        <div className="eq-hero-orb eq-hero-orb-1" aria-hidden="true" />
        <div className="eq-hero-orb eq-hero-orb-2" aria-hidden="true" />

        <div className="container eq-hero-inner">
          <div className="eq-hero-copy">
            <span className="eq-hero-eyebrow">
              <span className="eq-hero-dot" />
              Our Equipments &bull; Diagnostic
            </span>
            <h1 className="eq-hero-title">
              Diagnostic <span>Equipments</span>
            </h1>
            <p className="eq-hero-subtitle">
              Precision optical biometry, corneal tomography, visual field perimetry, and retinal OCT imaging powering accurate diagnosis across every subspecialty at {hospitalInfo.name}, Mysuru.
            </p>
            <div className="eq-hero-actions">
              <Link to="/contact" className="eq-hero-btn-primary">
                Book Appointment <ArrowRight size={16} />
              </Link>
              <Link to="/equipments/therapeutic" className="eq-hero-btn-ghost">
                Therapeutic Systems
              </Link>
            </div>
          </div>

          {/* Right Live Department & Metric Matrix (Zero Image) */}
          <motion.div
            className="eq-hero-matrix"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eq-metric-tile">
              <span className="eq-metric-value">{String(totalDevices).padStart(2, '0')}</span>
              <span className="eq-metric-label">Diagnostic Systems</span>
            </div>
            <div className="eq-metric-tile">
              <span className="eq-metric-value">{String(diagnosticEquipmentGroups.length).padStart(2, '0')}</span>
              <span className="eq-metric-label">Subspecialties</span>
            </div>
            <div className="eq-metric-tile eq-metric-wide">
              <span className="eq-metric-label">Global Technology Partners</span>
              <div className="eq-partner-tags">
                <span>ZEISS</span>
                <span>TOPCON</span>
                <span>OCULUS</span>
                <span>CSO</span>
                <span>APPASAMY</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Switcher Bar */}
      <div className="eq-switcher-bar">
        <div className="container eq-switcher-inner">
          <div className="eq-switcher-pills">
            <Link to="/equipments/diagnostic" className="eq-switcher-pill is-active">
              Diagnostic Systems
            </Link>
            <Link to="/equipments/therapeutic" className="eq-switcher-pill">
              Therapeutic &amp; Surgical
            </Link>
          </div>
          <span className="eq-switcher-meta">
            <strong>{diagnosticEquipmentGroups.length}</strong> Departments &bull;{' '}
            <strong>{totalDevices}</strong> Platforms
          </span>
        </div>
      </div>

      {/* Department Filter & Modern Split Equipment Cards */}
      <EquipmentCatalogSection
        groups={diagnosticEquipmentGroups}
        allLabel="All Departments"
      />

      <FinalCTA />
    </div>
  );
};

export default DiagnosticEquipments;
