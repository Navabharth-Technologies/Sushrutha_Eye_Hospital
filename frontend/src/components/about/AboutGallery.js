import React from 'react';
import './AboutGallery.css';

const galleryPhotos = [
  {
    src: '/images/hospital/hospital_exterior.jpg',
    title: 'Sushrutha Eye Hospital, Mysuru',
    tag: 'Hospital Campus',
  },
  {
    src: '/images/hospital/hospital_reception.jpg',
    title: 'Main Reception & Patient Desk',
    tag: 'Patient Care',
  },
  {
    src: '/images/hospital/waiting_lounge.jpg',
    title: 'Spacious Patient Waiting Lounge',
    tag: 'Comfort',
  },
  {
    src: '/images/hospital/slit_lamp_exam.jpg',
    title: 'OPD Slit-Lamp Eye Evaluation',
    tag: 'Diagnostics',
  },
  {
    src: '/images/hospital/ot_laser_suite.jpg',
    title: 'Refractive Laser Suite',
    tag: 'Laser Vision',
  },
  {
    src: '/images/hospital/ot_microsurgery.jpg',
    title: 'Modular Microsurgery Theatre',
    tag: 'Surgical Care',
  },
  {
    src: '/images/hospital/ot_team.jpg',
    title: 'Dedicated Surgical & OT Team',
    tag: 'Clinical Team',
  },
  {
    src: '/images/hospital/full_team.jpg',
    title: 'The Sushrutha Eye Hospital Family',
    tag: 'Since 1993',
  },
];

const AboutGallery = () => {
  return (
    <section className="about-gallery section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Inside Our Hospital</h4>
          <h2 className="section-title">Facilities, Operation Theatres &amp; Team</h2>
          <p className="about-gallery-sub">
            A glimpse into our Dewans Road hospital campus, modern diagnostic clinics, modular operation theatres, and dedicated care team.
          </p>
        </div>

        <div className="about-gallery-grid">
          {galleryPhotos.map((item, idx) => (
            <figure key={idx} className="about-gallery-card">
              <div className="about-gallery-img-wrap">
                <img
                  src={process.env.PUBLIC_URL + item.src}
                  alt={item.title}
                  loading="lazy"
                />
                <span className="about-gallery-tag">{item.tag}</span>
              </div>
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutGallery;
