import React from 'react';
import { NavLink } from 'react-router-dom';
import './MedicalSpecialtyNav.css';

const specialties = [
  { name: 'General Medicine', path: '/general-medicine' },
  { name: 'Paediatrics', path: '/paediatrics' },
  { name: 'Neurology', path: '/neurology' },
  { name: 'Medical Oncology', path: '/medical-oncology' },
  { name: 'Nephrology', path: '/nephrology' },
  { name: 'Endocrinology', path: '/endocrinology' },
  { name: 'Dermatology', path: '/dermatology' },
  { name: 'Gastroenterology', path: '/gastroenterology' }
];

const MedicalSpecialtyNav = () => {
  return (
    <div className="specialty-nav-wrapper">
      <div className="specialty-nav-container">
        <div className="specialty-nav-scroll">
          {specialties.map(spec => (
            <NavLink key={spec.path} to={spec.path} className={({isActive}) => isActive ? "specialty-nav-link active" : "specialty-nav-link"}>
              {spec.name}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};
export default MedicalSpecialtyNav;
