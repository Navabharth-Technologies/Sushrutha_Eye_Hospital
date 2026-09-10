import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import './Navbar.css';
import logo from '../assets/images/logo.png';
import { specialties } from '../data/specialties';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name) => {
    if (window.innerWidth <= 991) {
      setActiveDropdown(activeDropdown === name ? null : name);
    }
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      {/* Emergency Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-container">
          <div className="top-bar-left">
            <span className="top-bar-text emergency-text">
              <span className="pulse-dot"></span> 
              Emergency: <a href="tel:+919035515866" className="emergency-link">+91 9035515866</a>
            </span>
            <span className="top-bar-text">
              Call Desk: <a href="tel:+919035515867" className="call-desk-link">+91 9035515867</a>
            </span>
          </div>
          <div className="top-bar-right">
            <span className="top-bar-text">Working Hours: Mon - Sun (24/7 Support)</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar" style={{ background: 'white', borderBottom: '1px solid rgba(0,0,0,0.05)', position: 'relative', width: '100%', zIndex: 1000 }}>
        <div className="container navbar-container">
          <Link to="/" className="navbar-logo" onClick={() => {
            closeMenu();
            window.scrollTo(0, 0);
          }}>
            <img src={logo} alt="Northwest Hospital" className="logo-img" />
          </Link>

          <div className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`}>
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={closeMenu}>Home</Link>
            <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} onClick={closeMenu}>About Us</Link>
            
            {/* Mega Menu Dropdown */}
            <div className="nav-item-dropdown">
              <span className={`nav-link ${location.pathname.startsWith('/specialities') ? 'active' : ''}`} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px'}} onClick={() => toggleDropdown('specialities')}>
                Our Specialities <ChevronDown size={14} style={{ transform: activeDropdown === 'specialities' ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
              </span>
              <div className={`mega-menu ${activeDropdown === 'specialities' ? 'mobile-open' : ''}`}>
                <div className="mega-menu-grid">
                  <div className="mega-menu-col">
                    {specialties.slice(0, 8).map(spec => (
                      <Link key={spec.id} to={`/specialities/${spec.slug}`} onClick={closeMenu} className={`mega-menu-link ${location.pathname === '/specialities/' + spec.slug ? 'active' : ''}`}>
                        {spec.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mega-menu-col">
                    {specialties.slice(8, 18).map(spec => (
                      <Link key={spec.id} to={`/specialities/${spec.slug}`} onClick={closeMenu} className={`mega-menu-link ${location.pathname === '/specialities/' + spec.slug ? 'active' : ''}`}>
                        {spec.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mega-menu-col">
                    {specialties.slice(18).map(spec => (
                      <Link key={spec.id} to={`/specialities/${spec.slug}`} onClick={closeMenu} className={`mega-menu-link ${location.pathname === '/specialities/' + spec.slug ? 'active' : ''}`}>
                        {spec.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item-dropdown">
              <span className={`nav-link ${(location.pathname === '/critical-care' || location.pathname === '/radiology' || location.pathname === '/pharmacy' || location.pathname === '/laboratory' || location.pathname === '/ambulance') ? 'active' : ''}`} style={{cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px'}} onClick={() => toggleDropdown('emergency')}>
                Emergency Services <ChevronDown size={14} style={{ transform: activeDropdown === 'emergency' ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
              </span>
              <div className={`simple-dropdown ${activeDropdown === 'emergency' ? 'mobile-open' : ''}`}>
                <Link to="/critical-care" className={`simple-dropdown-link ${location.pathname === '/critical-care' ? 'active' : ''}`} onClick={closeMenu}>Critical Care</Link>
                <Link to="/radiology" className={`simple-dropdown-link ${location.pathname === '/radiology' ? 'active' : ''}`} onClick={closeMenu}>Radiology</Link>
                <Link to="/pharmacy" className={`simple-dropdown-link ${location.pathname === '/pharmacy' ? 'active' : ''}`} onClick={closeMenu}>Pharmacy</Link>
                <Link to="/laboratory" className={`simple-dropdown-link ${location.pathname === '/laboratory' ? 'active' : ''}`} onClick={closeMenu}>Laboratory</Link>
                <Link to="/ambulance" className={`simple-dropdown-link ${location.pathname === '/ambulance' ? 'active' : ''}`} onClick={closeMenu}>Ambulance</Link>
              </div>
            </div>
            
            <Link to="/doctors" className={`nav-link ${location.pathname === '/doctors' ? 'active' : ''}`} onClick={closeMenu}>Doctors</Link>
            <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`} onClick={closeMenu}>Contact Us</Link>
          </div>

          <div className="nav-actions">
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
