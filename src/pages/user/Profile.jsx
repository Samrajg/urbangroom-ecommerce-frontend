import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaCalendarAlt, FaAddressCard, FaInfoCircle, FaHeart, FaChevronRight } from 'react-icons/fa';
import useAuth from '../../hooks/useAuth';
import './Profile.css';

function Profile() {
  const { user } = useAuth();

  const mockAddresses = [
    { id: 1, label: 'Primary Residence', street: 'Flat 402, Dermal Heights', city: 'Mumbai', pin: '400001', phone: '+91 9876543210' },
    { id: 2, label: 'Corporate Office', street: 'Floor 12, Tech Tower', city: 'Bangalore', pin: '560001', phone: '+91 9876543211' }
  ];

  return (
    <div className="profile-page-wrapper">
      <div className="profile-hero-header">
        <h2>My Account Profile</h2>
        <p>Manage your address book, review your skin matching profile, and inspect logs.</p>
      </div>

      <div className="container mt-4">
        <div className="profile-grid-layout">
          {/* Left panel: Info & Address */}
          <div className="profile-details-col">
            {/* User basic details card */}
            <div className="profile-info-card card-item-base">
              <div className="profile-header-meta">
                <div className="profile-avatar-circle">
                  {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'EX'}
                </div>
                <div>
                  <h3 className="profile-name">{user?.name || 'Grooming Explorer'}</h3>
                  <p className="profile-role-sub">Premium Customer Member</p>
                </div>
              </div>

              <div className="profile-details-list mt-4">
                <div className="profile-detail-row">
                  <FaEnvelope className="detail-row-icon" />
                  <div>
                    <span className="detail-lbl">Email Address</span>
                    <p className="detail-val">{user?.email || 'user@urbangroom.com'}</p>
                  </div>
                </div>

                <div className="profile-detail-row">
                  <FaCalendarAlt className="detail-row-icon" />
                  <div>
                    <span className="detail-lbl">Customer Since</span>
                    <p className="detail-val">July 2026</p>
                  </div>
                </div>
              </div>

              <Link to="/user/settings" className="btn btn-secondary mt-4 text-center" style={{ display: 'block' }}>
                Edit Settings
              </Link>
            </div>

            {/* Address Book Card */}
            <div className="profile-addresses-card card-item-base mt-4">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 className="card-title" style={{ margin: 0 }}>Address Book</h3>
                <button className="btn btn-outline btn-sm" style={{ width: 'auto', padding: '6px 12px', fontSize: '12px' }}>
                  + Add New
                </button>
              </div>

              <div className="address-items-list">
                {mockAddresses.map(addr => (
                  <div key={addr.id} className="address-item-card">
                    <div className="address-header-row">
                      <span className="address-badge">{addr.label}</span>
                      <FaAddressCard style={{ color: 'var(--subtext)' }} />
                    </div>
                    <p className="address-text-street mt-2">{addr.street}</p>
                    <p className="address-text-city">{addr.city} - {addr.pin}</p>
                    <p className="address-text-phone">Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel: AI Skin profile */}
          <div className="profile-ai-skin-col">
            <div className="profile-ai-skin-card card-item-base">
              <div className="ai-skin-header-badge">
                <FaInfoCircle />
                <span>AI Skin Matching Index</span>
              </div>

              {user?.skinProfile ? (
                <div className="ai-skin-profile-results">
                  <h3 className="ai-results-heading mt-3">Matched Dermal Profile</h3>
                  <p className="normal-text text-subtext">Based on your dynamic skin test matches, we have locked in your grooming characteristics:</p>

                  <div className="skin-metrics-grid mt-4">
                    <div className="metric-box">
                      <span className="metric-lbl">Matched Focus</span>
                      <p className="metric-val" style={{ textTransform: 'capitalize' }}>
                        {user.skinProfile.amSteps[0]?.productName ? user.skinProfile.amSteps[0].productName.split(' ')[0] : 'Balanced'}
                      </p>
                    </div>

                    <div className="metric-box">
                      <span className="metric-lbl">AM Steps</span>
                      <p className="metric-val">{user.skinProfile.amSteps.length} Steps</p>
                    </div>

                    <div className="metric-box">
                      <span className="metric-lbl">PM Steps</span>
                      <p className="metric-val">{user.skinProfile.pmSteps.length} Steps</p>
                    </div>
                  </div>

                  <div className="ingredients-recs-box mt-4">
                    <h4 className="card-title-sm" style={{ fontSize: '14px', fontWeight: 700, marginBottom: '10px' }}>Active ingredients suggested:</h4>
                    <div className="tags-container">
                      <span className="ingredient-tag">Salicylic Acid</span>
                      <span className="ingredient-tag">Tea Tree Oil</span>
                      <span className="ingredient-tag">Jojoba oil</span>
                      <span className="ingredient-tag">Shea Butter</span>
                    </div>
                  </div>

                  <div className="ai-action-footer mt-5">
                    <Link to="/user/dashboard" className="btn btn-primary text-center" style={{ display: 'block' }}>
                      Retake Skin Test
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="ai-skin-empty-state">
                  <h3 className="ai-results-heading mt-3">No Skin Profile Synthesized</h3>
                  <p className="normal-text text-subtext" style={{ padding: '0 20px' }}>You haven't completed our advanced AI skin test. Take the dermal questionnaire on your dashboard to unlock custom active ingredients matching.</p>
                  <Link to="/user/dashboard" className="btn btn-primary mt-4" style={{ width: 'auto' }}>
                    Start Skin Consultation
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
