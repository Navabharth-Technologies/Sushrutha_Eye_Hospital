import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Stethoscope,
  GraduationCap,
  Clock,
  FileText,
  ChevronDown,
} from 'lucide-react';
import './DoctorCard.css';

const getInitials = (name) => {
  const cleaned = name.replace(/^Dr\.?\s+/i, '').trim();
  const parts = cleaned.split(/\s+/).filter((p) => p.length > 1 || partsCountFallback(cleaned));
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
};

const partsCountFallback = (str) => str.split(/\s+/).length <= 2;

const DoctorCard = ({ doctor }) => {
  const [expanded, setExpanded] = useState(false);

  const timeline = doctor.experienceTimeline || [];
  const expertise = doctor.expertise || [];
  const memberships = doctor.memberships || [];
  const hasBiodata = timeline.length > 0 || expertise.length > 0 || memberships.length > 0;
  const visibleTimeline = expanded ? timeline : timeline.slice(0, 3);
  const hasMore = timeline.length > 3 || memberships.length > 0;

  return (
    <article className="doc-modern-card">
      {/* Midnight-Navy Editorial Header with Photo Slot */}
      <div className="doc-card-head">
        <div className="doc-avatar-frame">
          {doctor.image ? (
            <img
              src={process.env.PUBLIC_URL + doctor.image}
              alt={doctor.name}
              className="doc-avatar-img"
              loading="lazy"
            />
          ) : (
            <div className="doc-avatar-fallback" aria-hidden="true">
              <span>{getInitials(doctor.name)}</span>
              <small>Photo Soon</small>
            </div>
          )}
        </div>

        <div className="doc-head-info">
          <div className="doc-head-pills">
            <span className="doc-specialty-pill">{doctor.specialty}</span>
            {doctor.isExecutiveLeadership && (
              <span className="doc-leader-pill">Executive Leadership</span>
            )}
          </div>
          <h3 className="doc-name">{doctor.name}</h3>
          {doctor.designation && (
            <p className="doc-designation">
              <Stethoscope size={14} />
              <span>{doctor.designation}</span>
            </p>
          )}
        </div>
      </div>

      <span className="doc-head-seam" aria-hidden="true" />

      {/* Crisp Structured Body */}
      <div className="doc-card-body">
        <div className="doc-spec-grid">
          <div className="doc-spec-tile">
            <span className="doc-spec-label">
              <GraduationCap size={14} /> Qualification
            </span>
            <p className="doc-spec-value">{doctor.qualifications}</p>
          </div>

          <div className="doc-spec-tile">
            <span className="doc-spec-label">
              <Clock size={14} /> Experience
            </span>
            <p className="doc-spec-value">{doctor.experience}</p>
          </div>
        </div>

        {/* Clean Compact Biodata (Timeline, Expertise & Memberships — No Short Bio) */}
        <div className="doc-biodata-box">
          <div className="doc-biodata-header">
            <span className="doc-biodata-title">
              <FileText size={14} /> Biodata
            </span>
            {hasMore && (
              <button
                type="button"
                className="doc-biodata-toggle"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
              >
                <span>{expanded ? 'Show Less' : 'Full Biodata'}</span>
                <ChevronDown
                  size={14}
                  style={{
                    transform: expanded ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.25s ease',
                  }}
                />
              </button>
            )}
          </div>

          {hasBiodata ? (
            <div className="doc-biodata-content">
              {visibleTimeline.length > 0 && (
                <ul className="doc-timeline-list">
                  {visibleTimeline.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {expertise.length > 0 && (
                <div className="doc-tag-row">
                  <span className="doc-tag-label">Expertise:</span>
                  {expertise.map((exp, i) => (
                    <span key={i} className="doc-expertise-chip">
                      {exp}
                    </span>
                  ))}
                </div>
              )}

              {(expanded || timeline.length <= 3) && memberships.length > 0 && (
                <p className="doc-memberships-line">
                  <strong>Memberships &amp; Fellowships:</strong> {memberships.join(' • ')}
                </p>
              )}
            </div>
          ) : (
            <p className="doc-biodata-empty">Biodata details to be updated.</p>
          )}
        </div>

        {/* Sleek Pill Actions */}
        <div className="doc-card-actions">
          <Link to={`/doctors/${doctor.id}`} className="doc-btn-outline">
            View Profile
          </Link>
          <Link to="/contact" className="doc-btn-primary">
            <span>Book Appointment</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default DoctorCard;
