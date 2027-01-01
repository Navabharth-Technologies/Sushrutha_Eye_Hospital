import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './AboutCapabilities.css';
import facilitiesImage from '../../assets/images/seh_banner_2.png';

const capVariants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(4px)' },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.45,
      delay: 0.15 + idx * 0.07,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const AboutCapabilities = () => {
  return (
    <section className="about-capabilities section-padding">
      <div className="container">
        <div className="capabilities-header text-center">
          <h4 className="section-subtitle">Why Choose Us</h4>
          <h2 className="section-title">What Makes Us Stand Out</h2>
          <p className="capabilities-intro-text">
            {hospitalInfo.whyChooseSummary}
          </p>
        </div>

        <div className="capabilities-layout">
          <div className="capabilities-visual">
            <motion.div
              className="capabilities-img-wrapper"
              initial={{ opacity: 0, scale: 1.03 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.img
                src={facilitiesImage}
                alt="Sushrutha Eye Hospital Opticals & Facilities"
                className="capabilities-img"
                initial={{ filter: 'blur(8px)', scale: 1.05 }}
                whileInView={{ filter: 'blur(0px)', scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Single calm slit-lamp scan beam sweeping once as image focuses */}
              <motion.span
                className="capabilities-scan-beam"
                aria-hidden="true"
                initial={{ left: '-25%', opacity: 0 }}
                whileInView={{ left: '125%', opacity: [0, 0.95, 0.95, 0] }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.25, delay: 0.15, ease: 'easeInOut' }}
              />
              <motion.div
                className="capabilities-floating-badge"
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="badge-number">30+</span>
                <span className="badge-text">Years of<br />Excellence</span>
              </motion.div>
            </motion.div>
          </div>

          <div className="cap-grid">
            {hospitalInfo.whyChooseUsPoints.map((item, idx) => (
              <motion.div
                className="cap-item"
                key={idx}
                variants={capVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
              >
                <div className="cap-icon-box"><CheckCircle size={18} /></div>
                <span>
                  <strong style={{ color: 'var(--color-navy)' }}>{item.title}</strong>
                  {' – '}
                  {item.linkTo ? (
                    <>
                      {item.beforeLink}
                      <Link
                        to={item.linkTo}
                        style={{ color: 'var(--color-teal)', fontWeight: 600, textDecoration: 'underline' }}
                      >
                        {item.linkText}
                      </Link>
                      {item.afterLink}
                    </>
                  ) : (
                    item.text
                  )}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCapabilities;
