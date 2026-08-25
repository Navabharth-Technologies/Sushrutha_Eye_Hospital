import React, { useRef, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './SurgicalSpecialities.css';

const surgicalSpecialitiesList = [
  { id: 1, name: 'General Surgery', desc: 'Comprehensive surgical care', image: '/images/specialities/general_surgery.jpg' },
  { id: 2, name: 'Paediatric Surgery', desc: 'Surgical care for children', image: '/images/specialities/paediatric_surgery.jpg' },
  { id: 3, name: 'Orthopedic Surgery', desc: 'Treatment for musculoskeletal issues', image: '/images/specialities/orthopedic_surgery_new.jpg' },
  { id: 4, name: 'Plastic Surgery', desc: 'Reconstructive procedures', image: '/images/specialities/plastic_surgery_new.jpg' },
  { id: 5, name: 'OBG & Gynaecology', desc: 'Women\'s health and maternity', image: '/images/specialities/obg_gynaecology.jpg' },
  { id: 6, name: 'Neuro Surgery', desc: 'Brain and spinal cord surgery', image: '/images/specialities/neuro_surgery.jpg' },
  { id: 7, name: 'Surgical Oncology', desc: 'Surgical cancer treatments', image: '/images/specialities/surgical_oncology.jpg' },
  { id: 8, name: 'ENT Surgery', desc: 'Ear, nose, and throat procedures', image: '/images/specialities/ent_surgery.jpg' },
  { id: 9, name: 'Urology', desc: 'Urinary tract and male reproductive care', image: '/images/specialities/urology.jpg' },
  { id: 10, name: 'Vascular Surgery', desc: 'Blood vessel interventions', image: '/images/specialities/vascular_surgery.jpg' },
  { id: 11, name: 'Pulmonology', desc: 'Respiratory and lung care', image: '/images/specialities/pulmonology.jpg' },
  { id: 12, name: 'Ophthalmology', desc: 'Comprehensive eye surgeries', image: '/images/specialities/ophthalmology.jpg' },
  { id: 13, name: 'Critical Care Medicine', desc: 'Intensive monitoring and life support', image: '/images/specialities/critical_care_new.jpg' },
  { id: 14, name: 'Interventional Radiology', desc: 'Image-guided procedures', image: '/images/specialities/interventional_radiology.jpg' },
  { id: 15, name: 'Rheumatology', desc: 'Autoimmune and joint disorders', image: '/images/specialities/rheumatology.jpg' },
  { id: 16, name: 'Craniomaxillofacial Surgery', desc: 'Facial and skull reconstruction', image: '/images/specialities/craniomaxillofacial_surgery.jpg' },
  { id: 17, name: 'Anesthesiology', desc: 'Perioperative care and pain management', image: '/images/specialities/anesthesiology.jpg' },
  { id: 18, name: 'Pain & Palliative Medicine', desc: 'Pain management and supportive care', image: '/images/specialities/pain_palliative.jpg' },
  { id: 19, name: 'Vascular & Endovascular Surgery', desc: 'Minimally invasive vascular procedures', image: '/images/specialities/vascular_endovascular.jpg' },
  { id: 20, name: 'Surgical Gastroenterology', desc: 'Digestive tract surgeries', image: '/images/specialities/surgical_gastroenterology.jpg' }
];

const SurgicalSpecialities = () => {
  const scrollContainerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll logic
  useEffect(() => {
    let intervalId;
    if (!isHovered && scrollContainerRef.current) {
      intervalId = setInterval(() => {
        if (scrollContainerRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
          // If we reach the end, smoothly scroll back to start (or snap back)
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' }); // Scroll by one card width
          }
        }
      }, 3000); // Scroll every 3 seconds
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isHovered]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="surgical-specialities-section section-padding">
      <div className="container" style={{ position: 'relative' }}>
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Comprehensive Surgical Care</h4>
          <h2 className="section-title">Our Surgical & Allied Specialities</h2>
        </div>

        <div className="carousel-wrapper" 
             onMouseEnter={() => setIsHovered(true)} 
             onMouseLeave={() => setIsHovered(false)}>
          
          <button className="carousel-control prev" onClick={scrollLeft} aria-label="Previous">
            <ArrowLeft size={24} />
          </button>

          <div className="carousel-container" ref={scrollContainerRef}>
            {surgicalSpecialitiesList.map((spec) => (
              <div key={spec.id} className="surgical-card">
                <div className="surgical-card-img-placeholder">
                  {spec.image ? (
                    <img src={process.env.PUBLIC_URL + spec.image} alt={spec.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span className="placeholder-text">Image Pending</span>
                  )}
                </div>
                <div className="surgical-card-content">
                  <h3 className="surgical-card-title">{spec.name}</h3>
                  <p className="surgical-card-desc">{spec.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-control next" onClick={scrollRight} aria-label="Next">
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SurgicalSpecialities;
