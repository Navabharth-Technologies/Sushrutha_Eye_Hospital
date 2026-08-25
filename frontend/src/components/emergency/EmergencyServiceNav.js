import React from 'react';
import { NavLink } from 'react-router-dom';
import './EmergencyLayout.css';

const EmergencyServiceNav = () => {
  return (
    <div className="emergency-nav-wrapper">
      <div className="emergency-nav-container">
        <NavLink to="/critical-care" className="emergency-nav-link" activeClassName="active">
          Critical Care
        </NavLink>
        <NavLink to="/radiology" className="emergency-nav-link" activeClassName="active">
          Radiology
        </NavLink>
        <NavLink to="/pharmacy" className="emergency-nav-link" activeClassName="active">
          Pharmacy
        </NavLink>
        <NavLink to="/laboratory" className="emergency-nav-link" activeClassName="active">
          Laboratory
        </NavLink>
        <NavLink to="/ambulance" className="emergency-nav-link" activeClassName="active">
          Ambulance
        </NavLink>
      </div>
    </div>
  );
};

export default EmergencyServiceNav;
