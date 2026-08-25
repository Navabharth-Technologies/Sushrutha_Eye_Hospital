import React from 'react';
import EmergencyLayout from '../../components/emergency/EmergencyLayout';
import { emergencyServices } from '../../data/emergencyServicesData';

const Radiology = () => {
  return (
    <EmergencyLayout 
      data={emergencyServices['radiology']}
      heroImage="/images/radiology.jpg"
      pageId="radiology"
    />
  );
};

export default Radiology;
