import React, { useEffect } from 'react';
import './Legal.css';

const TermsOfUse = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <h1 className="legal-title" style={{ animation: 'fadeInUp 0.6s ease forwards' }}>Terms of Use</h1>
          <p className="legal-subtitle" style={{ animation: 'fadeInUp 0.6s ease 0.2s forwards', opacity: 0 }}>
            Rules and guidelines for using the Northwest Hospital website.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="legal-content-container" style={{ animation: 'fadeIn 0.8s ease 0.4s forwards', opacity: 0 }}>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using the Northwest Hospital website (northwesthospitals.com) and its associated services, you accept and agree to be bound by the terms and provisions of this agreement. Furthermore, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
          </p>

          <h2>2. Medical Disclaimer</h2>
          <p>
            The content provided on this website, including text, graphics, images, and information, is for general informational purposes only. It is <strong>not intended to be a substitute for professional medical advice, diagnosis, or treatment.</strong> Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
          </p>

          <h2>3. Emergency Situations</h2>
          <p>
            If you think you may have a medical emergency, call your doctor or emergency services immediately. Northwest Hospital does not recommend or endorse any specific tests, physicians, products, procedures, opinions, or other information that may be mentioned on the website.
          </p>

          <h2>4. Use of the Site</h2>
          <p>
            You agree to use the site only for lawful purposes. You agree not to take any action that might compromise the security of the site, render the site inaccessible to others, or otherwise cause damage to the site or its content. You agree not to add to, subtract from, or otherwise modify the content, or to attempt to access any content that is not intended for you.
          </p>

          <h2>5. Intellectual Property Rights</h2>
          <p>
            All content on this website, including but not limited to design, text, graphics, other files, and their selection and arrangement, are the proprietary property of Northwest Hospital or its licensors. No content may be modified, copied, distributed, framed, reproduced, republished, downloaded, displayed, posted, transmitted, or sold in any form or by any means, in whole or in part, without Northwest Hospital's prior written permission.
          </p>

          <h2>6. Changes to Terms</h2>
          <p>
            Northwest Hospital reserves the right to change these conditions from time to time as it sees fit and your continued use of the site will signify your acceptance of any adjustment to these terms.
          </p>

          <h2>7. Contact Information</h2>
          <p>
            For any queries regarding these Terms of Use, please contact us at:
          </p>
          <p>
            <strong>Northwest Hospital</strong><br/>
            #61, 20th Main Rd, Near Metro Station,<br/>
            1st Block Rajajinagar, Bengaluru, Karnataka 560010<br/>
            Email: info@northwesthospitals.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
