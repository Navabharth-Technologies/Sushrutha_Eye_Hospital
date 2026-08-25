import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './SpecialtyFAQ.css';

const SpecialtyFAQ = ({ data }) => {
  const [open, setOpen] = useState(null);

  if (!data.faqs || data.faqs.length === 0) return null;

  return (
    <section className="specialty-faq-section">
      <div className="faq-container">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {data.faqs.map((faq, i) => (
             <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
               <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                 {/* In raw data, FAQs are often unformatted text. We render them directly. */}
                 <span>{faq}</span>
                 {open === i ? <Minus size={20} className="faq-icon" /> : <Plus size={20} className="faq-icon" />}
               </button>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default SpecialtyFAQ;
