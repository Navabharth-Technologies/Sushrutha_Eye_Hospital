import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    q: "Is Northwest Hospital available for emergencies 24×7?",
    a: "Yes, Northwest Hospital offers 24×7 emergency and trauma care in Bangalore. Our emergency department is fully equipped with on-site doctors, trained nursing staff, critical care units, advanced diagnostics, and ambulance support. This ensures immediate medical attention for accidents, injuries, and life-threatening conditions at any time."
  },
  {
    q: "What type of emergencies does Northwest Hospital treat?",
    a: "Northwest Hospital treats a wide range of emergencies including road traffic accidents, fractures, head injuries, trauma cases, cardiac emergencies, strokes, medical and surgical emergencies. Our multidisciplinary emergency team works swiftly with diagnostic and critical care support to stabilize patients and deliver timely, life-saving treatment."
  },
  {
    q: "Where is Northwest Hospital located in Bangalore?",
    a: "Northwest Hospital is located in Rajajinagar, Bangalore, conveniently situated below Rajajinagar Metro Station. The central location allows easy access for patients from across Bangalore, especially during emergencies, ensuring faster response times and timely medical care when every minute matters."
  },
  {
    q: "Does the hospital have ICU and critical care facilities?",
    a: "Yes, Northwest Hospital is equipped with state-of-the-art Intensive Care Units (ICUs) and critical care facilities, including neonatal ICU services. Our ICUs are supported by experienced intensivists, round-the-clock monitoring, advanced life-support systems, and strict safety protocols to manage critically ill patients effectively."
  },
  {
    q: "What diagnostic services are available at Northwest Hospital?",
    a: "Northwest Hospital offers comprehensive diagnostic and support services including radiology, laboratory investigations, and pharmacy services. Having these essential services enables faster and more accurate diagnosis, helping doctors initiate timely treatment, especially in emergency and critical care situations."
  },
  {
    q: "Does Northwest Hospital have experienced doctors and specialists?",
    a: "Yes, Northwest Hospital is supported by experienced doctors across 40+ medical and surgical specialties. Our specialists are trained at reputed national and international institutions and follow evidence-based medical practices. This ensures patients receive accurate diagnosis, safe treatment, and compassionate care across all departments."
  },
  {
    q: "Is Northwest Hospital equipped for trauma and accident care?",
    a: "Absolutely. Northwest Hospital is a specialized trauma and accident emergency hospital in Bangalore. We are equipped with emergency operation theatres, advanced imaging, blood bank access, ICU support, and trained trauma teams, ensuring rapid assessment and treatment for accident and injury-related emergencies."
  },
  {
    q: "Does the hospital offer affordable and accessible treatment?",
    a: "Yes, Northwest Hospital is committed to delivering high-quality healthcare that is affordable and accessible. We focus on transparent treatment plans, ethical medical practices, and cost-effective care without compromising safety or clinical outcomes, making advanced healthcare accessible to patients from all backgrounds."
  },
  {
    q: "Can I book an appointment or contact the hospital easily?",
    a: "Yes, patients can easily contact Northwest Hospital by phone or walk in directly. Our front-desk and patient support teams assist with appointments, emergency admissions, and treatment guidance, ensuring a smooth and stress-free experience for patients and their families."
  },
  {
    q: "Why should I choose Northwest Hospital for my treatment?",
    a: "Northwest Hospital combines advanced medical infrastructure, 24×7 emergency services, experienced specialists, modern diagnostics, and compassionate patient care. Our patient-first approach, strong focus on trauma and critical care, and commitment to safety make us a trusted healthcare destination in Bangalore."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(-1);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="faq-section section-padding bg-light">
      <div className="container faq-container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Common Questions</h4>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
            >
              <button 
                className="faq-question" 
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.q}</span>
                {openIndex === index ? 
                  <ChevronUp className="faq-icon" size={24} /> : 
                  <ChevronDown className="faq-icon" size={24} />
                }
              </button>
              <div className="faq-answer-wrapper">
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
