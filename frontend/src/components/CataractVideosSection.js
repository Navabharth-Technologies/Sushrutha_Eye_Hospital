import React, { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import './CataractVideosSection.css';

const CataractVideosSection = ({
  subtitle = 'Patient Guidance',
  title = 'Cataract Surgery Post-Op Instructions',
  description = 'Official step-by-step post-operative care videos from Sushrutha Eye Hospital in both English and Kannada.',
  sectionId = 'post-op-videos',
}) => {
  const [playingId, setPlayingId] = useState(null);

  return (
    <section id={sectionId} className="cataract-videos-section section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h4 className="section-subtitle">{subtitle}</h4>
          <h2 className="section-title">{title}</h2>
          <p className="cataract-videos-desc">{description}</p>
        </div>

        <div className="cataract-videos-grid">
          {hospitalInfo.cataractVideos.map((video) => {
            const isPlaying = playingId === video.id;
            return (
              <div key={video.id} className="cataract-video-card">
                <div className="cataract-video-frame">
                  {isPlaying ? (
                    <iframe
                      src={`${video.embedUrl}&autoplay=1`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <button
                      type="button"
                      className="cataract-thumbnail-btn"
                      onClick={() => setPlayingId(video.id)}
                      aria-label={`Play ${video.title}`}
                    >
                      <img
                        src={process.env.PUBLIC_URL + (video.posterImage || video.thumbnail)}
                        alt={video.title}
                        className="cataract-thumbnail-img"
                      />

                      {/* Uniform Deep Navy Branded Overlay */}
                      <div className="cataract-branded-scrim" />

                      {/* Top-right Brand Emblem Ribbon (matching Nethradhama-style uniformity) */}
                      <div className="cataract-brand-ribbon" aria-hidden="true">
                        <img
                          src={process.env.PUBLIC_URL + '/favicon.png'}
                          alt=""
                          className="cataract-brand-ribbon-icon"
                        />
                      </div>

                      {/* Top-left Language Pill */}
                      <span className="cataract-lang-badge">{video.badge || video.language}</span>

                      {/* Centered Outlined Play Ring */}
                      <span className="cataract-play-ring">
                        <Play size={30} fill="currentColor" />
                      </span>

                      {/* Bottom Uniform Editorial Typography */}
                      <div className="cataract-poster-text">
                        <span className="cataract-poster-headline">
                          {video.headlineTop && <span>{video.headlineTop} </span>}
                          {video.headlineHighlight && (
                            <span className="cataract-poster-accent">{video.headlineHighlight}</span>
                          )}
                          {video.headlineBottom && (
                            <>
                              <br />
                              <span>{video.headlineBottom}</span>
                            </>
                          )}
                        </span>
                        <div className="cataract-poster-meta">
                          <strong>{video.language}</strong>
                          <span>{video.caption || 'Sushrutha Eye Hospital'}</span>
                        </div>
                      </div>
                    </button>
                  )}
                </div>

                <div className="cataract-video-footer">
                  <span className="cataract-footer-title">{video.title}</span>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="cataract-yt-link"
                  >
                    YouTube <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CataractVideosSection;
