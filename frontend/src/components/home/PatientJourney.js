import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  PhoneCall,
  ScanEye,
  ClipboardList,
  Sparkles,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Check,
  MoveHorizontal,
} from 'lucide-react';
import './PatientJourney.css';

const steps = [
  {
    id: 1,
    num: '01',
    shortTitle: 'Consultation',
    title: 'Consultation & Enquiry',
    desc: 'Reach us through a prior appointment or walk-in visit to begin your eye care journey.',
    Icon: PhoneCall,
  },
  {
    id: 2,
    num: '02',
    shortTitle: 'Evaluation',
    title: 'Comprehensive Eye Evaluation',
    desc: 'Detailed OPD assessment and accurate diagnosis using state-of-the-art diagnostic equipment by our experienced eye care professionals.',
    Icon: ScanEye,
  },
  {
    id: 3,
    num: '03',
    shortTitle: 'Treatment Plan',
    title: 'Personalised Treatment Plan',
    desc: 'Transparent guidance on suitable treatment options, with individualised and affordable plans tailored to your diagnosis and needs.',
    Icon: ClipboardList,
  },
  {
    id: 4,
    num: '04',
    shortTitle: 'Treatment & Surgery',
    title: 'Treatment & Surgery',
    desc: 'Comprehensive medical and surgical care delivered using state-of-the-art technology and advanced surgical techniques, backed by highly skilled specialists and the legacy of over three decades of surgical excellence.',
    Icon: Sparkles,
  },
  {
    id: 5,
    num: '05',
    shortTitle: 'Follow-Up',
    title: 'Recovery & Follow-Up',
    desc: 'Guided post-treatment care, regular follow-ups and patient education through instructional videos in English and Kannada.',
    Icon: HeartHandshake,
  },
];

const AUTO_INTERVAL_MS = 6500;
const SWIPE_DISTANCE = 55;
const SWIPE_VELOCITY = 350;

const PatientJourney = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const visualRef = useRef(null);

  // 3D mouse-depth parallax (motion values avoid re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 180, damping: 22, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 22, mass: 0.6 });

  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const watermarkX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const watermarkY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const orbitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const orbitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const handleStageMouseMove = (e) => {
    const rect = visualRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx);
    rawY.set(ny);
  };

  const handleStageMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setIsPaused(false);
  };

  const goTo = useCallback(
    (nextIndex) => {
      const normalized = (nextIndex + steps.length) % steps.length;
      if (normalized === activeIndex) return;
      setDirection(
        nextIndex > activeIndex || (activeIndex === steps.length - 1 && nextIndex === 0)
          ? 1
          : -1
      );
      setActiveIndex(normalized);
    },
    [activeIndex]
  );

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length);
  }, []);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % steps.length);
  }, []);

  const handleDragEnd = (_event, info) => {
    const { offset, velocity } = info;
    if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) {
      handleNext();
    } else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) {
      handlePrev();
    }
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentStep = steps[activeIndex];
  const ActiveIcon = currentStep.Icon;
  const progressRatio = activeIndex / (steps.length - 1);

  return (
    <section
      className="journey-section"
      aria-label="Patient Care Journey"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleStageMouseLeave}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="container journey-container">
        <div className="journey-header">
          <h4 className="section-subtitle">Our Process</h4>
          <h2 className="section-title">Patient Care Journey</h2>
        </div>

        {/* Connected Horizontal Stepper Rail with Travelling Golden Pulse */}
        <div className="journey-rail-wrap">
          <div className="journey-rail" role="tablist" aria-label="Journey steps">
            <div className="journey-rail-track" aria-hidden="true">
              <motion.div
                className="journey-rail-fill"
                initial={false}
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              {activeIndex > 0 && (
                <motion.span
                  key={`bead-${activeIndex}`}
                  className="journey-rail-bead"
                  initial={{ left: '0%', opacity: 0 }}
                  animate={{ left: `${progressRatio * 100}%`, opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 1.9,
                    repeat: Infinity,
                    repeatDelay: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              )}
            </div>

            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              const isCompleted = index < activeIndex;
              const StepIcon = step.Icon;

              return (
                <motion.button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`journey-panel-${step.id}`}
                  id={`journey-tab-${step.id}`}
                  className={`journey-node ${isActive ? 'is-active' : ''} ${
                    isCompleted ? 'is-completed' : ''
                  }`}
                  onClick={() => goTo(index)}
                  initial={{ opacity: 0, y: -52, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    type: 'spring',
                    stiffness: 520,
                    damping: 22,
                    mass: 0.7,
                    delay: index * 0.06,
                  }}
                >
                  <span className="journey-node-circle">
                    {isActive && (
                      <motion.span
                        layoutId="journeyActiveRing"
                        className="journey-node-ring"
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      />
                    )}
                    {isCompleted ? (
                      <Check size={18} strokeWidth={2.5} />
                    ) : (
                      <StepIcon size={18} strokeWidth={2} />
                    )}
                  </span>
                  <span className="journey-node-meta">
                    <span className="journey-node-num">{step.num}</span>
                    <span className="journey-node-label">{step.shortTitle}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Draggable Spotlight Stage with 3D Depth & Top-Down Drop Impact */}
        <motion.div
          className="journey-stage"
          initial={{ opacity: 0, y: -64, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ type: 'spring', stiffness: 420, damping: 24, mass: 0.85 }}
          onMouseMove={handleStageMouseMove}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.16}
          onDragEnd={handleDragEnd}
          whileTap={{ cursor: 'grabbing' }}
        >
          {/* Left 3D Parallax Navy Panel */}
          <div className="journey-stage-visual" ref={visualRef} aria-hidden="true">
            <div className="journey-visual-grid" />
            <motion.div
              className="journey-visual-glow"
              style={{ x: glowX, y: glowY }}
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`visual-${currentStep.id}`}
                className="journey-visual-inner"
                style={{
                  rotateX: tiltRotateX,
                  rotateY: tiltRotateY,
                  transformPerspective: 900,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.92 }}
                transition={{ duration: 0.18, ease: 'easeIn' }}
              >
                <motion.span
                  className="journey-watermark"
                  style={{ x: watermarkX, y: watermarkY }}
                  initial={{ y: -80, opacity: 0, scale: 1.08 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 460,
                    damping: 22,
                    mass: 0.8,
                    delay: 0.04,
                  }}
                >
                  {currentStep.num}
                </motion.span>

                <motion.div
                  className="journey-orbit-wrap"
                  style={{ x: orbitX, y: orbitY }}
                >
                  {/* Impact shockwave ring triggered right on landing */}
                  <motion.span
                    className="journey-impact-ring"
                    initial={{ scale: 0.45, opacity: 0 }}
                    animate={{ scale: [0.45, 1.55], opacity: [0, 0.75, 0] }}
                    transition={{ duration: 0.65, delay: 0.13, ease: [0.22, 1, 0.36, 1] }}
                  />

                  <motion.div
                    className="journey-orbit-ring"
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1, rotate: 360 }}
                    transition={{
                      scale: { type: 'spring', stiffness: 420, damping: 22, delay: 0.12 },
                      opacity: { duration: 0.25, delay: 0.1 },
                      rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
                    }}
                  >
                    <span className="journey-orbit-dot" />
                  </motion.div>

                  {/* Sharp "tak anta" gravity drop badge */}
                  <motion.div
                    className="journey-icon-badge-drop"
                    initial={{ y: -120, scale: 1.14, opacity: 0 }}
                    animate={{ y: 0, scale: 1, opacity: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 560,
                      damping: 19,
                      mass: 0.75,
                    }}
                  >
                    <motion.div
                      className="journey-icon-badge"
                      style={{ x: badgeX, y: badgeY }}
                    >
                      <ActiveIcon size={38} strokeWidth={1.7} />
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Top-Down Impact Content Panel */}
          <div
            className="journey-stage-content"
            role="tabpanel"
            id={`journey-panel-${currentStep.id}`}
            aria-labelledby={`journey-tab-${currentStep.id}`}
          >
            <div className="journey-content-top">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={`copy-${currentStep.id}`}
                  custom={direction}
                  className="journey-copy-block"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: 26 }}
                  transition={{ duration: 0.16, ease: 'easeIn' }}
                >
                  <motion.div
                    className="journey-step-eyebrow"
                    initial={{ y: -38, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 520, damping: 24, mass: 0.7 }}
                  >
                    <span className="journey-eyebrow-dot" />
                    STEP {currentStep.num} OF 0{steps.length}
                  </motion.div>

                  <div className="journey-title-mask">
                    <motion.h3
                      className="journey-step-title"
                      initial={{ y: -64, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 540,
                        damping: 22,
                        mass: 0.72,
                        delay: 0.05,
                      }}
                    >
                      {currentStep.title}
                    </motion.h3>
                  </div>

                  <motion.p
                    className="journey-step-desc"
                    initial={{ y: -34, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 460,
                      damping: 25,
                      mass: 0.78,
                      delay: 0.11,
                    }}
                  >
                    {currentStep.desc}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="journey-controls">
              <div className="journey-dots-wrap">
                <div className="journey-dots" aria-hidden="true">
                  {steps.map((step, index) => (
                    <button
                      key={step.id}
                      type="button"
                      tabIndex={-1}
                      className={`journey-dot ${index === activeIndex ? 'is-active' : ''}`}
                      onClick={() => goTo(index)}
                      aria-label={`Go to step ${step.id}: ${step.title}`}
                    />
                  ))}
                </div>
                <span className="journey-swipe-hint">
                  <MoveHorizontal size={14} />
                  Swipe or click
                </span>
              </div>

              <div className="journey-nav-group">
                <button
                  type="button"
                  className="journey-nav-btn"
                  onClick={handlePrev}
                  aria-label="Previous step"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="journey-nav-btn journey-nav-next"
                  onClick={handleNext}
                  aria-label="Next step"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Subtle Auto-Advance Progress Line */}
            <div className="journey-auto-track" aria-hidden="true">
              <motion.div
                key={`progress-${activeIndex}-${isPaused}`}
                className="journey-auto-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isPaused ? 0 : 1 }}
                transition={{
                  duration: isPaused ? 0.2 : AUTO_INTERVAL_MS / 1000,
                  ease: 'linear',
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PatientJourney;
