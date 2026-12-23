import React from 'react';
import { Target, Eye } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import './AboutMissionVision.css';

const AboutMissionVision = () => {
  return (
    <section className="mission-vision-section section-padding">
      <div className="container">
        <div className="mv-grid">
          <div className="mv-card">
            <Eye className="watermark-icon" size={200} />
            <div className="mv-icon-wrapper teal-icon">
              <Eye size={36} />
            </div>
            <div className="mv-content">
              <h3 className="mv-title">Our Vision</h3>
              <p className="mv-desc">{hospitalInfo.vision}</p>
            </div>
          </div>

          <div className="mv-card">
            <Target className="watermark-icon" size={200} />
            <div className="mv-icon-wrapper navy-icon">
              <Target size={36} />
            </div>
            <div className="mv-content">
              <h3 className="mv-title">Our Mission</h3>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'grid', gap: '10px' }}>
                {hospitalInfo.missionPoints.map((pt, i) => (
                  <li key={i} className="mv-desc">{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMissionVision;
