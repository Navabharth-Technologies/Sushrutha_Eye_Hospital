import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  FileText,
  CheckCircle,
  Phone,
  Mail,
  UserCheck,
  Building2,
  ClipboardCheck,
  Clock,
  BadgeCheck,
  FileCheck2,
  Handshake,
  Search,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import FinalCTA from '../components/home/FinalCTA';
import './InsuranceCashless.css';

const facilities = [
  {
    icon: <Building2 size={22} />,
    title: 'Multiple Insurance & TPA Tie-ups',
    desc: 'Empanelment with leading health insurance providers and Third-Party Administrators.',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Cashless Hospitalisation & Surgical Care',
    desc: 'Cashless treatment facilities for eligible patients, subject to policy terms and approval.',
  },
  {
    icon: <UserCheck size={22} />,
    title: 'Dedicated Insurance Assistance',
    desc: 'Personalised guidance with documentation, policy verification and pre-authorisation.',
  },
  {
    icon: <Handshake size={22} />,
    title: 'Hassle-Free Coordination',
    desc: 'Assistance with insurance formalities from admission through discharge.',
  },
  {
    icon: <CheckCircle size={22} />,
    title: 'Transparent Process',
    desc: 'Clear communication regarding insurance coverage, approved amounts and any applicable patient contributions.',
  },
];

const processSteps = [
  {
    step: '01',
    icon: <FileText size={20} />,
    title: 'Submission of Documents',
    desc: 'The patient or their attendant submits all required documents, including health insurance details, policy documents, identity proof and other relevant medical records, to our insurance desk.',
  },
  {
    step: '02',
    icon: <ShieldCheck size={20} />,
    title: 'Insurance & TPA Verification',
    desc: 'Our team verifies whether your insurance company or Third-Party Administrator (TPA) is empanelled with Sushrutha Eye Hospital and confirms your eligibility for cashless treatment.',
  },
  {
    step: '03',
    icon: <ClipboardCheck size={20} />,
    title: 'Verification of Insurance Coverage',
    desc: "If your provider is empanelled, our team explains applicable package rates, coverage terms and conditions as per the hospital's agreement or MoU with the insurance company or TPA.",
  },
  {
    step: '04',
    icon: <FileCheck2 size={20} />,
    title: 'Pre-Authorisation Request',
    desc: 'Once documents are verified, our team submits the pre-authorisation request to the insurance company or TPA, generally at least 48 hours before scheduled surgery, as per the applicable MoU.',
  },
  {
    step: '05',
    icon: <Clock size={20} />,
    title: 'Initial Approval',
    desc: 'In the absence of queries or additional document requirements, initial cashless authorisation is generally received within 24 hours of submission. Queries may extend approval time.',
  },
  {
    step: '06',
    icon: <BadgeCheck size={20} />,
    title: 'Surgery & Final Claim Submission',
    desc: 'Following surgery, the hospital submits the final bill, discharge summary and other required medical documents to the insurance company or TPA for final claim processing and settlement.',
  },
  {
    step: '07',
    icon: <CheckCircle size={20} />,
    title: 'Discharge & Settlement',
    desc: 'The final approved amount is settled directly by the insurance company or TPA with the hospital, subject to policy terms, coverage limits and final authorisation. Any non-payable expenses or exclusions are borne by the patient.',
  },
];

const corporateDocs = [
  'Valid insurance card or policy copy',
  "Patient's full Aadhaar card",
  'PAN card of employee',
  'Employee ID card',
];

const individualDocs = [
  'Valid insurance card or policy copy',
  "Patient's full Aadhaar card",
  'PAN card of patient or primary insured person',
];

const insuranceCompanies = [
  'HDFC ERGO General Insurance Company Limited',
  'SBI General Insurance Company Limited',
  'TATA AIG General Insurance Company Limited',
  'IFFCO-Tokio General Insurance Company Limited',
  'Cholamandalam MS General Insurance Company Limited',
  'Star Health and Allied Insurance Company Limited',
  'ICICI Lombard General Insurance Company Limited',
  'Bajaj General Insurance Limited',
  'Generali Central Insurance Company Limited (formerly Future Generali India Insurance Company Limited)',
  'IndusInd General Insurance Company Limited',
  'Universal Sompo General Insurance Company Limited',
  'ACKO General Insurance Limited',
];

const tpaList = [
  'Vidal Health Insurance TPA Private Limited',
  'Medi Assist Insurance TPA Private Limited',
  'Health Insurance TPA of India Limited (HITPA)',
  'Health India Insurance TPA Services Private Limited',
  'Genins India Insurance TPA Limited',
  'Volo Health Insurance TPA Private Limited',
  'MDIndia Health Insurance TPA Private Limited',
  'Medsave Health Insurance TPA Limited',
  'Heritage Health Insurance TPA Private Limited',
  'Link-K Insurance TPA Private Limited',
  'Paramount Health Services & Insurance TPA Private Limited',
  'Good Health Insurance TPA Limited (GHPL)',
  'Family Health Plan Insurance TPA Limited (FHPL)',
  'Health Assist Insurance TPA Private Limited (formerly Safeway Insurance TPA)',
  'Ericson Insurance TPA Private Limited',
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const StepGraphic = ({ stepIndex }) => {
  switch (stepIndex) {
    case 0:
      return (
        <svg viewBox="0 0 260 180" className="ins-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id="insCardG1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#169dd8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#60c8e0" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect x="44" y="28" width="128" height="122" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(96,200,224,0.3)" strokeWidth="1.5" />
          <rect x="64" y="18" width="136" height="126" rx="14" fill="url(#insCardG1)" stroke="#60c8e0" strokeWidth="1.6" />
          <rect x="82" y="40" width="52" height="10" rx="5" fill="#60c8e0" />
          <rect x="82" y="60" width="96" height="7" rx="3.5" fill="rgba(255,255,255,0.45)" />
          <rect x="82" y="75" width="80" height="7" rx="3.5" fill="rgba(255,255,255,0.28)" />
          <rect x="82" y="90" width="88" height="7" rx="3.5" fill="rgba(255,255,255,0.28)" />
          <rect x="82" y="110" width="58" height="18" rx="9" fill="rgba(96,200,224,0.22)" stroke="#60c8e0" strokeWidth="1.2" />
          <text x="111" y="122" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">ID + POLICY</text>
          <circle cx="196" cy="126" r="24" fill="#0c1430" stroke="#60c8e0" strokeWidth="2.2" />
          <path d="M186 126 l7 7 l14 -15" fill="none" stroke="#60c8e0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 260 180" className="ins-svg-art" aria-hidden="true">
          <circle cx="54" cy="90" r="26" fill="rgba(22,157,216,0.16)" stroke="#60c8e0" strokeWidth="1.6" />
          <text x="54" y="93" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">HOSPITAL</text>
          <circle cx="206" cy="90" r="26" fill="rgba(132,90,153,0.22)" stroke="#b592c9" strokeWidth="1.6" />
          <text x="206" y="93" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">TPA / INS</text>
          <line x1="82" y1="90" x2="178" y2="90" stroke="#60c8e0" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M130 44 L162 56 V88 C162 112 148 128 130 136 C112 128 98 112 98 88 V56 Z" fill="#0f1b40" stroke="#60c8e0" strokeWidth="2.2" />
          <path d="M118 90 l8 8 l17 -18" fill="none" stroke="#60c8e0" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 260 180" className="ins-svg-art" aria-hidden="true">
          <rect x="46" y="24" width="168" height="132" rx="16" fill="rgba(255,255,255,0.06)" stroke="rgba(96,200,224,0.42)" strokeWidth="1.6" />
          <rect x="66" y="42" width="70" height="9" rx="4.5" fill="#60c8e0" />
          <rect x="66" y="64" width="128" height="14" rx="7" fill="rgba(255,255,255,0.08)" />
          <rect x="66" y="64" width="102" height="14" rx="7" fill="rgba(22,157,216,0.65)" />
          <rect x="66" y="88" width="128" height="14" rx="7" fill="rgba(255,255,255,0.08)" />
          <rect x="66" y="88" width="84" height="14" rx="7" fill="rgba(96,200,224,0.6)" />
          <rect x="66" y="112" width="128" height="14" rx="7" fill="rgba(255,255,255,0.08)" />
          <rect x="66" y="112" width="114" height="14" rx="7" fill="rgba(181,146,201,0.7)" />
          <circle cx="198" cy="44" r="18" fill="#0c1430" stroke="#60c8e0" strokeWidth="2" />
          <text x="198" y="47" textAnchor="middle" fill="#60c8e0" fontSize="9" fontWeight="800">MoU</text>
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 260 180" className="ins-svg-art" aria-hidden="true">
          <rect x="44" y="42" width="118" height="96" rx="14" fill="rgba(22,157,216,0.14)" stroke="#60c8e0" strokeWidth="1.6" />
          <rect x="62" y="62" width="76" height="8" rx="4" fill="#ffffff" fillOpacity="0.85" />
          <rect x="62" y="78" width="60" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.4" />
          <rect x="62" y="96" width="68" height="22" rx="11" fill="rgba(96,200,224,0.22)" stroke="#60c8e0" strokeWidth="1.2" />
          <text x="96" y="110" textAnchor="middle" fill="#60c8e0" fontSize="9.5" fontWeight="800">PRE-AUTH</text>
          <path d="M168 90 H208 M196 78 L210 90 L196 102" fill="none" stroke="#60c8e0" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="198" cy="42" r="22" fill="#0c1430" stroke="#b592c9" strokeWidth="2" />
          <text x="198" y="46" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">48h</text>
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 260 180" className="ins-svg-art" aria-hidden="true">
          <circle cx="130" cy="90" r="56" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8" />
          <circle cx="130" cy="90" r="56" fill="none" stroke="#60c8e0" strokeWidth="8" strokeDasharray="280 360" strokeLinecap="round" />
          <circle cx="130" cy="90" r="38" fill="rgba(22,157,216,0.16)" stroke="rgba(96,200,224,0.4)" strokeWidth="1.5" />
          <text x="130" y="88" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">24h</text>
          <text x="130" y="105" textAnchor="middle" fill="#60c8e0" fontSize="8.5" fontWeight="700">INITIAL APPROVAL</text>
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 260 180" className="ins-svg-art" aria-hidden="true">
          <path d="M56 90 Q130 34 204 90 Q130 146 56 90 Z" fill="rgba(22,157,216,0.14)" stroke="#60c8e0" strokeWidth="2" />
          <circle cx="130" cy="90" r="24" fill="#0c1430" stroke="#60c8e0" strokeWidth="2.2" />
          <circle cx="130" cy="90" r="10" fill="#60c8e0" />
          <rect x="164" y="110" width="64" height="34" rx="10" fill="#0f1b40" stroke="#b592c9" strokeWidth="1.6" />
          <text x="196" y="131" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700">FINAL BILL</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 260 180" className="ins-svg-art" aria-hidden="true">
          <rect x="38" y="54" width="68" height="72" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(96,200,224,0.45)" strokeWidth="1.5" />
          <text x="72" y="94" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">INSURER</text>
          <rect x="154" y="54" width="68" height="72" rx="12" fill="rgba(22,157,216,0.18)" stroke="#60c8e0" strokeWidth="1.6" />
          <text x="188" y="94" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">SETTLED</text>
          <path d="M110 90 H148 M138 80 L150 90 L138 100" fill="none" stroke="#60c8e0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="130" cy="40" r="18" fill="#0c1430" stroke="#60c8e0" strokeWidth="2" />
          <path d="M122 40 l5 5 l11 -11" fill="none" stroke="#60c8e0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

const InsuranceCashless = () => {
  const [networkTab, setNetworkTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Insurance & Cashless - ${hospitalInfo.name}`;
  }, []);

  const filteredInsurers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q
      ? insuranceCompanies.filter((c) => c.toLowerCase().includes(q))
      : insuranceCompanies;
  }, [searchQuery]);

  const filteredTpas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q ? tpaList.filter((t) => t.toLowerCase().includes(q)) : tpaList;
  }, [searchQuery]);

  return (
    <div className="ins-page">
      {/* Modern Architectural Split Hero */}
      <section className="ins-hero">
        <div className="ins-hero-grid-bg" aria-hidden="true" />
        <div className="ins-hero-glow" aria-hidden="true" />

        <div className="container ins-hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="ins-eyebrow">
              <span className="ins-eyebrow-dot" />
              Insurance &amp; Cashless
            </span>
            <h1 className="ins-hero-title">
              Cashless Insurance <span>Facilities</span>
            </h1>
            <p className="ins-hero-desc">
              At {hospitalInfo.name}, we strive to make quality eye care accessible and hassle-free. We offer cashless treatment facilities for eligible patients through our empanelled health insurance companies and Third-Party Administrators (TPAs).
            </p>
            <p className="ins-hero-desc">
              Our dedicated Insurance Desk assists patients and their attendants with insurance verification, documentation, pre-authorisation and claim processing, ensuring a smooth and transparent experience throughout their treatment journey.
            </p>
            <div className="ins-hero-actions">
              <Link to="/contact" className="ins-btn-primary">
                <span>Enquire Now</span>
                <ArrowRight size={16} />
              </Link>
              <a href={`tel:+91${hospitalInfo.insuranceDesk.phones[0].raw}`} className="ins-btn-ghost">
                <Phone size={16} />
                <span>Call Insurance Desk</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="ins-hero-media"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={process.env.PUBLIC_URL + '/images/banners/facility_insurance.png'}
              alt="Insurance & Cashless Desk at Sushrutha Eye Hospital"
              className="ins-hero-img"
            />
            <span className="ins-hero-badge">
              <ShieldCheck size={16} style={{ color: '#60c8e0' }} />
              <span>12 Insurers &bull; 15 TPAs Empanelled</span>
            </span>
          </motion.div>
        </div>
      </section>

      {/* Quick-Jump Navigation Dock */}
      <div className="ins-dock-wrap">
        <div className="container">
          <div className="ins-dock-bar">
            <button type="button" className="ins-dock-link" onClick={() => scrollToSection('ins-facilities')}>
              Facilities
            </button>
            <button type="button" className="ins-dock-link" onClick={() => scrollToSection('ins-documents')}>
              Documents Required
            </button>
            <button type="button" className="ins-dock-link" onClick={() => scrollToSection('ins-process')}>
              7-Step Process
            </button>
            <button type="button" className="ins-dock-link" onClick={() => scrollToSection('ins-network')}>
              Empanelled Insurers &amp; TPAs
            </button>
            <button type="button" className="ins-dock-link" onClick={() => scrollToSection('ins-desk')}>
              Contact Desk
            </button>
          </div>
        </div>
      </div>

      {/* Facilities Cards */}
      <section id="ins-facilities" className="ins-section">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">What We Provide</h4>
            <h2 className="section-title">Our Cashless Insurance Facilities</h2>
          </div>

          <div className="ins-facilities-grid">
            {facilities.map((fac, idx) => (
              <motion.div
                key={idx}
                className="ins-facility-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.42, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="ins-card-sweep" aria-hidden="true" />
                <div className="ins-facility-icon">{fac.icon}</div>
                <h3>{fac.title}</h3>
                <p>{fac.desc}</p>
              </motion.div>
            ))}
          </div>

          <p className="ins-aim-banner">
            Our aim is to make your treatment journey simpler, with dedicated support at every step.
          </p>
        </div>
      </section>

      {/* Documents Required */}
      <section id="ins-documents" className="ins-section ins-section-white">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Checklist</h4>
            <h2 className="section-title">Documents Required</h2>
          </div>

          <div className="ins-docs-grid">
            <div className="ins-doc-card">
              <div className="ins-doc-head">
                <span className="ins-doc-icon">
                  <FileText size={20} />
                </span>
                <h3>Corporate Employees / Family Member</h3>
              </div>
              <ul className="ins-doc-list">
                {corporateDocs.map((doc, idx) => (
                  <li key={idx}>
                    <CheckCircle size={17} />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ins-doc-card">
              <div className="ins-doc-head">
                <span className="ins-doc-icon">
                  <FileText size={20} />
                </span>
                <h3>Individual Policy Card Holder</h3>
              </div>
              <ul className="ins-doc-list">
                {individualDocs.map((doc, idx) => (
                  <li key={idx}>
                    <CheckCircle size={17} />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Step Interactive Cashless Journey */}
      <section id="ins-process" className="ins-section">
        <div className="container">
          <div className="text-center mb-4">
            <h4 className="section-subtitle">Step-by-Step Guide</h4>
            <h2 className="section-title">How Cashless / Insurance Works</h2>
            <p style={{ maxWidth: '680px', margin: '10px auto 0', color: 'var(--color-text-muted)' }}>
              Our insurance desk guides you through the cashless authorisation process at every step.
            </p>
          </div>

          {/* Connected Stepper Progress Rail */}
          <div className="ins-rail-wrap" role="tablist" aria-label="Cashless process steps">
            <div className="ins-rail-track" aria-hidden="true">
              <div
                className="ins-rail-fill"
                style={{ width: `${(activeStep / (processSteps.length - 1)) * 100}%` }}
              />
            </div>
            {processSteps.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={activeStep === idx}
                className={`ins-rail-node ${activeStep === idx ? 'is-active' : ''} ${idx < activeStep ? 'is-done' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <span className="ins-rail-num">{item.step}</span>
                <span className="ins-rail-label">{item.title}</span>
              </button>
            ))}
          </div>

          {/* Full-Width Balanced Midnight-Navy Graphic Spotlight */}
          <div className="ins-spotlight-card">
            <div className="ins-stage-grid-bg" aria-hidden="true" />
            <div className="ins-stage-glow" aria-hidden="true" />

            <div className="ins-spotlight-visual">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="ins-spotlight-graphic-box"
                >
                  <StepGraphic stepIndex={activeStep} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="ins-spotlight-content">
              <div className="ins-stage-top">
                <span className="ins-stage-pill">
                  Step {processSteps[activeStep].step} of 0{processSteps.length}
                </span>
                <span className="ins-stage-icon">{processSteps[activeStep].icon}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3>{processSteps[activeStep].title}</h3>
                  <p>{processSteps[activeStep].desc}</p>
                </motion.div>
              </AnimatePresence>

              <div className="ins-stage-nav">
                <button
                  type="button"
                  className="ins-stage-btn"
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                >
                  <ChevronLeft size={16} />
                  <span>Previous</span>
                </button>
                <div className="ins-stage-dots" aria-hidden="true">
                  {processSteps.map((s, idx) => (
                    <span
                      key={s.step}
                      className={`ins-stage-dot ${activeStep === idx ? 'is-active' : ''}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="ins-stage-btn ins-stage-btn-next"
                  disabled={activeStep === processSteps.length - 1}
                  onClick={() => setActiveStep((s) => Math.min(processSteps.length - 1, s + 1))}
                >
                  <span>Next Step</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Centered 7-Step Quick-Select Cards */}
          <div className="ins-steps-grid">
            {processSteps.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  className={`ins-step-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <span className="ins-card-sweep" aria-hidden="true" />
                  <div className="ins-step-top">
                    <span className="ins-step-num">{item.step}</span>
                    <span className="ins-step-icon">{item.icon}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Searchable & Tabbed Network Directory */}
      <section id="ins-network" className="ins-section ins-section-white">
        <div className="container">
          <div className="text-center mb-5">
            <h4 className="section-subtitle">Our Network</h4>
            <h2 className="section-title">Empanelled Insurance Companies &amp; TPAs</h2>
          </div>

          <div className="ins-network-controls">
            <div className="ins-network-tabs" role="tablist" aria-label="Filter network">
              <button
                type="button"
                role="tab"
                aria-selected={networkTab === 'all'}
                className={`ins-network-tab ${networkTab === 'all' ? 'is-active' : ''}`}
                onClick={() => setNetworkTab('all')}
              >
                All ({insuranceCompanies.length + tpaList.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={networkTab === 'insurers'}
                className={`ins-network-tab ${networkTab === 'insurers' ? 'is-active' : ''}`}
                onClick={() => setNetworkTab('insurers')}
              >
                Insurance Companies ({insuranceCompanies.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={networkTab === 'tpas'}
                className={`ins-network-tab ${networkTab === 'tpas' ? 'is-active' : ''}`}
                onClick={() => setNetworkTab('tpas')}
              >
                TPAs ({tpaList.length})
              </button>
            </div>

            <div className="ins-search-box">
              <Search size={16} className="ins-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search insurance company or TPA..."
                className="ins-search-input"
                aria-label="Search empanelled insurance companies and TPAs"
              />
            </div>
          </div>

          {(networkTab === 'all' || networkTab === 'insurers') && (
            <div style={{ marginBottom: networkTab === 'all' ? '38px' : 0 }}>
              <h3 className="ins-network-group-title">
                1. Empanelled Insurance Companies ({filteredInsurers.length})
              </h3>
              {filteredInsurers.length > 0 ? (
                <div className="ins-network-grid">
                  {filteredInsurers.map((company, idx) => (
                    <div key={idx} className="ins-network-pill-card">
                      <ShieldCheck size={17} />
                      <span>{company}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                  No matching insurance companies found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          )}

          {(networkTab === 'all' || networkTab === 'tpas') && (
            <div>
              <h3 className="ins-network-group-title">
                2. Empanelled Third-Party Administrators (TPAs) ({filteredTpas.length})
              </h3>
              {filteredTpas.length > 0 ? (
                <div className="ins-network-grid">
                  {filteredTpas.map((tpa, idx) => (
                    <div key={idx} className="ins-network-pill-card">
                      <Building2 size={17} />
                      <span>{tpa}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                  No matching TPAs found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Contact Desk */}
      <section id="ins-desk" className="ins-section">
        <div className="container">
          <div className="ins-desk-card">
            <span className="ins-desk-seam" aria-hidden="true" />
            <h2>Insurance &amp; Cashless Services â€“ Contact Desk</h2>
            <p className="ins-desk-sub">
              For assistance with cashless insurance facilities, policy verification, pre-authorisation and claim-related queries:
            </p>
            <div className="ins-desk-persons">
              Contact Persons: {hospitalInfo.insuranceDesk.contactPersons}
            </div>
            <div className="ins-desk-pills">
              {hospitalInfo.insuranceDesk.phones.map((p) => (
                <a key={p.raw} href={`tel:+91${p.raw}`} className="ins-desk-phone">
                  <Phone size={15} />
                  <span>{p.display}</span>
                </a>
              ))}
            </div>
            <p style={{ margin: '0 0 8px' }}>
              <a href={`mailto:${hospitalInfo.insuranceDesk.email}`} className="ins-desk-email">
                <Mail size={16} />
                <span>{hospitalInfo.insuranceDesk.email}</span>
              </a>
            </p>
            <p className="ins-desk-note">
              Our team will be happy to assist patients and their attendants with the necessary documentation and insurance procedure.
            </p>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
};

export default InsuranceCashless;
