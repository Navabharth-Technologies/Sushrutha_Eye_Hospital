import React from 'react';
import { Activity, HeartPulse, Stethoscope, Microscope, ShieldCheck, Zap, PlusSquare } from 'lucide-react';
import './ServiceMarquee.css';

const serviceIcons = [
  <Activity size={28} />,
  <HeartPulse size={28} />,
  <Stethoscope size={28} />,
  <Microscope size={28} />,
  <ShieldCheck size={28} />,
  <Zap size={28} />,
  <PlusSquare size={28} />
];

const ServiceMarquee = ({ services }) => {
  if (!services || services.length === 0) return null;

  // Duplicate the services array to create a seamless infinite loop
  const loopItems = [...services, ...services, ...services];

  return (
    <div className="service-marquee-wrapper">
      <div className="service-marquee-track">
        {loopItems.map((svc, idx) => {
          // Determine the correct icon for this service (before duplication scaling)
          const originalIdx = idx % services.length;
          const icon = serviceIcons[originalIdx % serviceIcons.length];

          return (
            <div className="service-marquee-card" key={idx}>
              <div className="service-card-icon">
                {icon}
              </div>
              <h3 className="service-card-title">{svc.title}</h3>
              <p className="service-card-desc">{svc.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceMarquee;
