import React, { useState, useEffect } from 'react';
import { Microscope, HeartPulse, Star, ChevronDown } from 'lucide-react';
import './MasterSectionAccordion.css';

const MasterSectionAccordion = ({ data }) => {
  const sections = [];

  if (data.technology && data.technology.length > 0) {
    sections.push({
      id: 'technology',
      title: 'Technology & Facilities',
      icon: <Microscope size={28} />,
      content: data.technology
    });
  }

  if (data.conditions && data.conditions.length > 0) {
    sections.push({
      id: 'conditions',
      title: 'Conditions Supported',
      icon: <HeartPulse size={28} />,
      content: data.conditions
    });
  }

  if (data.benefits && data.benefits.length > 0) {
    sections.push({
      id: 'benefits',
      title: 'Benefits',
      icon: <Star size={28} />,
      content: data.benefits
    });
  }

  if (data.preConsultation && data.preConsultation.length > 0) {
    sections.push({
      id: 'pre-consultation',
      title: 'Pre-Consultation Guidelines',
      icon: <Star size={28} />,
      content: data.preConsultation
    });
  }

  if (data.duringConsultation && data.duringConsultation.length > 0) {
    sections.push({
      id: 'during-consultation',
      title: 'What to Expect During a Consultation',
      icon: <Star size={28} />,
      content: data.duringConsultation
    });
  }

  if (data.postConsultation && data.postConsultation.length > 0) {
    sections.push({
      id: 'post-consultation',
      title: 'Post-Consultation Care Guidelines',
      icon: <Star size={28} />,
      content: data.postConsultation
    });
  }

  const [activeSection, setActiveSection] = useState(sections.length > 0 ? sections[0].id : null);

  useEffect(() => {
    setActiveSection(sections.length > 0 ? sections[0].id : null);
  }, [data]);

  if (sections.length === 0) return null;

  return (
    <div className="master-accordion-wrapper">
      <div className="master-accordion-container">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          
          return (
            <div 
              key={section.id} 
              className={`master-accordion-item ${isActive ? 'active' : ''}`}
            >
              <button 
                className="master-accordion-header"
                onClick={() => setActiveSection(isActive ? null : section.id)}
                aria-expanded={isActive}
              >
                <div className="master-header-left">
                  <div className={`master-header-icon ${isActive ? 'active-icon' : ''}`}>
                    {section.icon}
                  </div>
                  <h2 className="master-header-title">{section.title}</h2>
                </div>
                <div className={`master-header-chevron ${isActive ? 'rotated' : ''}`}>
                  <ChevronDown size={24} />
                </div>
              </button>
              
              <div className="master-accordion-body">
                <div className="master-accordion-content">
                  <div className="em-list-grid">
                    {section.content.map((item, idx) => (
                      <div className="em-list-item-horizontal" key={idx}>
                        <div className="em-list-icon-left">
                          {section.icon}
                        </div>
                        <div className="em-list-content-right">
                          <h3 className="em-list-title-horiz">{item.title}</h3>
                          <p className="em-list-desc-horiz">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MasterSectionAccordion;
