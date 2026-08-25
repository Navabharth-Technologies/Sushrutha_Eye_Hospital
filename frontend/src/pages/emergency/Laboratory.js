import React from 'react';
import EmergencyLayout from '../../components/emergency/EmergencyLayout';
import { emergencyServices } from '../../data/emergencyServicesData';

const Laboratory = () => {
  return (
    <EmergencyLayout 
      data={emergencyServices['laboratory']}
      heroImage="/images/laboratory.jpg"
      pageId="laboratory"
    />
  );
};

export default Laboratory;
