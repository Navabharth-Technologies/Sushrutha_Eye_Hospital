import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './VisualReferenceSection.css';

const cataractTabs = [
  { id: 'symptoms', label: 'Symptoms of Cataract' },
  { id: 'types', label: 'Types of Cataract' },
  { id: 'lenses', label: 'Types of Lenses' },
];

const cataractSymptoms = [
  {
    title: 'Blurred, cloudy or dim vision',
    filterClass: 'vref-sim-blur',
  },
  {
    title: 'Increased glare or difficulty with bright lights',
    filterClass: 'vref-sim-glare',
  },
  {
    title: 'Colors appearing faded or yellowish',
    filterClass: 'vref-sim-faded',
  },
  {
    title: 'Double vision in one eye',
    filterClass: 'vref-sim-double',
  },
];

const cataractTypes = [
  {
    id: 'nuclear',
    title: 'Nuclear Cataract',
    desc: 'Natural lens centre hardens, causing gradual yellowing and blurring.',
    image: '/images/references/cataract_nuclear_v3.jpg',
    contain: true,
  },
  {
    id: 'cortical',
    title: 'Cortical Cataract',
    desc: 'Spoke-like opacities form around lens edges affecting clarity.',
    image: '/images/references/cataract_cortical_v3.jpg',
    contain: true,
  },
  {
    id: 'psc',
    title: 'Posterior Subcapsular Cataract',
    desc: 'Clouding at the back of the lens, reducing near and bright-light vision.',
    image: '/images/references/cataract_psc_v3.jpg',
    contain: true,
  },
  {
    id: 'congenital',
    title: 'Congenital Cataract',
    desc: 'Present from birth or developing in early childhood due to genetic or developmental factors.',
    image: '/images/references/cataract_congenital_v3.jpg',
    contain: true,
  },
  {
    id: 'traumatic',
    title: 'Traumatic Cataract',
    desc: 'Develops following a blunt or penetrating eye injury that clouds the natural lens.',
    image: '/images/references/cataract_traumatic_v3.jpg',
    contain: true,
  },
  {
    id: 'secondary',
    title: 'Secondary Cataract',
    desc: 'Forms due to medical conditions such as diabetes, prolonged steroid use, or prior eye surgery.',
    image: '/images/references/cataract_secondary_v3.jpg',
    contain: true,
  },
];

const iolTypes = [
  {
    id: 'monofocal',
    title: 'Monofocal Lens',
    desc: 'A standard lens that improves clear distance vision. Reading glasses may still be needed for near tasks.',
    image: '/images/references/iol_monofocal.jpg',
  },
  {
    id: 'toric',
    title: 'Astigmatism-Correcting / Toric Lens',
    desc: 'Corrects corneal astigmatism alongside cataract removal for sharper, clearer distance vision.',
    image: '/images/references/iol_toric.jpg',
  },
  {
    id: 'multifocal',
    title: 'Multifocal Lens',
    desc: 'Designed with multiple focal zones to reduce dependence on glasses for both distance and near vision.',
    image: '/images/references/iol_multifocal.jpg',
  },
  {
    id: 'trifocal',
    title: 'Trifocal Lens',
    desc: 'Provides seamless visual clarity across three focal ranges—near, intermediate, and distance.',
    image: '/images/references/iol_multifocal.jpg',
  },
  {
    id: 'edof',
    title: 'Extended Depth of Focus (EDOF) Lenses',
    desc: 'Provides a smooth, continuous range of intermediate-to-distance vision with reduced night halos.',
    image: '/images/references/iol_edof.jpg',
  },
];

const refractiveTabs = [
  { id: 'errors', label: 'Types of Refractive Errors' },
  { id: 'procedures', label: 'Types of Refractive Surgeries' },
];

const refractiveErrors = [
  {
    id: 'myopia',
    title: 'Myopia (Nearsightedness)',
    desc: 'Light rays focus in front of the retina, making distant objects appear blurred while near objects stay clear.',
    effectClass: 'vref-err-myopia',
  },
  {
    id: 'hyperopia',
    title: 'Hyperopia (Farsightedness)',
    desc: 'Light rays focus behind the retina, making close-up objects and reading appear blurred.',
    effectClass: 'vref-err-hyperopia',
  },
  {
    id: 'astigmatism',
    title: 'Astigmatism',
    desc: 'Irregular corneal curvature bends light unevenly, causing blurred or distorted vision at all distances.',
    effectClass: 'vref-err-astigmatism',
  },
];

const refractiveProcedures = [
  {
    id: 'transprk',
    title: 'TransPRK (No-Touch Laser)',
    desc: 'Gentle, flap-free, single-step surface laser vision correction with no blade touching the eye—ideal for active lifestyles and thinner corneas.',
    image: '/images/references/refractive_transprk.jpg',
  },
  {
    id: 'lasikxtra',
    title: 'LASIK Xtra Strengthening',
    desc: 'Combines precision excimer laser vision correction with vitamin B2 (riboflavin) drops and gentle UV light to reinforce corneal stability.',
    image: '/images/references/refractive_lasikxtra.jpg',
  },
  {
    id: 'phakic-iol',
    title: 'Phakic IOL (ICL / IPCL)',
    desc: 'An ultra-thin foldable lens placed gently behind the iris while keeping your natural lens untouched—ideal for very high powers or thin corneas.',
    image: '/images/references/refractive_phakic_iol.jpg',
    contain: true,
  },
  {
    id: 'sirius',
    title: 'SIRIUS+ Corneal Scanning',
    desc: 'Non-contact 3D front-and-back corneal mapping and thickness screening to select the safest procedure for your eyes.',
    image: '/images/references/refractive_sirius.jpg',
  },
];

const retinaTreatments = [
  {
    id: 'injection',
    title: 'Intravitreal Injections',
    desc: 'Anti-VEGF or steroid medications delivered gently into the eye to reduce abnormal vessel growth, leakage, and swelling.',
    image: '/images/references/retina_injection.jpg',
  },
  {
    id: 'laser',
    title: 'Laser Therapy (Photocoagulation)',
    desc: 'Focused laser treatment to seal leaking blood vessels or treat fragile areas of the retina—commonly used in diabetic retinopathy.',
    image: '/images/references/retina_laser.jpg',
  },
  {
    id: 'vitrectomy',
    title: 'Vitrectomy Surgery',
    desc: 'Advanced microsurgery to remove vitreous gel, repair retinal tears or detachments, remove scar tissue, and clear bleeding.',
    image: '/images/references/retina_vitrectomy.jpg',
  },
];

const retinaSymptoms = [
  { id: 'dim', num: '1', title: 'Gradual diminution of vision', overlayClass: 'vref-ret-dim' },
  { id: 'sudden', num: '2', title: 'Sudden painless loss of vision', overlayClass: 'vref-ret-sudden' },
  { id: 'floaters', num: '3', title: 'Floaters suddenly appearing in the visual field', overlayClass: 'vref-ret-floaters' },
  { id: 'flashes', num: '4', title: 'Flashes of light experienced in one or both eyes', overlayClass: 'vref-ret-flashes' },
  { id: 'wavy', num: '5', title: 'Straight lines appearing wavy', overlayClass: 'vref-ret-wavy' },
];

const VisualReferenceSection = ({ slug }) => {
  const [activeCataractTab, setActiveCataractTab] = useState('symptoms');
  const [activeRefractiveTab, setActiveRefractiveTab] = useState('errors');
  const trackRef = useRef(null);

  const scrollCarousel = (dir) => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleTabChange = (tabId) => {
    setActiveCataractTab(tabId);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0 });
    }
  };

  if (slug === 'cataract-surgery' || slug === 'cataract') {
    return (
      <section className="vref-section">
        <div className="container">
          <div className="text-center mb-4">
            <h4 className="section-subtitle">Visual Reference</h4>
            <h2 className="section-title">Understanding Cataracts &amp; Lens Options</h2>
          </div>

          <div className="vref-tabs" role="tablist" aria-label="Cataract visual guide">
            {cataractTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeCataractTab === tab.id}
                className={`vref-tab ${activeCataractTab === tab.id ? 'is-active' : ''}`}
                onClick={() => handleTabChange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="vref-carousel-shell">
            <button
              type="button"
              className="vref-carousel-arrow vref-arrow-prev"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>

            <AnimatePresence mode="wait">
              {activeCataractTab === 'symptoms' && (
                <motion.div
                  ref={trackRef}
                  key="symptoms"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="vref-carousel-track"
                >
                  {cataractSymptoms.map((item, idx) => (
                    <div key={idx} className="vref-photo-card vref-slide-card">
                      <div className="vref-photo-wrap">
                        <img
                          src={process.env.PUBLIC_URL + '/images/references/refractive_road.jpg'}
                          alt={item.title}
                          className={`vref-photo-img ${item.filterClass}`}
                        />
                        {item.filterClass === 'vref-sim-double' && (
                          <img
                            src={process.env.PUBLIC_URL + '/images/references/refractive_road.jpg'}
                            alt=""
                            aria-hidden="true"
                            className="vref-photo-img vref-sim-double-ghost"
                          />
                        )}
                        {item.filterClass === 'vref-sim-glare' && <span className="vref-glare-flare" aria-hidden="true" />}
                      </div>
                      <div className="vref-photo-caption">{item.title}</div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeCataractTab === 'types' && (
                <motion.div
                  ref={trackRef}
                  key="types"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="vref-carousel-track"
                >
                  {cataractTypes.map((item) => (
                    <div key={item.id} className="vref-card vref-slide-card">
                      <div className={`vref-card-photo-box ${item.contain ? 'vref-card-photo-box-clean' : ''}`}>
                        <img
                          src={process.env.PUBLIC_URL + item.image}
                          alt={item.title}
                          className={`vref-card-photo ${item.contain ? 'vref-card-photo-contain' : ''}`}
                        />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeCataractTab === 'lenses' && (
                <motion.div
                  ref={trackRef}
                  key="lenses"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="vref-carousel-track"
                >
                  {iolTypes.map((item) => (
                    <div key={item.id} className="vref-card vref-slide-card">
                      <div className="vref-card-photo-box">
                        <img
                          src={process.env.PUBLIC_URL + item.image}
                          alt={item.title}
                          className="vref-card-photo"
                        />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              className="vref-carousel-arrow vref-arrow-next"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (slug === 'refractive-surgeries' || slug === 'refractive') {
    return (
      <section className="vref-section">
        <div className="container">
          <div className="text-center mb-4">
            <h4 className="section-subtitle">Visual Reference</h4>
            <h2 className="section-title">Refractive Errors &amp; Vision Correction Options</h2>
          </div>

          <div className="vref-tabs" role="tablist" aria-label="Refractive visual guide">
            {refractiveTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeRefractiveTab === tab.id}
                className={`vref-tab ${activeRefractiveTab === tab.id ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveRefractiveTab(tab.id);
                  if (trackRef.current) trackRef.current.scrollTo({ left: 0 });
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="vref-carousel-shell">
            <button
              type="button"
              className="vref-carousel-arrow vref-arrow-prev"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>

            <AnimatePresence mode="wait">
              {activeRefractiveTab === 'errors' && (
                <motion.div
                  ref={trackRef}
                  key="errors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="vref-carousel-track"
                >
                  {refractiveErrors.map((err) => (
                    <div key={err.id} className="vref-card vref-split-card vref-slide-card">
                      <div className="vref-split-media">
                        <div className="vref-split-half">
                          <img
                            src={process.env.PUBLIC_URL + '/images/references/refractive_road.jpg'}
                            alt={`Normal vision vs ${err.title}`}
                            className="vref-split-img"
                          />
                          <span className="vref-split-tag">Normal</span>
                        </div>
                        <div className="vref-split-half">
                          <img
                            src={process.env.PUBLIC_URL + '/images/references/refractive_road.jpg'}
                            alt={err.title}
                            className={`vref-split-img ${err.effectClass}`}
                          />
                          <span className="vref-split-tag vref-split-tag-alt">
                            {err.id === 'myopia' ? 'Myopia' : err.id === 'hyperopia' ? 'Hyperopia' : 'Astigmatism'}
                          </span>
                        </div>
                      </div>
                      <h3>{err.title}</h3>
                      <p>{err.desc}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeRefractiveTab === 'procedures' && (
                <motion.div
                  ref={trackRef}
                  key="procedures"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="vref-carousel-track"
                >
                  {refractiveProcedures.map((proc) => (
                    <div key={proc.id} className="vref-card vref-slide-card">
                      <div className={`vref-card-photo-box ${proc.contain ? 'vref-card-photo-box-clean' : ''}`}>
                        <img
                          src={process.env.PUBLIC_URL + proc.image}
                          alt={proc.title}
                          className={`vref-card-photo ${proc.contain ? 'vref-card-photo-contain' : ''}`}
                        />
                      </div>
                      <h3>{proc.title}</h3>
                      <p>{proc.desc}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              className="vref-carousel-arrow vref-arrow-next"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (slug === 'retina') {
    return (
      <section className="vref-section">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Clinical Reference</h4>
            <h2 className="section-title">Treatments for Retina Diseases</h2>
            <p className="vref-subdesc">Treatment depends on the specific retinal condition and its severity. Options include:</p>
          </div>

          <div className="vref-grid-3">
            {retinaTreatments.map((tr) => (
              <div key={tr.id} className="vref-card">
                <div className="vref-card-photo-box">
                  <img
                    src={process.env.PUBLIC_URL + tr.image}
                    alt={tr.title}
                    className="vref-card-photo"
                  />
                </div>
                <h3>{tr.title}</h3>
                <p>{tr.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-5 mb-4" style={{ paddingTop: '24px' }}>
            <h4 className="section-subtitle">Warning Signs</h4>
            <h2 className="section-title">Symptoms of Retinal Issues</h2>
          </div>

          <div className="vref-grid-5">
            {retinaSymptoms.map((sym) => (
              <div key={sym.id} className="vref-symptom-card">
                <span className="vref-symptom-num">{sym.num}</span>
                <div className={`vref-ret-preview ${sym.overlayClass}`}>
                  <img
                    src={process.env.PUBLIC_URL + '/images/references/refractive_road.jpg'}
                    alt={sym.title}
                    className="vref-ret-img"
                  />
                  <span className="vref-ret-overlay" aria-hidden="true" />
                </div>
                <p>{sym.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return null;
};

export default VisualReferenceSection;
