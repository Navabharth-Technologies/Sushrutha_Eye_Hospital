import React, { useState, useRef, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

const reviewsData = [
  {
    id: 3,
    name: 'Damodara S',
    time: '3 weeks ago',
    avatar: 'D',
    avatarColor: '#E91E63',
    rating: 5,
    text: 'I had an excellent experience at Northwest Hospital. My grandmother was admitted for surgery, and the entire process was handled with great professionalism and care.\n\nThe doctors and nursing staff were highly skilled, compassionate, and kept us informed throughout her treatment. The surgery went smoothly, and the care provided during her recovery was exceptional.\n\nA special thanks to the Front Office team for their warm welcome, efficient admission process, and constant support. They were courteous, patient, and always ready to help with our queries, making a stressful situation much easier for our family.\n\nI sincerely appreciate the dedication of the entire Northwest Hospital team. I highly recommend this hospital to anyone looking for quality healthcare and compassionate service.',
  },
  {
    id: 4,
    name: 'Sumaiya Sanaulla',
    time: '3 months ago',
    avatar: 'S',
    avatarColor: '#00BCD4',
    rating: 5,
    text: 'My experience at Northwest Hospital was truly wonderful. From start to finish, I felt well cared for and supported throughout my pregnancy journey. A special thanks to Dr. Sahana for her constant guidance, reassurance, and presence during such an important time. Her professionalism and compassionate approach made all the difference.\n\nI would also like to sincerely appreciate the nursing staff—Sister Shardamma, Sister Ambika, and Sister Vindya—for their kindness, attentiveness, and continuous support. A heartfelt thanks to the NICU team, especially Sister Ranjitha and Sister Rekha, who took excellent care of my baby throughout.\n\nDr. Vishnu sir, the pediatrician, is also a highly skilled and compassionate professional who ensured my baby received the best possible care. I’m deeply grateful to the entire team for making this experience so positive and reassuring.',
  },
  {
    id: 5,
    name: 'Ramya R Ammu',
    time: 'a month ago',
    avatar: 'R',
    avatarColor: '#795548',
    rating: 5,
    text: 'I recently visited Northwest Hospital and had a very good experience and good maintanence.\nThe nursing staff were very attentive and responded quickly whenever needed.\n\nEspecially the reception team was active, and guided us smoothly through all the processes without any delay.\nThe maintained the rooms very clean, and the overall environment of the hospital was good and comfortable.\n\nI am fully satisfied with the service and would definitely recommend Northwest Hospital to others.\nEspecially Thankful to receptionist for your cooperation.....👍',
  },
  {
    id: 6,
    name: 'Ravi Bhat',
    time: '4 months ago',
    avatar: 'R',
    avatarColor: '#607D8B',
    rating: 5,
    text: 'My better half was admitted to Northwest Hospital, Rajajinagar, Bangalore for three days due to hypertension, following the recommendation of our family physician, Dr. K Manjunath, who also serves as a visiting consultant at the facility.\nThroughout our stay, from admission to discharge, our experience was consistently positive and comfortable. During her overnight observation in the ICU, We received exemplary care. Dr. Shivaraj provided thorough explanations of procedures, which greatly enhanced her confidence and also uplifted our moral. Dr. Dhheraj was also supportive during time there. I would also like to acknowledge the dedication of the ICU nursing staff, including Ms. Anitha, Ms. Anisha, and Ms. Nayan.\nUpon transfer to the ward after her blood pressure was stabilized, the nursing staff continued to demonstrate outstanding care, assistance, and support. My appreciation extends to Ms. Ambika, Ms. Shardha, and Ms. Vindhya for their professionalism.\nI am especially grateful to Dr. Ashwin for regularly monitoring her progress. Also I thank person in-charge Mr Satish(?) of Insurance claims making my life easy for settlement of bill hassle Free and swift.\nIn summary, our stay at Northwest Hospital was highly comfortable and reassuring. I extend my sincere compliments to the entire Northwest Hospital team, Rajaji Nagar.',
  },
  {
    id: 7,
    name: 'CA Nandeesha Hosmat',
    time: '4 months ago',
    avatar: 'C',
    avatarColor: '#3F51B5',
    rating: 5,
    text: 'We had a very positive experience at North West Hospital, Rajajinagar during my father’s treatment for a brain tumor. The neuro surgeon, Dr. Srihari, performed the surgery with great expertise, and we are truly grateful for the successful outcome.\n\nA special mention to Dr. Ashwin, who was with us throughout our stay. He ensured clear and timely communication at every stage, patiently explaining the situation and any potential complications, which gave us a lot of confidence and peace of mind.\n\nThe ICU care was excellent, with attentive monitoring and professional handling of my father’s condition. The nursing staff were caring, responsive, and supportive at all times. We were also impressed with the hospital’s hygiene standards and overall cleanliness.\n\nThank you to the entire team for their dedication and compassionate care. Overall, it was a reassuring and commendable experience during a very critical time for our family.',
  },
  {
    id: 8,
    name: 'Vidya Shree',
    time: '4 months ago',
    avatar: 'V',
    avatarColor: '#009688',
    rating: 5,
    text: 'I cannot begin to express my heartfelt gratitude and admiration for Dr. Sahana KP, my extraordinary maternity doctor who accompanied me throughout my incredible journey of bringing my precious baby into this world. also mention the incredible support team that worked alongside Dr. Sahana. From the nurses to the administrative staff, everyone displayed the same level of professionalism, kindness, and competence, creating a harmonious and reassuring atmosphere throughout my entire experience.\n\nI am extremely grateful to the pediatrician Dr. Vishnuvardhan and the NICU staff Rekha and Ranjitha for the exceptional care they provided to our baby. From day one, the doctor was knowledgeable, patient, and always took the time to explain everything clearly.\nThe NICU team was equally amazing—compassionate, attentive, and highly skilled. They treated our baby with utmost care and kept us informed and reassured during a very stressful time.\nThanks to their dedication and support, our baby is now doing well. We truly appreciate their hard work and would highly recommend them to any parents in need of neonatal care.',
  },
  {
    id: 9,
    name: 'Pooja Ravindra',
    time: '4 months ago',
    avatar: 'P',
    avatarColor: '#FF5722',
    rating: 5,
    text: 'My name is Pooja. I had my delivery on April 3rd at North West Hospital. The doctor who took care of me, Dr. Sahana, is such a wonderful doctor. From day one of my pregnancy journey until delivery, she took very good care of me.\nWhenever I consulted her, she patiently listened to all my concerns without making me unnecessarily scared. She handled everything very calmly. I was able to have a normal delivery because of her support.\nI would also like to mention the staff — all of them are very kind and take care of patients like their own family. During my delivery, Saradha sister helped me a lot; she was also an important part of my normal delivery and after delivery she helped me how to take care of my baby and myself\n\nI highly recommend this hospital.',
  },
  {
    id: 10,
    name: 'Nishad M.b',
    time: '4 months ago',
    avatar: 'N',
    avatarColor: '#2196F3',
    rating: 5,
    text: 'We had an excellent experience at North West Hospital. My name is Nishad. My wife delivered on April 4th, and Dr. Sahana took care of her. She is a very good doctor—humble and patient in listening to our concerns. She did her best to ensure a normal delivery, and she succeeded.\nI would also like to mention the staff, especially Ambika, Vindya, and Saradha. They were extremely caring and treated my wife like their own sister. They also took great care of our baby and helped us understand how to handle a newborn.\nI highly recommend this hospital.',
  },
  {
    id: 11,
    name: 'Mamatha R',
    time: 'a month ago',
    avatar: 'M',
    avatarColor: '#00897B',
    rating: 5,
    text: 'I had a good experience at Northwest Hospital. The doctors were professional, knowledgeable, and took the time to explain the treatment clearly. The nursing staff was caring, attentive, and always ready to help. The hospital was clean, well-maintained, and organized, which made the overall experience comfortable. The registration and consultation process was smooth, and the medical facilities were modern and efficient. Overall, I am satisfied with the quality of care provided and would recommend Northwest Hospital to others seeking reliable healthcare services.',
  },
  {
    id: 12,
    name: 'abhishek ghai',
    time: '6 months ago',
    avatar: 'A',
    avatarColor: '#FFC107',
    rating: 5,
    text: 'Exceptional Care and Professionalism During a Critical Time\nWe were referred to Northwest Hospital by our gynecologist, Dr. Aparna Shintre, due to last-minute complications on the day of delivery. Although we were initially skeptical about choosing a newer facility, the trust we placed in our doctor’s recommendation was well-rewarded.\n\nFrom the moment we were admitted, the professionalism was evident. Dr. Ashwin (Anesthesia) played a pivotal role in easing our nerves; his assurance that the delivery would be smooth gave us the confidence we desperately needed. The hospital is impressively equipped with modern medical technology, but it is the experienced and empathetic staff that truly sets it apart.\n\nWe would like to extend our heartfelt gratitude to:\n\nNursing Leadership: Head Nurse Sheetal, for her oversight and ensuring everything ran like clockwork.\n\nThe OT Team: Sister Priyanka and Akshaya (Ward Boy) for their seamless coordination.\n\nThe LDR Staff: Sharadamma, Vindhya, and Poornima for their dedicated bedside care.\n\nNeonatal & Pediatric Care: Dr. Vishnuvardhan (Pediatrician) and Rosy (NICU) for their exceptional support.\n\nAdministrative Support: The Reception and Front Desk team, who were incredibly helpful and efficient in managing our billing and the child\'s birth certificate documentation.\n\nWe highly recommend Northwest Hospital for its clinical expertise, modern infrastructure, and patient-centric approach.',
  }
];

const ReviewCard = ({ review, onInteract }) => {
  const [expanded, setExpanded] = useState(false);

  const maxLength = 120;
  const shouldTruncate = review.text.length > maxLength;
  
  const displayText = expanded 
    ? review.text 
    : (shouldTruncate ? review.text.slice(0, maxLength) + '...' : review.text);

  const handleReadMore = () => {
    onInteract(); // Pause scroll on interaction
    setExpanded(!expanded);
  };

  return (
    <div className="review-slider-card">
      <div className="review-rating-top">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
        ))}
      </div>
      <div className="review-body">
        <p className="review-text">{displayText}</p>
        {shouldTruncate && (
          <button className="read-more-btn" onClick={handleReadMore}>
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>
      <div className="review-footer">
        <div className="reviewer-avatar">
          {review.avatar}
        </div>
        <div className="reviewer-meta">
          <h4>{review.name}</h4>
          <span className="review-time">{review.time}</span>
        </div>
      </div>
    </div>
  );
}

const Testimonials = () => {
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-swipe functionality
  useEffect(() => {
    if (!scrollRef.current) return;

    let scrollInterval;
    
    if (!isHovered) {
      scrollInterval = setInterval(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          
          // If we reach the end, scroll back to the beginning
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            // Scroll by one card width (card width + gap)
            scrollRef.current.scrollBy({ left: 344, behavior: 'smooth' });
          }
        }
      }, 3500); // Swipe every 3.5 seconds
    }

    return () => clearInterval(scrollInterval);
  }, [isHovered]);

  const scroll = (direction) => {
    setIsHovered(true); // Pause auto-scroll on manual interaction
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -344 : 344;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="testimonials-section section-padding">
      <div className="container">
        <div className="testimonials-header">
          <div className="header-text-content">
            <h4 className="section-subtitle">Real Patient Stories</h4>
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-desc">
              Hear inspiring stories of recovery, trust, and compassionate care from those who chose Northwest Hospital.
            </p>
          </div>
          <div className="carousel-controls">
            <button onClick={() => scroll('left')} className="control-btn" aria-label="Previous reviews">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => scroll('right')} className="control-btn" aria-label="Next reviews">
              <ChevronRight size={20} />
            </button>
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
          {reviewsData.map((review) => (
            <ReviewCard key={review.id} review={review} onInteract={() => setIsHovered(true)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
