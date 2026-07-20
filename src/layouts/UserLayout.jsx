import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaUser, FaInfoCircle, FaChevronDown, FaPaperPlane, FaSun, FaMoon } from 'react-icons/fa';
import { CartProvider } from '../context/CartContext';
import { AuthProvider } from '../context/AuthContext';
import useCart from '../hooks/useCart';
import useAuth from '../hooks/useAuth';
import './UserLayout.css';

function UserHeader() {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const [inquiriesOpen, setInquiriesOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();

  // Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('urbangroom_theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('urbangroom_theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('urbangroom_theme', 'light');
    }
  }, [darkMode]);

  const handleLogout = () => {
    logout();
    navigate('/user/login');
  };

  return (
    <nav className="user-navbar">
      <div className="navbar-container">
        <Link to="/user/dashboard" className="brand">UrbanGroom</Link>
        
        <div className="nav-links">
          <NavLink to="/user/dashboard" className={({ isActive }) => `nav-link-btn ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/user/products" className={({ isActive }) => `nav-link-btn ${isActive ? 'active' : ''}`}>Products</NavLink>
          <NavLink to="/user/gift-studio" className={({ isActive }) => `nav-link-btn ${isActive ? 'active' : ''}`}>Gift Studio</NavLink>
          <NavLink to="/user/mixology" className={({ isActive }) => `nav-link-btn ${isActive ? 'active' : ''}`}>Mixology Lab</NavLink>
          <NavLink to="/user/ar-scanner" className={({ isActive }) => `nav-link-btn ${isActive ? 'active' : ''}`}>AR Scanner</NavLink>
          
          {/* Dropdown for Inquiries */}
          <div className="nav-dropdown" onMouseEnter={() => setInquiriesOpen(true)} onMouseLeave={() => setInquiriesOpen(false)}>
            <button className="nav-link-btn drop-trigger">
              Inquiries <FaChevronDown size={10} style={{ marginLeft: '4px' }} />
            </button>
            {inquiriesOpen && (
              <div className="dropdown-menu">
                <Link to="/user/faq" className="dropdown-item">FAQs</Link>
                <Link to="/user/contact" className="dropdown-item">Contact Us</Link>
                <Link to="/user/apply" className="dropdown-item">Application Form</Link>
                <Link to="/user/enquire" className="dropdown-item">Enquiry Form</Link>
                <Link to="/user/glossary" className="dropdown-item">Ingredients Glossary</Link>
                <Link to="/user/wholesale" className="dropdown-item">B2B Wholesale</Link>
              </div>
            )}
          </div>

          {/* Dark Mode toggle */}
          <button 
            className="nav-link-btn theme-toggle" 
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {darkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
          </button>

          <NavLink to="/user/cart" className={({ isActive }) => `nav-link-btn cart-indicator ${isActive ? 'active' : ''}`}>
            Cart ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
          </NavLink>

          {/* User Account Dropdown */}
          <div className="nav-dropdown" onMouseEnter={() => setUserDropdownOpen(true)} onMouseLeave={() => setUserDropdownOpen(false)}>
            <button className="nav-link-btn drop-trigger user-nav-badge" style={{ display: 'flex', alignItems: 'center', border: 'none', cursor: 'pointer' }}>
              <FaUser style={{ marginRight: '6px' }} /> {user?.name || 'Explorer'} <FaChevronDown size={10} style={{ marginLeft: '4px' }} />
            </button>
            {userDropdownOpen && (
              <div className="dropdown-menu">
                <Link to="/user/profile" className="dropdown-item">My Profile</Link>
                <Link to="/user/cabinet" className="dropdown-item">My Cabinet</Link>
                <Link to="/user/subscriptions" className="dropdown-item">My Subscriptions</Link>
                <Link to="/user/journal" className="dropdown-item">Skincare Journal</Link>
                <Link to="/user/orders" className="dropdown-item">My Orders</Link>
                <Link to="/user/settings" className="dropdown-item">Settings</Link>
                <button 
                  onClick={handleLogout} 
                  className="dropdown-item" 
                  style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 'inherit' }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function UserFooter() {
  return (
    <footer className="user-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Col 1 */}
          <div className="footer-col about">
            <h4 className="footer-title">UrbanGroom</h4>
            <p className="footer-text">Premium men's grooming, beard styling, and skincare formulated scientifically for optimal dermal results.</p>
          </div>

          {/* Col 2 */}
          <div className="footer-col links">
            <h4 className="footer-title">Grooming Solutions</h4>
            <ul className="footer-list">
              <li><Link to="/user/products?category=Beard">Beard Care</Link></li>
              <li><Link to="/user/products?category=Face">Skincare</Link></li>
              <li><Link to="/user/products?category=Hair">Haircare</Link></li>
              <li><Link to="/user/gift-studio">Gift Studio</Link></li>
              <li><Link to="/user/mixology">Mixology Lab</Link></li>
              <li><Link to="/user/ar-scanner">AR Scanner</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="footer-col links">
            <h4 className="footer-title">Support & Inquiries</h4>
            <ul className="footer-list">
              <li><Link to="/user/faq">FAQs</Link></li>
              <li><Link to="/user/contact">Contact Us</Link></li>
              <li><Link to="/user/apply">Apply as Partner</Link></li>
              <li><Link to="/user/enquire">Product Enquiry</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="footer-col links">
            <h4 className="footer-title">Legal Policy</h4>
            <ul className="footer-list">
              <li><Link to="/user/privacy">Privacy Policy</Link></li>
              <li><Link to="/user/terms">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-text">&copy; {new Date().getFullYear()} UrbanGroom Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function UserLayoutContent() {
  return (
    <div className="user-layout-wrapper">
      <UserHeader />
      <main className="user-main-content">
        <Outlet />
      </main>
      <UserFooter />
    </div>
  );
}

export default function UserLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <UserLayoutContent />
      </CartProvider>
    </AuthProvider>
  );
}
