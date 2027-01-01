import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Minimal, modern gallery showcase for equipment:
 * clean filter pills, department headings, and clutter-free cards (image + name only).
 */
const EquipmentCatalogSection = ({ groups, allLabel, useShortLabel = false }) => {
  const [selectedDept, setSelectedDept] = useState('all');

  const visibleGroups = useMemo(
    () => (selectedDept === 'all' ? groups : groups.filter((g) => g.id === selectedDept)),
    [groups, selectedDept]
  );

  const totalCount = useMemo(
    () => groups.reduce((acc, g) => acc + g.items.length, 0),
    [groups]
  );

  return (
    <section className="section-padding">
      <div className="container">
        {/* Minimal Animated Filter Pills */}
        <div className="eq-filter-bar-wrap">
          <div className="eq-filter-row" role="tablist" aria-label="Filter equipment by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedDept === 'all'}
              className={`eq-filter-chip ${selectedDept === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedDept('all')}
            >
              {selectedDept === 'all' && (
                <motion.span
                  layoutId="eqFilterPillBg"
                  className="eq-filter-chip-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="eq-filter-chip-text">
                {allLabel} ({totalCount})
              </span>
            </button>

            {groups.map((group) => {
              const isActive = selectedDept === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`eq-filter-chip ${isActive ? 'is-active' : ''}`}
                  onClick={() => setSelectedDept(group.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="eqFilterPillBg"
                      className="eq-filter-chip-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="eq-filter-chip-text">
                    {useShortLabel ? group.shortLabel || group.department : group.department}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Department Sections */}
        <div className="eq-dept-sections">
          {visibleGroups.map((group) => (
            <div key={group.id} id={group.id} className="eq-dept-block">
              <div className="eq-dept-header">
                <h2 className="eq-dept-title">{group.department}</h2>
                <span className="eq-dept-count">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="eq-minimal-grid">
                {group.items.map((device, idx) => (
                  <motion.article
                    key={device.name}
                    className="eq-minimal-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.42,
                      delay: (idx % 3) * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="eq-minimal-stage">
                      <img
                        src={process.env.PUBLIC_URL + (device.image || group.image)}
                        alt={device.name}
                        className="eq-minimal-img"
                        style={
                          device.zoomScale
                            ? { '--eq-base-scale': device.zoomScale }
                            : undefined
                        }
                        loading="lazy"
                      />
                    </div>

                    <div className="eq-minimal-footer">
                      <h3 className="eq-minimal-name">{device.name}</h3>
                    </div>

                    <span className="eq-minimal-bar" aria-hidden="true" />
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentCatalogSection;
