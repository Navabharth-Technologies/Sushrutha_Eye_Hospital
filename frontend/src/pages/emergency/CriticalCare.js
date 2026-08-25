import React from 'react';
import EmergencyLayout from '../../components/emergency/EmergencyLayout';
import { emergencyServices } from '../../data/emergencyServicesData';

const CriticalCare = () => {
  return (
    <EmergencyLayout 
      data={emergencyServices['critical-care']}
      heroImage="/images/critical_care.jpg"
      pageId="critical-care"
    />
  );
};

export default CriticalCare;
