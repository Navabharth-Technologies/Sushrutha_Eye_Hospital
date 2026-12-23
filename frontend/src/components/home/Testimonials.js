import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { hospitalInfo } from '../../data/hospitalInfo';
import { googleReviewsData, googleReviewStats } from '../../data/googleReviewsData';
import './Testimonials.css';

// Crisp, sharp-pointed editorial 5-point SVG star (no chunky emoji stroke)
const CrispStar = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="crisp-star-icon">
    <path
      fill="currentColor"
      d="M12 2.2l2.92 5.92 6.53.95-4.73 4.6 1.12 6.51L12 17.1l-5.84 3.08 1.12-6.51-4.73-4.6 6.53-.95L12 2.2z"
    />
  </svg>
);

const QuoteMark = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="review-quote-mark">
    <path d="M9.98 6C6.95 6 4.5 8.45 4.5 11.48V18h5.85v-5.85H7.22c.13-1.92 1.37-3.44 3.2-3.82L9.98 6zm9.52 0c-3.03 0-5.48 2.45-5.48 5.48V18h5.85v-5.85h-3.13c.13-1.92 1.37-3.44 3.2-3.82L19.5 6z" />
  </svg>
);

const MAX_PREVIEW_CHARS = 210;

const truncateCleanly = (text, max) => {
  if (text.length <= max) return text;
  const sliced = text.slice(0, max);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 120 ? sliced.slice(0, lastSpace) : sliced).replace(/[,.;:\s]+$/, '') + '…';
};

const ReviewCard = ({ review, onInteract }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > MAX_PREVIEW_CHARS;
  const displayedText = expanded || !isLong ? review.text : truncateCleanly(review.text, MAX_PREVIEW_CHARS);

  return (
    <article className="review-slider-card" onMouseEnter={onInteract}>
      <div className="review-card-top">
        <div className="review-rating-top" aria-label={`${review.rating} out of 5 stars`}>
          {[...Array(review.rating)].map((_, i) => (
            <CrispStar key={i} size={14} />
          ))}
        </div>
        <QuoteMark />
      </div>

      <div className="review-body">
        <p className="review-text">{displayedText}</p>
        {isLong && (
          <button
            type="button"
            className="read-more-btn"
            onClick={() => {
              onInteract();
              setExpanded((prev) => !prev);
            }}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      <div className="review-footer">
        <div className="reviewer-avatar" style={{ backgroundColor: review.avatarColor, color: '#ffffff' }}>
          {review.initial}
        </div>
        <div className="reviewer-meta">
          <h4>{review.name}</h4>
          <span className="review-time">{review.time} • Verified Patient</span>
        </div>
      </div>
    </article>
  );
};

const Testimonials = () => {
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let scrollInterval;
    if (!isHovered) {
      scrollInterval = setInterval(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            scrollRef.current.scrollBy({ left: 374, behavior: 'smooth' });
          }
        }
      }, 4000);
    }
    return () => clearInterval(scrollInterval);
  }, [isHovered]);

  const scroll = (direction) => {
    setIsHovered(true);
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction === 'left' ? -374 : 374, behavior: 'smooth' });
    }
  };

  return (
    <section className="testimonials-section section-padding">
      <div className="container">
        <div className="testimonials-header">
          <div className="header-text-content">
            <h4 className="section-subtitle">Patient Reviews</h4>
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-desc">
              Verified 5-star experiences shared by patients and families who visited {hospitalInfo.name}, Mysuru.
            </p>

            <div className="google-summary-strip">
              <strong>{googleReviewStats.rating}</strong>
              <span className="summary-stars" aria-label="4.8 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <CrispStar key={i} size={13} />
                ))}
              </span>
              <span className="summary-count">Based on {googleReviewStats.totalReviews} Google Reviews</span>
            </div>
          </div>

          <div className="testimonials-header-actions">
            <a
              href={hospitalInfo.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-google-link"
            >
              Read All on Google <ExternalLink size={15} />
            </a>
            <div className="carousel-controls">
              <button type="button" onClick={() => scroll('left')} className="control-btn" aria-label="Previous reviews">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => scroll('right')} className="control-btn" aria-label="Next reviews">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div
          className="reviews-slider-track"
          ref={scrollRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {googleReviewsData.map((review) => (
            <ReviewCard key={review.id} review={review} onInteract={() => setIsHovered(true)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
