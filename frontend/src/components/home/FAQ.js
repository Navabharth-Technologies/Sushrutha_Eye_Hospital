import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    q: 'Since when has Sushrutha Eye Hospital been serving Mysuru?',
    a: "Sushrutha Eye Hospital was established in 1993 by Founder Dr. C. A. Padma Prabhu and is among Mysuru's earliest dedicated eye hospitals, offering over three decades of ethical, compassionate, and affordable eye care.",
  },
  {
    q: 'What clinical eye services are available at Sushrutha Eye Hospital?',
    a: 'We offer comprehensive clinical eye care services: Cataract Surgery, Myopia Treatment, Refractive Surgeries (LASIK & PRK), Glaucoma, Cornea, Retina (including diabetic eye care), Uvea, Pediatric & Squint, Orbit, Oncology and Oculoplasty, and Contact Lens Clinic.',
  },
  {
    q: 'Are pharmacy, opticals, and laboratory services available in-house?',
    a: 'Yes. Sushrutha Pharma, Sushrutha Opticals, and our diagnostic Laboratory are all available under one roof so you can complete consultations, tests, eye drops, and eyewear conveniently in one visit.',
  },
  {
    q: 'Do you provide cataract surgery post-op instructions in Kannada and English?',
    a: 'Yes. Official post-operative instruction videos in both English and Kannada are available directly on our website—on both the Home page and the Cataract Surgery service page.',
  },
  {
    q: 'How can I book an appointment at Sushrutha Eye Hospital?',
    a: 'Please click any "Book Appointment" button to visit our Contact Us page and send an enquiry, or call us directly at +91 98807 89722 or +91 96112 91937 (also available on WhatsApp at 9880789722).',
  },
  {
    q: 'Do you accept medical insurance and company packages?',
    a: 'Yes. Sushrutha Eye Hospital offers company packages and medical insurance facilities. Visit our Insurance & Cashless page or call reception at +91 98807 89722 to confirm eligibility before your visit.',
  },
  {
    q: 'Where is Sushrutha Eye Hospital located?',
    a: 'We are located at 313, Dewans Road, near Marimallappa College, Dewans mohalla, Chamrajpura, Mysuru, Karnataka 570004.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="faq-section section-padding bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Got Questions?</h4>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="faq-container">
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className={`faq-item ${isOpen ? 'active' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => toggleFAQ(index)}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>
                  <div className="faq-answer-wrapper">
                    <div className="faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
