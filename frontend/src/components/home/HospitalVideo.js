import React from 'react';
import './HospitalVideo.css';

const HospitalVideo = () => {
  // Extracting video ID from the provided URL: https://youtu.be/P2bE-KuTWK8?si=D8JZdF7km4zlnbs_
  const videoId = 'P2bE-KuTWK8';

  return (
    <section className="hospital-video-section section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">Take a Tour</h4>
          <h2 className="section-title">Experience Northwest Hospital</h2>
        </div>
        
        <div className="video-container-wrapper">
          <div className="video-responsive">
            <iframe 
              src={`https://www.youtube.com/embed/${videoId}?rel=0&showinfo=0&autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0`} 
              title="Northwest Hospital Tour" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen>
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HospitalVideo;
