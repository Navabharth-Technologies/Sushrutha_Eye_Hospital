import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './InteractiveFeatureList.css';

const InteractiveFeatureList = ({ items, icon, themeColor = 'teal' }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  if (!items || items.length === 0) return null;

  return (
    <div className={`em-interactive-list theme-${themeColor}`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div 
            key={idx} 
            className={`em-interactive-item ${isOpen ? 'open' : ''}`}
          >
            <button 
              className="em-interactive-header" 
              onClick={() => toggleItem(idx)}
              aria-expanded={isOpen}
            >
              <h3 className="em-interactive-title">{item.title}</h3>
              <div className="em-interactive-chevron">
                <ChevronDown size={20} />
              </div>
            </button>
            <div className="em-interactive-body">
              <div className="em-interactive-content">
                <div className="em-interactive-icon">
                  {icon}
                </div>
                <p className="em-interactive-desc">{item.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default InteractiveFeatureList;
