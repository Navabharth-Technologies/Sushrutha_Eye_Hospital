import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import { hospitalInfo } from '../../data/hospitalInfo';
import './WhoWeAre.css';

const WhoWeAre = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  // Smooth scroll-linked floating & rotation as user scrolls past Who We Are
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  });

  const scrollY = useTransform(smoothProgress, [0, 0.5, 1], [48, 0, -44]);
  const scrollRotate = useTransform(smoothProgress, [0, 0.5, 1], [-12, 0, 10]);
  const scrollScale = useTransform(smoothProgress, [0, 0.45, 1], [0.9, 1.03, 0.96]);
  const badgeScrollY = useTransform(smoothProgress, [0, 1], [-18, 22]);

  // Interactive 3D mouse-tilt on hover
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 160, damping: 20, mass: 0.5 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 160, damping: 20, mass: 0.5 });

  const tiltRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-16, 16]);
  const tiltRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [14, -14]);
  const glowShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [-20, 20]);
  const glowShiftY = useTransform(smoothMouseY, [-0.5, 0.5], [-16, 16]);

  const handleMouseMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="who-we-are-section section-padding"
      aria-label="Who We Are"
    >
      <div className="container who-we-are-container">
        {/* Left Column: Weightless Floating 3D Human Eye */}
        <div
          className="who-we-are-visual"
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="floating-eye-stage">
            {/* Soft Ambient Aurora Glow */}
            <motion.div
              className="floating-eye-aura"
              style={{ x: glowShiftX, y: glowShiftY }}
              aria-hidden="true"
            />

            {/* Delicate Orbiting Optical Reticle */}
            <motion.div
              className="floating-eye-orbit"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              <span className="floating-eye-orbit-dot" />
            </motion.div>

            {/* Scroll-linked Wrapper */}
            <motion.div
              className="floating-eye-scroll-layer"
              style={{
                y: scrollY,
                rotate: scrollRotate,
                scale: scrollScale,
              }}
            >
              {/* Continuous Weightless Hover Float */}
              <motion.div
                className="floating-eye-bob-layer"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* 3D Cursor-Tilt Layer */}
                <motion.div
                  className="floating-eye-tilt-layer"
                  style={{
                    rotateX: tiltRotateX,
                    rotateY: tiltRotateY,
                    transformPerspective: 950,
                  }}
                >
                  <img
                    src={`${process.env.PUBLIC_URL}/images/floating_3d_eye.png`}
                    alt="3D stylized human eye representing precision care at Sushrutha Eye Hospital"
                    className="floating-eye-img"
                    draggable={false}
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Diffused Oval Floor Shadow synced with bob motion */}
            <motion.div
              className="floating-eye-shadow"
              animate={{
                scaleX: [1, 0.84, 1],
                opacity: [0.32, 0.18, 0.32],
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />

            {/* Floating Heritage Badge */}
            <motion.div
              className="floating-experience-badge"
              style={{ y: badgeScrollY }}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <h3>30+</h3>
              <span>Years Since 1993</span>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Clean Draft 1 Who We Are Narrative */}
        <div className="who-we-are-content">
          <h4 className="section-subtitle">Who We Are</h4>
          <h2 className="section-title">
            Trusted, Comprehensive &amp; Affordable Eye Care in Mysuru Since {hospitalInfo.established}
          </h2>

          {hospitalInfo.aboutParagraphs.map((para, idx) => (
            <p className="section-description" key={idx}>
              {idx === 2 ? <strong>{para}</strong> : para}
            </p>
          ))}

          <ul className="capabilities-list">
            {hospitalInfo.whyChooseUsPoints.map((item, idx) => (
              <li key={idx}>
                <CheckCircle className="check-icon" size={18} />
                <span>
                  <strong>{item.title}</strong> –{' '}
                  {item.linkTo ? (
                    <>
                      {item.beforeLink}
                      <Link to={item.linkTo} className="capabilities-inline-link">
                        {item.linkText}
                      </Link>
                      {item.afterLink}
                    </>
                  ) : (
                    item.text
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="who-we-are-actions">
            <Link to="/about" className="btn btn-primary">Know More</Link>
            <Link to="/contact" className="btn btn-outline-navy">Book Appointment</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
