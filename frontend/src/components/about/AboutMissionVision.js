import React from 'react';
import './AboutMissionVision.css';
import { Target, Eye } from 'lucide-react';

const AboutMissionVision = () => {
  return (
    <section className="mission-vision-section section-padding">
      <div className="container">
        <div className="mv-grid">
          <div className="mv-card">
            <Target className="watermark-icon" size={200} />
            <div className="mv-icon-wrapper navy-icon">
              <Target size={36} />
            </div>
            <div className="mv-content">
              <h3 className="mv-title">Our Mission</h3>
              <p className="mv-desc">
                To deliver advanced multi-specialty care with excellence in trauma, emergency, surgery, and critical care through affordable treatment, modern technology, and expert medical teams.
              </p>
            </div>
          </div>
          
          <div className="mv-card">
            <Eye className="watermark-icon" size={200} />
            <div className="mv-icon-wrapper teal-icon">
              <Eye size={36} />
            </div>
            <div className="mv-content">
              <h3 className="mv-title">Our Vision</h3>
              <p className="mv-desc">
                To build a healthier society where every person receives world-class healthcare with dignity, hope, fast emergency support, and trusted outcomes for better living.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMissionVision;
