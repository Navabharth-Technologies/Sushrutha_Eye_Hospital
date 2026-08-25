import React from 'react';
import { Search, Filter } from 'lucide-react';
import './DoctorSearch.css';

const DoctorSearch = ({ searchTerm, setSearchTerm, selectedSpecialty, setSelectedSpecialty, specialtiesList }) => {
  return (
    <div className="doctor-search-section">
      <div className="container">
        <div className="search-header-flex">
          <div className="search-title-content">
            <h1 className="search-main-title">Find a Doctor</h1>
            <p className="search-subtitle">Search by name, specialty, or condition</p>
          </div>
          
          <div className="search-filter-wrapper">
            <div className="search-input-group">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                className="form-control search-input" 
                placeholder="Search doctors..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-group">
              <Filter className="filter-icon" size={20} />
              <select 
                className="form-select specialty-select"
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
              >
                <option value="All">All Specialties</option>
                {specialtiesList.map((specialty, index) => (
                  <option key={index} value={specialty}>{specialty}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorSearch;
