import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Specialities from './pages/Specialities';
import { Services, Appointment } from './pages/Placeholders';
import Doctors from './pages/Doctors';
import DoctorProfile from './pages/DoctorProfile';
import Contact from './pages/Contact';
import MedicalSpecialty from './pages/specialties/MedicalSpecialty';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import CriticalCare from './pages/emergency/CriticalCare';
import Radiology from './pages/emergency/Radiology';
import Pharmacy from './pages/emergency/Pharmacy';
import Laboratory from './pages/emergency/Laboratory';
import Ambulance from './pages/emergency/Ambulance';
import Careers from './pages/Careers';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import NewsEvents from './pages/NewsEvents';
import CustomCursor from './components/CustomCursor';
import './index.css';

function App() {
  useEffect(() => {
    // Force home page on refresh/initial load
    window.location.hash = '/';
    window.scrollTo(0, 0);
  }, []);

  return (
    <Router>
      <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <CustomCursor />
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/specialities" element={<Specialities />} />
            <Route path="/specialities/:slug" element={<MedicalSpecialty />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:id" element={<DoctorProfile />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/critical-care" element={<CriticalCare />} />
            <Route path="/radiology" element={<Radiology />} />
            <Route path="/pharmacy" element={<Pharmacy />} />
            <Route path="/laboratory" element={<Laboratory />} />
            <Route path="/ambulance" element={<Ambulance />} />
            <Route path="/book-an-appointment" element={<Appointment />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-use" element={<TermsOfUse />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
            <Route path="/news" element={<NewsEvents />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
