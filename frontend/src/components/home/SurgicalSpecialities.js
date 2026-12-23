import React from 'react';
import { Link } from 'react-router-dom';
import { supportiveServices } from '../../data/specialties';
import './SurgicalSpecialities.css';

const topRow = supportiveServices.map((s) => ({
  id: s.slug,
  name: s.name,
  desc: s.shortDesc,
  image: s.image,
  path: s.path,
}));

const bottomRow = [
  {
    id: 'equipments',
    name: 'Our Equipments',
    desc: 'Modern diagnostic and surgical ophthalmic platforms powering accurate evaluation and safe care.',
    image: '/images/sketches/equipments_sketch.png',
    path: '/equipments',
  },
  {
    id: 'insurance',
    name: 'Insurance & Cashless',
    desc: 'Company packages and medical insurance facilities with dedicated desk support.',
    image: '/images/sketches/insurance_sketch.png',
    path: '/insurance',
  },
];

const renderCard = (card) => (
  <Link key={card.id} to={card.path} className="facility-sketch-card">
    <div className="facility-sketch-art-wrap">
      <img
        src={process.env.PUBLIC_URL + card.image}
        alt={card.name}
        className="facility-sketch-art"
      />
    </div>
    <div className="facility-sketch-body">
      <h3 className="facility-sketch-title">{card.name}</h3>
    </div>
  </Link>
);

const SurgicalSpecialities = () => {
  return (
    <section className="surgical-specialities-section section-padding">
      <div className="container">
        <div className="facility-section-header">
          <h4 className="section-subtitle">Total Solutions Under One Roof</h4>
          <h2 className="facility-main-title">Supportive Services, Equipments &amp; Insurance</h2>
        </div>

        {/* Balanced 3-up Supportive Services Sketch Row */}
        <div className="facility-grid-top">
          {topRow.map(renderCard)}
        </div>

        {/* Balanced 2-up Equipments & Insurance Sketch Row */}
        <div className="facility-grid-bottom">
          {bottomRow.map(renderCard)}
        </div>
      </div>
    </section>
  );
};

export default SurgicalSpecialities;
