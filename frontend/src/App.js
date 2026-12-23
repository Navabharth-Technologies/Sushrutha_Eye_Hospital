import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Specialities from './pages/Specialities';
import Doctors from './pages/Doctors';
import DoctorProfile from './pages/DoctorProfile';
import Contact from './pages/Contact';
import MedicalSpecialty from './pages/specialties/MedicalSpecialty';
import SupportiveService from './pages/SupportiveService';
import Equipments from './pages/Equipments';
import InsuranceCashless from './pages/InsuranceCashless';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import CustomCursor from './components/CustomCursor';
import ChatBotWidget from './components/ChatBotWidget';
import './index.css';

function App() {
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
            <Route path="/supportive-services/:slug" element={<SupportiveService />} />
            <Route path="/equipments" element={<Equipments />} />
            <Route path="/insurance" element={<InsuranceCashless />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:id" element={<DoctorProfile />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            {/* Redirect book-an-appointment to Contact Us as requested in PDF */}
            <Route path="/book-an-appointment" element={<Navigate to="/contact" replace />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-use" element={<TermsOfUse />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <ChatBotWidget />
      </div>
    </Router>
  );
}

export default App;
