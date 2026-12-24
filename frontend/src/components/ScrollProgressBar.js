import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #1D2A5C 0%, #169DD8 60%, #60C8E0 100%)',
        transformOrigin: '0% 50%',
        scaleX,
        zIndex: 1200,
        pointerEvents: 'none',
      }}
    />
  );
};

export default ScrollProgressBar;
