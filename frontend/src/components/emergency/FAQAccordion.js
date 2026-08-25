import React, { useState, useEffect } from 'react';
import './EmergencyLayout.css';

const FAQAccordion = ({ faqs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [faqs]);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="em-faq-container">
      {faqs.map((faq, index) => (
        <div 
          key={index} 
          className={`em-faq-item ${activeIndex === index ? 'active' : ''}`}
        >
          <div className="em-faq-question" onClick={() => toggleFaq(index)}>
            {faq.question}
            <i className="fas fa-chevron-down"></i>
          </div>
          <div className="em-faq-answer">
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;
