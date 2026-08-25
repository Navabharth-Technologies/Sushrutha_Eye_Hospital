import React from 'react';
import EmergencyLayout from '../../components/emergency/EmergencyLayout';
import { emergencyServices } from '../../data/emergencyServicesData';

const Ambulance = () => {
  return (
    <EmergencyLayout 
      data={emergencyServices['ambulance']}
      heroImage="/images/ambulance.jpg"
      pageId="ambulance"
    />
  );
};

export default Ambulance;
