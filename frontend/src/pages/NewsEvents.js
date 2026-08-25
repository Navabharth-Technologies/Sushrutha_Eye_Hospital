import React, { useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { newsEventsData } from '../data/newsEventsData';
import './NewsEvents.css';

const NewsEvents = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "News & Events - Northwest Hospital";
  }, []);

  return (
    <div className="news-page">
      {/* Gallery Content Section */}
      <div className="news-gallery-section container">
        
        {/* Inauguration Section */}
        <div className="gallery-category">
          <h2 className="gallery-section-title">Inauguration</h2>
          <div className="news-gallery-grid">
            {newsEventsData.inauguration.map((item) => (
              <Tilt key={item.id} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={1500} glareEnable={true} glareMaxOpacity={0.3} glareBorderRadius="12px">
                <div className="gallery-item">
                  <img src={process.env.PUBLIC_URL + item.image} alt={item.alt} />
                </div>
              </Tilt>
            ))}
          </div>
        </div>

        {/* Events Section */}
        <div className="gallery-category">
          <h2 className="gallery-section-title">Events</h2>
          <div className="news-gallery-grid">
            {newsEventsData.events.map((item) => (
              <Tilt key={item.id} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={1500} glareEnable={true} glareMaxOpacity={0.3} glareBorderRadius="12px">
                <div className="gallery-item">
                  <img src={process.env.PUBLIC_URL + item.image} alt={item.alt} />
                </div>
              </Tilt>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default NewsEvents;
