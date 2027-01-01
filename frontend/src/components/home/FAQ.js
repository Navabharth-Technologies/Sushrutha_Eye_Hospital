import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    q: 'Which is the number one eye hospital in Mysuru?',
    a: "Founded in 1993 by Dr. C. A. Padma Prabhu, Sushrutha Eye Hospital is one of Mysuru's earliest and most trusted dedicated eye care centres—known for over 30 years of ethical, comprehensive, and affordable eye care across cataract surgery (3 Lakh+ surgeries), refractive surgery (50K+ surgeries), retina, glaucoma, cornea, uvea, oculoplasty, and paediatric ophthalmology.",
  },
  {
    q: 'What services does Sushrutha Eye Hospital (SEH) offer?',
    a: 'We offer comprehensive clinical eye care including Cataract Surgery, Refractive Surgeries (TransPRK, LASIK Xtra, Phakic IOL), Glaucoma, Cornea & Keratoconus, Retina, Uvea, Pediatric & Squint, Orbit, Oncology and Oculoplasty, and Contact Lens Clinic—plus in-house Sushrutha Pharma, Sushrutha Opticals, Laboratory services, and Our Equipments under one roof.',
  },
  {
    q: 'What insurance plans do you accept and what are the payment options?',
    a: 'We offer cashless treatment facilities through our empanelled health insurance companies (including HDFC ERGO, SBI General, TATA AIG, Star Health, ICICI Lombard, Bajaj General, and more) and 15 leading TPAs. For eligibility, documentation, and payment guidance, visit our Insurance & Cashless page or contact our Insurance Desk (+91-8971705138 / +91-8951175590 / +91-99009 81426).',
  },
  {
    q: "What is the hospital's approach to patient care and treatment?",
    a: 'At Sushrutha, we believe every patient deserves attentive care, accurate diagnosis, and personalised treatment. Our focus is on ethical, transparent, and affordable eye care—explaining options clearly and guiding patients from their first consultation through recovery.',
  },
  {
    q: 'Can we visit SEH without appointments?',
    a: 'Yes, both walk-in visits and prior appointments are welcome during hospital hours (Monday to Saturday: 9:30 AM – 6:30 PM; Sunday: 9:30 AM – 2:00 PM). Calling ahead helps minimise waiting time.',
  },
  {
    q: 'Are there non-surgical options for vision correction?',
    a: 'Yes. Depending on your eye condition and prescription, non-surgical options include prescription spectacles (available in-house at Sushrutha Opticals) and soft, toric, RGP, scleral, or specialty contact lenses fitted at our Contact Lens Clinic.',
  },
  {
    q: 'How can I schedule an appointment with an eye specialist?',
    a: 'Click any "Book Appointment" button to visit our Contact Us page and send an enquiry via WhatsApp, or call Appointment Enquiry at +91 98807 89722 or +91 96112 91937.',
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
