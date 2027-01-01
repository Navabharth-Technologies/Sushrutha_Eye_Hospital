import React from 'react';
import { Link } from 'react-router-dom';
import { Award, GraduationCap, Clock, ArrowUpRight, Stethoscope } from 'lucide-react';
import { doctorsData } from '../../data/doctorsData';
import './AboutLeadership.css';

const getInitials = (name) => {
  const cleaned = name.replace(/^Dr\.?\s+/i, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
};

const AboutLeadership = () => {
  const leaders = doctorsData.filter((doc) => doc.isExecutiveLeadership);

  return (
    <section className="about-leadership section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Guiding Vision</h4>
          <h2 className="section-title">Executive Leadership</h2>
          <p className="about-leadership-sub">
            Stewarding clinical excellence, ethical ophthalmology, and compassionate patient care at Sushrutha Eye Hospital since 1993.
          </p>
        </div>

        <div className="about-leadership-grid">
          {leaders.map((leader) => (
            <article key={leader.id} className="leader-card">
              <span className="leader-card-seam" aria-hidden="true" />
              <div className="leader-card-top">
                <div className="leader-avatar">
                  <span>{getInitials(leader.name)}</span>
                </div>
                <div className="leader-identity">
                  <span className="leader-badge">
                    <Award size={13} />
                    <span>Executive Leadership</span>
                  </span>
                  <h3>{leader.name}</h3>
                  <p className="leader-role">
                    <Stethoscope size={14} />
                    <span>{leader.designation}</span>
                  </p>
                </div>
              </div>

              <div className="leader-meta-grid">
                <div className="leader-meta-box">
                  <span className="leader-meta-label">
                    <GraduationCap size={14} /> Qualification
                  </span>
                  <p>{leader.qualifications}</p>
                </div>
                <div className="leader-meta-box">
                  <span className="leader-meta-label">
                    <Clock size={14} /> Experience
                  </span>
                  <p>{leader.experience}</p>
                </div>
              </div>

              <div className="leader-card-footer">
                <Link to={`/doctors/${leader.id}`} className="leader-profile-link">
                  <span>View Full Profile</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutLeadership;
