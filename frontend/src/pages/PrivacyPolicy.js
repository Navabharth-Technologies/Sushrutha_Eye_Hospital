import React, { useEffect } from 'react';
import './Legal.css';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <h1 className="legal-title" style={{ animation: 'fadeInUp 0.6s ease forwards' }}>Privacy Policy</h1>
          <p className="legal-subtitle" style={{ animation: 'fadeInUp 0.6s ease 0.2s forwards', opacity: 0 }}>
            How Northwest Hospital protects and manages your data.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="legal-content-container" style={{ animation: 'fadeIn 0.8s ease 0.4s forwards', opacity: 0 }}>
          <h2>1. Introduction</h2>
          <p>
            At Northwest Hospital, we are committed to protecting the privacy and security of our patients, website visitors, and community members. This Privacy Policy outlines how we collect, use, protect, and handle your Personally Identifiable Information (PII) and Protected Health Information (PHI) when you use our website or services.
          </p>

          <h2>2. Information We Collect</h2>
          <p>
            We may collect information from you when you register on our site, book an appointment, subscribe to a newsletter, fill out a form, or enter information on our site.
          </p>
          <ul>
            <li><strong>Personal Details:</strong> Name, email address, mailing address, phone number, and other contact details.</li>
            <li><strong>Health Information:</strong> Medical history, consultation notes, test results, and appointment details, which are protected strictly under healthcare regulations.</li>
            <li><strong>Usage Data:</strong> Information about how you use our website, including your IP address, browser type, and operating system, collected through cookies.</li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>
            The information we collect is used in the following ways:
          </p>
          <ul>
            <li>To personalize your experience and deliver the type of content and services in which you are most interested.</li>
            <li>To securely process appointment bookings, consultations, and medical records management.</li>
            <li>To improve our website in order to better serve you.</li>
            <li>To send periodic emails regarding your appointments or other health-related services.</li>
          </ul>

          <h2>4. Data Protection and Security</h2>
          <p>
            Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems, and are required to keep the information confidential. All sensitive/credit information and medical data you supply is encrypted via Secure Socket Layer (SSL) technology.
          </p>

          <h2>5. Third-Party Disclosure</h2>
          <p>
            We do not sell, trade, or otherwise transfer your Personally Identifiable Information to outside parties unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential and secure.
          </p>

          <h2>6. Contacting Us</h2>
          <p>
            If there are any questions regarding this privacy policy, you may contact us using the information below:
          </p>
          <p>
            <strong>Northwest Hospital</strong><br/>
            #61, 20th Main Rd, Near Metro Station,<br/>
            1st Block Rajajinagar, Bengaluru, Karnataka 560010<br/>
            Email: info@northwesthospitals.com<br/>
            Phone: +91 9035515866
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
