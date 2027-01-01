import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { hospitalInfo } from '../../data/hospitalInfo';
import './MysoreHeritageBanner.css';

const MysoreHeritageBanner = () => {
  const bannerRef = useRef(null);
  const visualRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, vx: 50, vy: 50, active: false });

  const handleMouseMove = (e) => {
    const bRect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - bRect.left) / bRect.width) * 100;
    const y = ((e.clientY - bRect.top) / bRect.height) * 100;

    let vx = 50;
    let vy = 50;
    if (visualRef.current) {
      const vRect = visualRef.current.getBoundingClientRect();
      vx = ((e.clientX - vRect.left) / vRect.width) * 100;
      vy = ((e.clientY - vRect.top) / vRect.height) * 100;
    }

    setSpot({ x, y, vx, vy, active: true });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      className="mh-noir-banner"
      aria-label="Proudly Serving Mysuru Since 1993"
      ref={bannerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle architectural hairline grid background */}
      <div className="mh-noir-grid" aria-hidden="true" />

      {/* Interactive mouse spotlight illuminating the palace in golden light */}
      <div
        className={`mh-noir-spotlight ${spot.active ? 'is-active' : ''}`}
        aria-hidden="true"
        style={{
          '--mx': `${spot.x}%`,
          '--my': `${spot.y}%`,
        }}
      />

      <div className="container mh-noir-container">
        {/* Left: Crisp modern editorial typography */}
        <motion.div
          className="mh-noir-copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mh-noir-eyebrow">
            Mysuru &bull; Est. {hospitalInfo.established}
          </span>
          <h2 className="mh-noir-heading">
            Rooted in Mysuru&apos;s Heritage.
            <br />
            <span>Focused on Tomorrow&apos;s Vision.</span>
          </h2>
        </motion.div>

        {/* Right: Dual-layer illuminated Mysore Palace architectural blueprint */}
        <div
          className="mh-noir-visual"
          ref={visualRef}
          style={{
            '--mx': `${spot.vx}%`,
            '--my': `${spot.vy}%`,
          }}
        >
          {/* Base etched white-silver palace silhouette */}
          <img
            src={process.env.PUBLIC_URL + '/images/mysore_palace_sketch.png'}
            alt="Mysore Palace — Proudly Serving Mysuru Since 1993"
            className="mh-palace-base"
          />

          {/* Golden-lit palace layer revealed seamlessly by cursor lens / gentle auto sweep */}
          <img
            src={process.env.PUBLIC_URL + '/images/mysore_palace_sketch.png'}
            alt=""
            aria-hidden="true"
            className={`mh-palace-lit ${spot.active ? 'is-active' : ''}`}
          />
        </div>
      </div>
    </section>
  );
};

export default MysoreHeritageBanner;
