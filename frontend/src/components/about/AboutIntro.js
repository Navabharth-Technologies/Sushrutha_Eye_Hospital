import React from 'react';
import './AboutIntro.css';
import { Clock, Activity, ShieldCheck, Users, HeartHandshake } from 'lucide-react';

const AboutIntro = () => {
  return (
    <section className="about-intro section-padding">
      <div className="container">
        <div className="about-intro-grid">
          <div className="about-intro-text">
            <h4 className="section-subtitle">Who We Are</h4>
            <h2 className="section-title">Compassionate Care in Critical Moments</h2>
            <div className="intro-text-body">
              <p>
                We know that emergencies can happen suddenly and leave families worried and confused. That’s why our hospital is prepared for rapid emergency response, prompt diagnosis, and timely treatment guided by experienced doctors and specialists.
              </p>
              <p className="mt-3">
                Whether it’s an accident, injury, severe pain, or a sudden medical condition, patients receive immediate attention with compassion and care.
              </p>
            </div>
          </div>
          
          <div className="about-intro-highlights-grid">
            <div className="highlight-card">
              <Clock className="highlight-icon" />
              <h5>Rapid Emergency Response</h5>
            </div>
            <div className="highlight-card">
              <Activity className="highlight-icon" />
              <h5>Prompt Diagnosis</h5>
            </div>
            <div className="highlight-card">
              <ShieldCheck className="highlight-icon" />
              <h5>Timely Treatment</h5>
            </div>
            <div className="highlight-card">
              <Users className="highlight-icon" />
              <h5>Experienced Specialists</h5>
            </div>
            <div className="highlight-card highlight-card-wide">
              <HeartHandshake className="highlight-icon" />
              <h5>Compassionate Care</h5>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
