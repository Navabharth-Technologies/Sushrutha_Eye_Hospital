import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, CalendarPlus, Search, ShieldPlus, Ambulance, HeartPulse } from 'lucide-react';
import AppointmentModal from '../AppointmentModal';
import './QuickActions.css';

const actions = [
  {
    title: 'Emergency',
    desc: '24x7 Trauma Care',
    icon: <HeartPulse size={32} />,
    link: '/emergency',
    primary: true
  },
  {
    title: 'Book Appointment',
    desc: 'Schedule a visit',
    icon: <CalendarPlus size={32} />,
    link: '/appointment',
    primary: false
  },
  {
    title: 'Find a Doctor',
    desc: 'Expert specialists',
    icon: <Search size={32} />,
    link: '/doctors',
    primary: false
  },
  {
    title: 'Specialities',
    desc: 'Medical & Surgical',
    icon: <ShieldPlus size={32} />,
    link: '/specialities',
    primary: false
  },
  {
    title: 'Ambulance',
    desc: 'Rapid response',
    icon: <Ambulance size={32} />,
    link: '/services',
    primary: false
  },
  {
    title: 'Services',
    desc: 'Diagnostics & Care',
    icon: <Stethoscope size={32} />,
    link: '/services',
    primary: false
  }
];

const QuickActions = () => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  return (
    <section className="quick-actions-section">
      <div className="container">
        <div className="quick-actions-grid">
          {actions.map((action, index) => {
            if (action.link === '/appointment') {
              return (
                <div 
                  key={index} 
                  onClick={() => setIsAppointmentModalOpen(true)}
                  style={{ cursor: 'pointer' }}
                  className={`action-card-premium ${action.primary ? 'action-primary' : ''}`}
                >
                  <div className="action-icon">
                    {action.icon}
                  </div>
                  <div className="action-content">
                    <h3>{action.title}</h3>
                    <p>{action.desc}</p>
                  </div>
                  <div className="action-arrow">→</div>
                </div>
              );
            }
            
            return (
              <Link 
                key={index} 
                to={action.link} 
                className={`action-card-premium ${action.primary ? 'action-primary' : ''}`}
              >
                <div className="action-icon">
                  {action.icon}
                </div>
                <div className="action-content">
                  <h3>{action.title}</h3>
                  <p>{action.desc}</p>
                </div>
                <div className="action-arrow">→</div>
              </Link>
            );
          })}
        </div>
      </div>
      <AppointmentModal 
        isOpen={isAppointmentModalOpen} 
        onClose={() => setIsAppointmentModalOpen(false)} 
      />
    </section>
  );
};

export default QuickActions;
