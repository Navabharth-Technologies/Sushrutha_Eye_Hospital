import React from 'react';
import EmergencyLayout from '../../components/emergency/EmergencyLayout';
import { emergencyServices } from '../../data/emergencyServicesData';

const Pharmacy = () => {
  return (
    <EmergencyLayout 
      data={emergencyServices['pharmacy']}
      heroImage="/images/pharmacy.jpg"
      pageId="pharmacy"
    />
  );
};

export default Pharmacy;
