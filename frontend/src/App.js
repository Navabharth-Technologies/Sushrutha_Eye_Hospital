import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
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
import DiagnosticEquipments from './pages/DiagnosticEquipments';
import TherapeuticEquipments from './pages/TherapeuticEquipments';
import InsuranceCashless from './pages/InsuranceCashless';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import CustomCursor from './components/CustomCursor';
import ChatBotWidget from './components/ChatBotWidget';
import ScrollProgressBar from './components/ScrollProgressBar';
import './index.css';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/specialities" element={<Specialities />} />
        <Route path="/specialities/:slug" element={<MedicalSpecialty />} />
        <Route path="/supportive-services/:slug" element={<SupportiveService />} />
        <Route path="/equipments" element={<Equipments />} />
        <Route path="/equipments/diagnostic" element={<DiagnosticEquipments />} />
        <Route path="/equipments/therapeutic" element={<TherapeuticEquipments />} />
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
    </motion.div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <ScrollProgressBar />
          <CustomCursor />
          <Navbar />
          <main style={{ flex: 1 }}>
            <AnimatedRoutes />
          </main>
          <Footer />
          <ChatBotWidget />
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;
