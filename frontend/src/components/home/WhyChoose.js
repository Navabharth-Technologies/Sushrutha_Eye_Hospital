import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Clock, Stethoscope, Monitor, Eye, Heart, ShieldCheck } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './WhyChoose.css';

const icons = [
  <Clock size={20} />,
  <Stethoscope size={20} />,
  <Monitor size={20} />,
  <Eye size={20} />,
  <Heart size={20} />,
  <ShieldCheck size={20} />,
];

const pillarVariants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(5px)' },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      delay: idx * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const OpticalBlueprintEye = ({ progress }) => {
  // Smooth scroll-linked optical motion
  const dialRotate = useTransform(progress, [0, 1], [-18, 18]);
  const innerRotate = useTransform(progress, [0, 1], [12, -12]);
  const rayDraw = useTransform(progress, [0.05, 0.65], [0, 1]);
  const focusScale = useTransform(progress, [0.45, 0.8], [0.4, 1]);
  const focusOpacity = useTransform(progress, [0.4, 0.72], [0, 1]);
  const lensShift = useTransform(progress, [0, 0.5, 1], [-4, 0, 4]);

  // 24 precision calibration ticks around the outer optical ring
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <div className="why-eye-centerpiece" aria-hidden="true">
      <div className="why-eye-halo" />
      <svg
        viewBox="0 0 360 360"
        className="why-eye-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="sehIrisGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#169DD8" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#1D2A5C" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#1D2A5C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sehRayGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60C8E0" stopOpacity="0.25" />
            <stop offset="55%" stopColor="#169DD8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#1D2A5C" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="sehLensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60C8E0" stopOpacity="0.38" />
            <stop offset="50%" stopColor="#169DD8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1D2A5C" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Soft center optical field */}
        <circle cx="180" cy="180" r="146" fill="url(#sehIrisGlow)" />

        {/* Outer calibration dial rotating subtly with scroll */}
        <motion.g style={{ rotate: dialRotate, transformOrigin: '180px 180px' }}>
          <circle
            cx="180"
            cy="180"
            r="164"
            fill="none"
            stroke="#1D2A5C"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          {ticks.map((deg) => (
            <line
              key={deg}
              x1="180"
              y1="20"
              x2="180"
              y2={deg % 90 === 0 ? '32' : deg % 45 === 0 ? '29' : '25'}
              stroke={deg % 90 === 0 ? '#169DD8' : '#1D2A5C'}
              strokeOpacity={deg % 90 === 0 ? '0.8' : '0.28'}
              strokeWidth={deg % 90 === 0 ? '2' : '1'}
              transform={`rotate(${deg} 180 180)`}
            />
          ))}
        </motion.g>

        {/* Inner dashed refraction ring counter-rotating */}
        <motion.g style={{ rotate: innerRotate, transformOrigin: '180px 180px' }}>
          <circle
            cx="180"
            cy="180"
            r="136"
            fill="none"
            stroke="#169DD8"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeDasharray="10 8"
          />
        </motion.g>

        {/* Subtle horizontal optical axis */}
        <line
          x1="34"
          y1="180"
          x2="326"
          y2="180"
          stroke="#1D2A5C"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Minimalist Eye Cross-Section Blueprint */}
        <g className="why-eye-blueprint">
          {/* Sclera / main eyeball contour */}
          <path
            d="M 108 128 C 128 96, 174 86, 214 96 C 254 106, 276 142, 276 180 C 276 218, 254 254, 214 264 C 174 274, 128 264, 108 232"
            fill="none"
            stroke="#1D2A5C"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Inner retinal layer */}
          <path
            d="M 188 104 C 228 108, 260 138, 262 180 C 260 222, 228 252, 188 256"
            fill="none"
            stroke="#169DD8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Cornea dome (front left) */}
          <path
            d="M 108 128 C 78 148, 78 212, 108 232"
            fill="rgba(22, 157, 216, 0.08)"
            stroke="#169DD8"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Subtle iris aperture walls */}
          <line x1="112" y1="128" x2="112" y2="150" stroke="#1D2A5C" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="112" y1="210" x2="112" y2="232" stroke="#1D2A5C" strokeWidth="3.5" strokeLinecap="round" />

          {/* Optic nerve exit contour (right) */}
          <path
            d="M 274 166 L 310 158 M 274 194 L 310 202"
            fill="none"
            stroke="#1D2A5C"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Biconvex Crystalline / IOL Lens (subtle scroll shift) */}
          <motion.path
            d="M 134 140 C 154 158, 154 202, 134 220 C 116 202, 116 158, 134 140 Z"
            fill="url(#sehLensGrad)"
            stroke="#169DD8"
            strokeWidth="2"
            style={{ y: lensShift }}
          />
        </g>

        {/* Scroll-driven refracting light rays converging on the retina */}
        <g fill="none" stroke="url(#sehRayGrad)" strokeWidth="2" strokeLinecap="round">
          <motion.path
            d="M 38 150 L 92 150 L 134 152 L 260 180"
            style={{ pathLength: rayDraw }}
          />
          <motion.path
            d="M 38 165 L 86 165 L 134 166 L 260 180"
            style={{ pathLength: rayDraw }}
            strokeOpacity="0.8"
          />
          <motion.path
            d="M 38 180 L 260 180"
            style={{ pathLength: rayDraw }}
            strokeWidth="2.3"
          />
          <motion.path
            d="M 38 195 L 86 195 L 134 194 L 260 180"
            style={{ pathLength: rayDraw }}
            strokeOpacity="0.8"
          />
          <motion.path
            d="M 38 210 L 92 210 L 134 208 L 260 180"
            style={{ pathLength: rayDraw }}
          />
        </g>

        {/* Sharp retinal focal point lighting up on convergence */}
        <motion.g style={{ opacity: focusOpacity, scale: focusScale, transformOrigin: '260px 180px' }}>
          <circle cx="260" cy="180" r="14" fill="#169DD8" fillOpacity="0.18" />
          <circle cx="260" cy="180" r="8" fill="none" stroke="#169DD8" strokeWidth="1.6" />
          <circle cx="260" cy="180" r="3.6" fill="#1D2A5C" />
        </motion.g>
      </svg>

      <div className="why-eye-caption">
        <span className="why-eye-tag">Precision Vision</span>
        <span className="why-eye-since">Since {hospitalInfo.established}</span>
      </div>
    </div>
  );
};

const WhyChoose = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  const leftItems = hospitalInfo.highlights.slice(0, 3);
  const rightItems = hospitalInfo.highlights.slice(3, 6);

  return (
    <section className="why-choose-section section-padding" ref={sectionRef}>
      <div className="container">
        <div className="why-header text-center">
          <h4 className="section-subtitle">Why Choose Us</h4>
          <h2 className="section-title">Why Choose {hospitalInfo.name}</h2>
          <p className="why-summary-text">{hospitalInfo.whyChooseSummary}</p>
        </div>

        <div className="why-orbital-layout">
          {/* Left 3 Pillars */}
          <div className="why-pillar-col">
            {leftItems.map((feature, idx) => (
              <motion.div
                key={idx}
                className="why-pillar"
                variants={pillarVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                custom={idx}
              >
                <div className="why-pillar-head">
                  <span className="why-pillar-icon">{icons[idx]}</span>
                  <span className="why-pillar-num">0{idx + 1}</span>
                </div>
                <h3 className="why-pillar-title">{feature.title}</h3>
                <p className="why-pillar-desc">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Center Animated Optical Blueprint Eye */}
          <OpticalBlueprintEye progress={smoothProgress} />

          {/* Right 3 Pillars */}
          <div className="why-pillar-col">
            {rightItems.map((feature, idx) => (
              <motion.div
                key={idx + 3}
                className="why-pillar"
                variants={pillarVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                custom={idx + 3}
              >
                <div className="why-pillar-head">
                  <span className="why-pillar-icon">{icons[idx + 3]}</span>
                  <span className="why-pillar-num">0{idx + 4}</span>
                </div>
                <h3 className="why-pillar-title">{feature.title}</h3>
                <p className="why-pillar-desc">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
