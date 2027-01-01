import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import './PatientGuideSections.css';

const PatientGuideSections = ({ sections = [], heading = 'Complete Patient Guide', subtitle = 'Patient Education' }) => {
  if (!sections || sections.length === 0) return null;

  const padNum = (n) => (n + 1 < 10 ? `0${n + 1}` : `${n + 1}`);

  return (
    <section className="pg-section">
      <div className="container">
        <div className="pg-header text-center">
          <h4 className="section-subtitle">{subtitle}</h4>
          <h2 className="section-title">{heading}</h2>
        </div>

        <div className="pg-chapters">
          {sections.map((sec, idx) => (
            <motion.article
              key={idx}
              className="pg-chapter-row"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="pg-chapter-aside">
                <span className="pg-chapter-num">{padNum(idx)}</span>
                <span className="pg-chapter-bar" aria-hidden="true" />
                <h3 className="pg-chapter-title">{sec.title}</h3>
              </div>

              <div className="pg-chapter-body">
                {sec.paragraphs &&
                  sec.paragraphs.map((p, i) => (
                    <p key={i} className="pg-text">
                      {p}
                    </p>
                  ))}

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="pg-bullets">
                    {sec.bullets.map((b, i) => (
                      <li key={i}>
                        <CheckCircle2 size={16} className="pg-bullet-icon" />
                        <span>
                          {typeof b === 'string' ? (
                            b
                          ) : (
                            <>
                              <strong>{b.label}:</strong> {b.text}
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.steps && sec.steps.length > 0 && (
                  <div className="pg-steps">
                    {sec.steps.map((st, i) => (
                      <div key={i} className="pg-step">
                        <span className="pg-step-num">{i + 1}</span>
                        <div>
                          <strong className="pg-step-title">{st.title}</strong>
                          <p className="pg-step-desc">{st.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {sec.table && (
                  <div className="pg-table-wrap">
                    <table className="pg-table">
                      <thead>
                        <tr>
                          {sec.table.headers.map((h, i) => (
                            <th key={i}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.note && (
                  <div className="pg-note">
                    <Info size={17} className="pg-note-icon" />
                    <span>{sec.note}</span>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PatientGuideSections;
