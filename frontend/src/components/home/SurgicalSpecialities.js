import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight, FlaskConical, Microscope, ShieldCheck } from 'lucide-react';
import './SurgicalSpecialities.css';

const SLIDE_DURATION_MS = 5500;

const slides = [
  {
    id: 'laboratory',
    index: '01',
    tag: 'Diagnostic Support',
    name: 'Laboratory',
    desc: 'Routine pre-surgical investigations inside the same hospital building, offered in association with Kanagal Diagnostic Centre (Mon–Sat: 11:00 AM – 7:30 PM).',
    image: '/images/banners/facility_lab.png',
    path: '/supportive-services/laboratory',
    cta: 'Explore Laboratory',
    icon: FlaskConical,
  },
  {
    id: 'equipments',
    index: '02',
    tag: 'Modern Eye Technology',
    name: 'Our Equipments',
    desc: 'Globally trusted diagnostic and surgical platforms including Zeiss IOL Master 700, Alcon Centurion®, Schwind Amaris 500E, Topcon Maestro 2 OCT, and Alcon Constellation®.',
    image: '/images/banners/facility_equipments.png',
    path: '/equipments',
    cta: 'View All Equipments',
    icon: Microscope,
  },
  {
    id: 'insurance',
    index: '03',
    tag: 'Cashless Assistance',
    name: 'Insurance & Cashless',
    desc: 'Hassle-free cashless hospitalisation and surgical care through 12 empanelled insurance companies and 15 TPAs, guided by our dedicated Insurance Desk.',
    image: '/images/banners/facility_insurance.png',
    path: '/insurance',
    cta: 'View Insurance & TPAs',
    icon: ShieldCheck,
  },
];

// Cinematic diagonal shutter wipe transition
const wipeVariants = {
  enter: (direction) => ({
    clipPath:
      direction > 0
        ? 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)'
        : 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
    opacity: 0.65,
  }),
  center: {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    opacity: 1,
    transition: { duration: 0.72, ease: [0.77, 0, 0.175, 1] },
  },
  exit: (direction) => ({
    clipPath:
      direction > 0
        ? 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)'
        : 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
    opacity: 0.3,
    transition: { duration: 0.55, ease: [0.77, 0, 0.175, 1] },
  }),
};

const SurgicalSpecialities = () => {
  const sectionRef = useRef(null);
  const [[active, direction], setSlide] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const stageScale = useTransform(smoothScroll, [0, 1], [0.95, 1]);
  const stageY = useTransform(smoothScroll, [0, 1], [28, 0]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % slides.length, 1]);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, active]);

  const goTo = (nextIdx) => {
    if (nextIdx === active) return;
    setSlide([nextIdx, nextIdx > active ? 1 : -1]);
  };

  const prevSlide = () => setSlide(([prev]) => [(prev - 1 + slides.length) % slides.length, -1]);
  const nextSlide = () => setSlide(([prev]) => [(prev + 1) % slides.length, 1]);

  const handleStageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  };

  const handleStageLeave = () => {
    setPointer({ x: 0, y: 0 });
    setIsPaused(false);
  };

  const current = slides[active];

  return (
    <section className="surgical-specialities-section section-padding" ref={sectionRef}>
      <div className="container">
        <div className="facility-section-header">
          <h4 className="section-subtitle">Total Solutions Under One Roof</h4>
          <h2 className="facility-main-title">Laboratory, Equipments &amp; Insurance</h2>
        </div>

        <motion.div
          className="facility-carousel"
          style={{ scale: stageScale, y: stageY }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
        >
          <div className="facility-carousel-stage">
            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={current.id}
                custom={direction}
                variants={wipeVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="facility-slide facility-slide-abs"
              >
                {/* Background image with slow Ken Burns + subtle inverse mouse parallax */}
                <motion.div
                  className="facility-img-parallax"
                  style={{
                    transform: `translate3d(${(-pointer.x * 16).toFixed(1)}px, ${(-pointer.y * 10).toFixed(1)}px, 0) scale(1.06)`,
                  }}
                >
                  <motion.img
                    key={`img-${current.id}`}
                    src={process.env.PUBLIC_URL + current.image}
                    alt={current.name}
                    className="facility-slide-img"
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1.0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </motion.div>

                <div className="facility-slide-overlay" />

                {/* Foreground copy with subtle opposite depth drift */}
                <div
                  className="facility-slide-content"
                  style={{
                    transform: `translate3d(${(pointer.x * 8).toFixed(1)}px, ${(pointer.y * 5).toFixed(1)}px, 0)`,
                  }}
                >
                  <motion.span
                    className="facility-slide-tag"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="facility-tag-dot" />
                    {current.tag}
                  </motion.span>

                  {/* Masked vertical headline wipe */}
                  <div className="facility-title-mask">
                    <motion.h3
                      className="facility-slide-title"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.58, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {current.name}
                    </motion.h3>
                  </div>

                  <motion.p
                    className="facility-slide-desc"
                    initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {current.desc}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link to={current.path} className="facility-slide-btn">
                      <span>{current.cta}</span>
                      <ArrowUpRight size={17} strokeWidth={2.3} />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Clean bottom-right counter + arrow cluster */}
            <div className="facility-controls">
              <span className="facility-counter">
                <AnimatePresence mode="wait">
                  <motion.strong
                    key={current.index}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    {current.index}
                  </motion.strong>
                </AnimatePresence>
                <span>/ 0{slides.length}</span>
              </span>
              <button
                type="button"
                className="facility-nav-btn"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="facility-nav-btn"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Clickable 3-Tab Switcher with Sliding Active Indicator & Live Progress */}
          <div className="facility-tabs" role="tablist" aria-label="Hospital facilities">
            {slides.map((slide, idx) => {
              const Icon = slide.icon;
              const isActive = idx === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`facility-tab ${isActive ? 'active' : ''}`}
                  onClick={() => goTo(idx)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="facilityActiveBg"
                      className="facility-tab-active-bg"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    />
                  )}
                  {isActive && (
                    <motion.span
                      key={`progress-${active}-${isPaused}`}
                      className="facility-tab-progress"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 0.35 : 1 }}
                      transition={{ duration: isPaused ? 0.2 : SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                    />
                  )}
                  <span className="facility-tab-icon">
                    <Icon size={17} />
                  </span>
                  <span className="facility-tab-text">
                    <small>{slide.index}</small>
                    <strong>{slide.name}</strong>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SurgicalSpecialities;
