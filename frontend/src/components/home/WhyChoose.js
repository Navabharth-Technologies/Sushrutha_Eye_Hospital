import React from 'react';
import { ShieldCheck, Stethoscope, Clock, Monitor, Building2, Heart } from 'lucide-react';
import './WhyChoose.css';

const features = [
  {
    icon: <ShieldCheck size={32} />,
    title: "Accredited & Quality Assured Care",
    desc: "We follow recognized healthcare standards to ensure safety, ethics, and consistent clinical excellence across every department."
  },
  {
    icon: <Stethoscope size={32} />,
    title: "Experienced Medical Specialists",
    desc: "Our doctors and surgeons deliver expert care through proven experience in medical, surgical, trauma, and critical care services."
  },
  {
    icon: <Clock size={32} />,
    title: "24×7 Trauma & Emergency Services",
    desc: "Round-the-clock emergency care supported by rapid response teams, critical care units, and advanced diagnostic facilities."
  },
  {
    icon: <Monitor size={32} />,
    title: "Advanced Medical Technology",
    desc: "Modern operation theatres, intensive care units, and advanced imaging enable accurate diagnosis and effective treatment."
  },
  {
    icon: <Building2 size={32} />,
    title: "Comprehensive Care Under One Roof",
    desc: "Emergency, diagnostics, surgery, critical care, and recovery services are seamlessly delivered at one location."
  },
  {
    icon: <Heart size={32} />,
    title: "Personalized Patient-Centric Care",
    desc: "Individualized treatment plans, compassionate attention, and continuous support from admission through recovery."
  }
];

const WhyChoose = () => {
  return (
    <section className="why-choose-section section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Our Promise</h4>
          <h2 className="section-title">Why Choose Northwest Hospital</h2>
        </div>

        <div className="why-choose-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="why-card">
              <div className="why-card-bg-number">0{idx + 1}</div>
              <div className="why-icon">
                {feature.icon}
              </div>
              <h3 className="why-title">{feature.title}</h3>
              <p className="why-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
