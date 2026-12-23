import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import './Navbar.css';
import logo from '../assets/images/SEHLogo.png';
import { specialties, supportiveServices } from '../data/specialties';
import { hospitalInfo } from '../data/hospitalInfo';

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
      {/* Top Info Bar */}
      <div className="top-bar">
        <div className="container top-bar-container">
          <div className="top-bar-left">
            <span className="top-bar-text emergency-text">
              <span className="pulse-dot"></span>
              Reception: <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="emergency-link">{hospitalInfo.phonePrimaryDisplay}</a>
            </span>
            <span className="top-bar-text">
              Enquiry: <a href={`tel:+91${hospitalInfo.phoneSecondary}`} className="call-desk-link">{hospitalInfo.phoneSecondaryDisplay}</a>
            </span>
          </div>
          <div className="top-bar-right">
            <span className="top-bar-text">Dewans Road, Mysuru • Trusted Eye Care Since {hospitalInfo.established}</span>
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
            <img src={logo} alt={hospitalInfo.name} className="logo-img" />
          </Link>

          <div className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`}>
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={closeMenu}>Home</Link>
            <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} onClick={closeMenu}>About Us</Link>

            {/* Clinical & Supportive Services Mega Menu */}
            <div className="nav-item-dropdown">
              <span
                className={`nav-link ${location.pathname.startsWith('/specialities') || location.pathname.startsWith('/supportive-services') || location.pathname === '/equipments' ? 'active' : ''}`}
                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                onClick={() => toggleDropdown('services')}
              >
                Services <ChevronDown size={14} style={{ transform: activeDropdown === 'services' ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
              </span>
              <div className={`mega-menu ${activeDropdown === 'services' ? 'mobile-open' : ''}`}>
                <div className="mega-menu-grid">
                  <div className="mega-menu-col">
                    <span className="mega-menu-label" style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'var(--color-teal)', marginBottom: '6px', display: 'block' }}>Clinical Services</span>
                    {specialties.slice(0, 5).map(spec => (
                      <Link key={spec.id} to={`/specialities/${spec.slug}`} onClick={closeMenu} className={`mega-menu-link ${location.pathname === '/specialities/' + spec.slug ? 'active' : ''}`}>
                        {spec.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mega-menu-col">
                    <span className="mega-menu-label" style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'transparent', marginBottom: '6px', display: 'block' }}>Clinical</span>
                    {specialties.slice(5).map(spec => (
                      <Link key={spec.id} to={`/specialities/${spec.slug}`} onClick={closeMenu} className={`mega-menu-link ${location.pathname === '/specialities/' + spec.slug ? 'active' : ''}`}>
                        {spec.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mega-menu-col">
                    <span className="mega-menu-label" style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'var(--color-teal)', marginBottom: '6px', display: 'block' }}>Supportive Services</span>
                    {supportiveServices.map(srv => (
                      <Link key={srv.slug} to={srv.path} onClick={closeMenu} className={`mega-menu-link ${location.pathname === srv.path ? 'active' : ''}`}>
                        {srv.name}
                      </Link>
                    ))}
                    <Link to="/equipments" onClick={closeMenu} className={`mega-menu-link ${location.pathname === '/equipments' ? 'active' : ''}`} style={{ fontWeight: 600, marginTop: '6px' }}>
                      Our Equipments
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/insurance" className={`nav-link ${location.pathname === '/insurance' ? 'active' : ''}`} onClick={closeMenu}>Insurance</Link>
            <Link to="/doctors" className={`nav-link ${location.pathname.startsWith('/doctors') ? 'active' : ''}`} onClick={closeMenu}>Our Doctors</Link>
            <Link to="/blogs" className={`nav-link ${location.pathname.startsWith('/blogs') ? 'active' : ''}`} onClick={closeMenu}>Blog</Link>
            <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`} onClick={closeMenu}>Contact Us</Link>
          </div>

          <div className="nav-actions">
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
