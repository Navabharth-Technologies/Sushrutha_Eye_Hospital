import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ShieldCheck, Award, FileBadge2, CheckCircle2, ZoomIn, X } from 'lucide-react';
import './NabhAccreditation.css';

const credentials = [
  {
    icon: ShieldCheck,
    label: 'Accreditation Level',
    value: 'NABH Entry Level (SHCO)',
  },
  {
    icon: FileBadge2,
    label: 'Certificate No.',
    value: 'PESHCO-2019-2372',
  },
  {
    icon: Award,
    label: 'First Certified',
    value: 'November 03, 2019',
  },
  {
    icon: CheckCircle2,
    label: 'Global Recognition',
    value: 'ISQua Accredited Board',
  },
];

const NabhAccreditation = () => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const frameRef = useRef(null);

  // Subtle 3D cursor tilt on the framed certificate
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 22 });
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 22 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (e) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  return (
    <section className="nabh-section section-padding" aria-label="NABH Accreditation">
      <div className="container nabh-container">
        <div className="nabh-showcase-card">
          <div className="nabh-grid-bg" aria-hidden="true" />
          <div className="nabh-glow nabh-glow-1" aria-hidden="true" />
          <div className="nabh-glow nabh-glow-2" aria-hidden="true" />

          {/* Left: Interactive 3D Framed Certificate */}
          <div
            className="nabh-cert-stage"
            ref={frameRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.button
              type="button"
              className="nabh-cert-frame"
              style={{ rotateX, rotateY, transformPerspective: 950 }}
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Enlarge NABH Accreditation Certificate"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.25 }}
            >
              <img
                src={`${process.env.PUBLIC_URL}/images/nabh_certificate.jpg`}
                alt="NABH Entry Level Small Healthcare Organisation Certificate for Sushrutha Eye Hospital"
                className="nabh-cert-img"
                loading="lazy"
              />
              <span className="nabh-zoom-pill">
                <ZoomIn size={14} />
                <span>Click to Enlarge</span>
              </span>
            </motion.button>
          </div>

          {/* Right: Credential Matrix */}
          <div className="nabh-content">
            <span className="nabh-eyebrow">
              <span className="nabh-eyebrow-dot" />
              Accredited Patient Safety &amp; Quality Care
            </span>

            <h2 className="nabh-title">
              NABH Entry-Level <span>Certified Eye Hospital</span>
            </h2>

            <p className="nabh-desc">
              Assessed and certified by the National Accreditation Board for Hospitals &amp; Healthcare Providers (Constituent Board of Quality Council of India) for Small Healthcare Organisation (SHCO) patient safety and quality standards.
            </p>

            <div className="nabh-credential-grid">
              {credentials.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="nabh-cred-tile">
                    <span className="nabh-cred-icon">
                      <Icon size={18} />
                    </span>
                    <div>
                      <span className="nabh-cred-label">{item.label}</span>
                      <strong className="nabh-cred-value">{item.value}</strong>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="nabh-actions">
              <button
                type="button"
                className="nabh-view-btn"
                onClick={() => setIsLightboxOpen(true)}
              >
                <ZoomIn size={16} />
                <span>View Official Certificate</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Resolution Certificate Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            className="nabh-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
          >
            <motion.div
              className="nabh-lightbox-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="NABH Accreditation Certificate"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="nabh-lightbox-close"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close certificate view"
              >
                <X size={20} />
              </button>
              <img
                src={`${process.env.PUBLIC_URL}/images/nabh_certificate.jpg`}
                alt="NABH Accreditation Certificate for Sushrutha Eye Hospital"
                className="nabh-lightbox-img"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default NabhAccreditation;
