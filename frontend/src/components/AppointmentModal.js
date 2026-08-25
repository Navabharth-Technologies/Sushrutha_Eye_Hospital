import React, { useState } from 'react';
import { X, User, Phone, Mail, Stethoscope, Clock, Calendar, ChevronRight } from 'lucide-react';
import './AppointmentModal.css';
import { specialties } from '../data/specialties';
import { doctorsData } from '../data/doctorsData';

const AppointmentModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    department: '',
    doctor: '',
    date: '',
    time: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // The hospital's WhatsApp number (including country code, no + or spaces)
    const hospitalPhone = '919035515866'; 

    // Construct the message text
    const message = `*New Appointment Request* 🏥
    
*Name:* ${formData.fullName}
*Phone:* ${formData.phone}
${formData.email ? `*Email:* ${formData.email}\n` : ''}
*Department:* ${formData.department}
*Doctor:* ${formData.doctor}
*Date:* ${formData.date}
*Time:* ${formData.time}

Please call me back to confirm this slot.`;

    // Encode the message for a URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create the WhatsApp URL
    const whatsappUrl = `https://wa.me/${hospitalPhone}?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    onClose();
    // Reset form
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      department: '',
      doctor: '',
      date: '',
      time: ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>
        
        <div className="modal-header">
          <div className="modal-icon-header">
            <Calendar size={32} />
          </div>
          <h2 className="modal-title">Schedule Appointment</h2>
          <p className="modal-subtitle">Select your slot. Northwest Hospital desk will call back within 10 minutes.</p>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>FULL NAME *</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input 
                  type="text" 
                  name="fullName"
                  required 
                  placeholder="Enter your name" 
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label>PHONE NUMBER *</label>
              <div className="input-with-icon">
                <Phone size={18} className="input-icon" />
                <input 
                  type="tel" 
                  name="phone"
                  required 
                  placeholder="Enter phone number" 
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>EMAIL ADDRESS</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                name="email"
                placeholder="Enter email address" 
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>DEPARTMENT *</label>
              <div className="input-with-icon">
                <Stethoscope size={18} className="input-icon" />
                <select name="department" required value={formData.department} onChange={handleChange}>
                  <option value="" disabled hidden>Choose Specialty...</option>
                  {specialties.map(s => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>DOCTOR *</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <select name="doctor" required value={formData.doctor} onChange={handleChange}>
                  <option value="" disabled hidden>Select Doctor...</option>
                  <option value="any">Any Available Doctor</option>
                  {doctorsData.map(doc => (
                    <option key={doc.id} value={doc.name}>{doc.name} ({doc.specialty})</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>SELECT DATE *</label>
              <div className="input-with-icon">
                <Calendar size={18} className="input-icon" />
                <input 
                  type="date" 
                  name="date"
                  required 
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label>PREFERRED TIME *</label>
              <div className="input-with-icon">
                <Clock size={18} className="input-icon" />
                <input 
                  type="time" 
                  name="time"
                  required 
                  value={formData.time}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-teal btn-submit-modal">
            <span>Submit Appointment Request</span>
            <ChevronRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default AppointmentModal;
