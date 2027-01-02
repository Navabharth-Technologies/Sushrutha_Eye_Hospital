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
  { id: 'eligibility', label: 'Eligibility for Refractive Surgeries' },
];

const refractiveErrors = [
  {
    id: 'myopia',
    title: 'Myopia (Nearsightedness)',
    desc: 'Blurred distance vision corrected by reshaping the cornea or implanting a lens.',
    image: '/images/references/err_myopia.jpg',
  },
  {
    id: 'hyperopia',
    title: 'Hyperopia (Farsightedness)',
    desc: 'Difficulty with near vision corrected by adjusting corneal curvature or lens power.',
    image: '/images/references/err_hyperopia.jpg',
  },
  {
    id: 'astigmatism',
    title: 'Astigmatism',
    desc: 'Irregular corneal shape causing distorted vision, corrected by targeted corneal reshaping or toric lenses.',
    image: '/images/references/err_astigmatism.jpg',
  },
  {
    id: 'presbyopia',
    title: 'Presbyopia',
    desc: 'Age-related near-vision loss; options include RLE (multifocal / EDOF lenses) or monovision strategies.',
    image: '/images/references/err_presbyopia.jpg',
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

const refractiveEligibility = [
  {
    id: 'stable-rx',
    title: 'Stable Prescription',
    desc: 'Your spectacle or contact lens power should remain stable for at least 6 to 12 months prior to evaluation.',
    image: '/images/references/elig_stable_rx.jpg',
  },
  {
    id: 'min-age',
    title: 'Minimum Age (18+ Years)',
    desc: 'Generally 18 years or older, once natural eye growth and refractive power have stabilised.',
    image: '/images/references/elig_min_age.jpg',
  },
  {
    id: 'ocular-health',
    title: 'Good Ocular Health',
    desc: 'Eyes should be free from active infections, keratoconus progression, uncontrolled glaucoma, or advanced retinal disease.',
    image: '/images/references/elig_ocular_health.jpg',
  },
  {
    id: 'corneal-thickness',
    title: 'Sufficient Corneal Thickness',
    desc: 'Thin corneas may limit flap-based LASIK, but safe alternatives such as TransPRK or Phakic IOLs (ICL/IPCL) are available.',
    image: '/images/references/elig_corneal_thickness.jpg',
  },
  {
    id: 'dry-eye',
    title: 'Manageable Dry Eye',
    desc: 'Pre-existing dry eye is evaluated with tear-film diagnostics and treated prior to laser vision correction.',
    image: '/images/references/elig_dry_eye.jpg',
  },
  {
    id: 'overall-health',
    title: 'Overall Health & Screening',
    desc: 'Certain systemic conditions, medications, pregnancy, or breastfeeding may temporarily defer surgery for safer healing.',
    image: '/images/references/elig_overall_health.jpg',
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
  {
    id: 'implant',
    title: 'Intravitreal Implants',
    desc: 'Sustained-release micro-implants placed inside the vitreous cavity to deliver long-acting anti-inflammatory medication.',
    image: '/images/references/retina_implant.jpg',
  },
  {
    id: 'pdt',
    title: 'Photodynamic Therapy (PDT)',
    desc: 'Light-activated medication therapy that selectively closes abnormal leaking retinal blood vessels while protecting surrounding tissue.',
    image: '/images/references/retina_pdt.jpg',
  },
  {
    id: 'cryopexy',
    title: 'Cryopexy (Cryotherapy)',
    desc: 'Controlled freezing treatment applied to seal retinal tears and prevent progression toward retinal detachment.',
    image: '/images/references/retina_cryopexy.jpg',
  },
  {
    id: 'scleral-buckle',
    title: 'Scleral Buckling',
    desc: 'Surgical placement of a gentle silicone band around the eye wall to support and reattach a detached retina.',
    image: '/images/references/retina_scleral_buckle.jpg',
  },
  {
    id: 'gene-therapy',
    title: 'Genetic & Targeted Retina Care',
    desc: 'Specialised molecular and genetic evaluation alongside advanced retinal imaging for inherited retinal conditions.',
    image: '/images/references/retina_gene_therapy.jpg',
  },
  {
    id: 'oral-meds',
    title: 'Oral or Systemic Medications',
    desc: 'Targeted systemic therapy coordinated with your retina specialist to control underlying inflammation or infection.',
    image: '/images/references/retina_oral_meds.jpg',
  },
];

const retinaSymptoms = [
  { id: 'dim', num: '1', title: 'Gradual diminution of vision', overlayClass: 'vref-ret-dim' },
  { id: 'sudden', num: '2', title: 'Sudden painless loss of vision', overlayClass: 'vref-ret-sudden' },
  { id: 'floaters', num: '3', title: 'Floaters suddenly appearing in the visual field', overlayClass: 'vref-ret-floaters' },
  { id: 'flashes', num: '4', title: 'Flashes of light experienced in one or both eyes', overlayClass: 'vref-ret-flashes' },
  { id: 'wavy', num: '5', title: 'Straight lines appearing wavy', overlayClass: 'vref-ret-wavy' },
];

const contactLensIndications = [
  {
    id: 'optical',
    title: 'Optical Indications',
    desc: 'Clear, wide-field vision correction for myopia, hyperopia, astigmatism, anisometropia, aphakia, and presbyopia without spectacle distortion.',
    image: '/images/references/cl_optical.jpg',
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Indications',
    desc: 'Prescribed tinted and prosthetic contact lenses to enhance eye appearance or discreetly mask corneal scars and iris defects.',
    image: '/images/references/cl_cosmetic.jpg',
  },
  {
    id: 'occupational',
    title: 'Occupational & Sports',
    desc: 'Ideal for active sports, outdoor professions, and roles where glasses fog, slip, or restrict peripheral vision.',
    image: '/images/references/cl_occupational.jpg',
  },
  {
    id: 'medical',
    title: 'Medical Conditions',
    desc: 'Specialised RGP, Rose K, scleral, and therapeutic bandage lenses for keratoconus, irregular corneas, post-graft eyes, and severe dry eye.',
    image: '/images/references/cl_medical.jpg',
  },
];

const glaucomaSymptoms = [
  {
    id: 'peripheral',
    title: 'Gradual Loss of Side (Peripheral) Vision',
    desc: 'Often starts silently with progressive narrowing of your outer visual field while central vision still appears normal.',
    image: '/images/references/glaucoma_peripheral.jpg',
  },
  {
    id: 'patchy',
    title: 'Blurred or Patchy Vision',
    desc: 'Blind spots or patchy areas in your field of view caused by gradual optic nerve fibre damage.',
    image: '/images/references/glaucoma_patchy.jpg',
  },
  {
    id: 'pain',
    title: 'Eye Pain or Pressure Sensation',
    desc: 'Aching around the brow or a feeling of elevated pressure inside the eye in certain types of glaucoma.',
    image: '/images/references/glaucoma_pain.jpg',
  },
  {
    id: 'halos',
    title: 'Halos Around Lights',
    desc: 'Seeing rainbow-coloured rings or halos around streetlights and headlights, especially at night.',
    image: '/images/references/glaucoma_halos.jpg',
  },
  {
    id: 'changes',
    title: 'Unexplained Vision Changes',
    desc: 'Subtle difficulty reading eye charts or noticing frequent unexplained shifts in visual clarity.',
    image: '/images/references/glaucoma_changes.jpg',
  },
  {
    id: 'acute',
    title: 'Acute Emergency Symptoms',
    desc: 'Sudden severe headache, eye redness, nausea, vomiting, and sudden vision loss require immediate emergency ophthalmic care.',
    image: '/images/references/glaucoma_acute.jpg',
  },
];

const glaucomaTabs = [
  { id: 'symptoms', label: 'Symptoms of Glaucoma' },
  { id: 'treatments', label: 'Treatment Options for Glaucoma' },
];

const glaucomaTreatments = [
  {
    id: 'drops',
    title: 'Medicated Eye Drops',
    desc: 'First-line intraocular pressure (IOP) control using daily prescription drops to reduce fluid production or improve drainage.',
    image: '/images/references/glaucoma_tr_drops.jpg',
  },
  {
    id: 'laser',
    title: 'Laser Treatment (SLT / YAG)',
    desc: 'Targeted outpatient laser trabeculoplasty (SLT) or iridotomy (YAG) to safely improve fluid outflow and lower eye pressure.',
    image: '/images/references/glaucoma_tr_laser.jpg',
  },
  {
    id: 'migs',
    title: 'Minimally Invasive Glaucoma Surgery (MIGS)',
    desc: 'Micro-incision procedures designed to enhance natural drainage pathways with faster recovery and high safety.',
    image: '/images/references/glaucoma_tr_migs.jpg',
  },
  {
    id: 'trab',
    title: 'Trabeculectomy & Drainage Devices',
    desc: 'Microsurgical filtering procedures and glaucoma drainage implants for advanced or refractory intraocular pressure control.',
    image: '/images/references/glaucoma_tr_trab.jpg',
  },
];

const VisualReferenceSection = ({ slug }) => {
  const [activeCataractTab, setActiveCataractTab] = useState('symptoms');
  const [activeRefractiveTab, setActiveRefractiveTab] = useState('errors');
  const [activeGlaucomaTab, setActiveGlaucomaTab] = useState('symptoms');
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
                    <div key={err.id} className="vref-card vref-slide-card">
                      <div className="vref-card-photo-box">
                        <img
                          src={process.env.PUBLIC_URL + err.image}
                          alt={err.title}
                          className="vref-card-photo"
                        />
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

              {activeRefractiveTab === 'eligibility' && (
                <motion.div
                  ref={trackRef}
                  key="eligibility"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="vref-carousel-track"
                >
                  {refractiveEligibility.map((item) => (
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

          <div className="vref-carousel-shell">
            <button
              type="button"
              className="vref-carousel-arrow vref-arrow-prev"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>

            <div ref={trackRef} className="vref-carousel-track">
              {retinaTreatments.map((tr) => (
                <div key={tr.id} className="vref-card vref-slide-card">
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

            <button
              type="button"
              className="vref-carousel-arrow vref-arrow-next"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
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

  if (slug === 'contact-lens-clinic') {
    return (
      <section className="vref-section">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Clinical Reference</h4>
            <h2 className="section-title">Indications for Contact Lenses</h2>
            <p className="vref-subdesc">
              Hospital-grade contact lenses tailored for everyday vision, active lifestyles, cosmetic confidence, and complex corneal care.
            </p>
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

            <div ref={trackRef} className="vref-carousel-track">
              {contactLensIndications.map((item) => (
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
            </div>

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

  if (slug === 'glaucoma') {
    const activeGlaucomaItems =
      activeGlaucomaTab === 'symptoms' ? glaucomaSymptoms : glaucomaTreatments;

    return (
      <section className="vref-section">
        <div className="container">
          <div className="text-center mb-4">
            <h4 className="section-subtitle">Visual Reference</h4>
            <h2 className="section-title">Glaucoma Symptoms &amp; Treatment Options</h2>
            <p className="vref-subdesc">
              Glaucoma often progresses silently without early pain—recognising warning signs early and starting targeted treatment protects your optic nerve.
            </p>
          </div>

          <div className="vref-tabs" role="tablist" aria-label="Glaucoma visual guide">
            {glaucomaTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeGlaucomaTab === tab.id}
                className={`vref-tab ${activeGlaucomaTab === tab.id ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveGlaucomaTab(tab.id);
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
              <motion.div
                ref={trackRef}
                key={activeGlaucomaTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="vref-carousel-track"
              >
                {activeGlaucomaItems.map((item) => (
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

  return null;
};

export default VisualReferenceSection;
