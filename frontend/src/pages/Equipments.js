import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Microscope, Eye, ScanLine, Sparkles, ShieldCheck, Activity } from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import FinalCTA from '../components/home/FinalCTA';
import '../components/emergency/EmergencyLayout.css';

const equipmentCategories = [
  {
    icon: <Sparkles size={28} />,
    title: 'Cataract Surgical Platforms',
    desc: 'Modern phacoemulsification systems and ophthalmic surgical microscopes supporting safe, precise micro-incision cataract surgery.',
  },
  {
    icon: <Eye size={28} />,
    title: 'Refractive Laser Systems (LASIK & PRK)',
    desc: 'Advanced laser vision correction platforms delivering accurate corneal reshaping for LASIK and PRK procedures.',
  },
  {
    icon: <ScanLine size={28} />,
    title: 'Vitreoretinal & Diagnostic Imaging',
    desc: 'High-precision retinal imaging and examination systems enabling thorough diabetic eye care and macular evaluations.',
  },
  {
    icon: <Microscope size={28} />,
    title: 'Corneal & Anterior Segment Evaluation',
    desc: 'Slit-lamp biomicroscopy and detailed corneal mapping supporting refractive screening, dry eye, and corneal disease care.',
  },
  {
    icon: <Activity size={28} />,
    title: 'Glaucoma & Visual Field Monitoring',
    desc: 'Accurate intraocular pressure measurement and optic-nerve screening tools for early detection and ongoing glaucoma care.',
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Biometry & Refraction Diagnostics',
    desc: 'Precise eye power and intraocular lens power calculation instruments for customised spectacle, contact lens, and surgical plans.',
  },
];

const Equipments = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Our Equipments - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="emergency-layout">
      <section className="emergency-modern-hero sketch-hero">
        <div className="emergency-hero-container">
          <div className="emergency-hero-text-col">
            <span className="sketch-hero-eyebrow">Modern Eye Tech</span>
            <h1 className="emergency-hero-title">Our Equipments</h1>
            <p className="emergency-hero-subtitle">
              Modern diagnostic and surgical platforms powering precise evaluation and safe cataract, refractive, and vitreoretinal care at {hospitalInfo.name}, Mysuru.
            </p>
            <div className="emergency-hero-ctas">
              <Link to="/contact" className="btn-primary-em" style={{ textDecoration: 'none' }}>
                Book Appointment
              </Link>
              <Link to="/specialities" className="btn-secondary-em" style={{ textDecoration: 'none' }}>
                View Clinical Services
              </Link>
            </div>
          </div>
          <div className="emergency-hero-image-col">
            <div className="sketch-hero-visual">
              <img
                src={process.env.PUBLIC_URL + '/images/sketches/equipments_sketch.png'}
                alt="Ophthalmic Equipments at Sushrutha Eye Hospital"
                className="sketch-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="em-page-section">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Technology & Diagnostics</h4>
            <h2 className="section-title">New-Generation Ophthalmic Platforms</h2>
            <p style={{ maxWidth: '700px', margin: '12px auto 0', color: 'var(--color-text-muted)' }}>
              A detailed inventory of specific equipment models and photographs will be updated directly by the hospital team.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
            }}
          >
            {equipmentCategories.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: '#fff',
                  border: '1px solid var(--color-border)',
                  borderRadius: '16px',
                  padding: '28px',
                  boxShadow: '0 8px 24px rgba(29, 42, 92, 0.06)',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    background: 'var(--color-teal-light, #EEF6FC)',
                    color: 'var(--color-teal)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '10px', color: 'var(--color-navy)' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.65, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
};

export default Equipments;
