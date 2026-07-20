import React, { useState } from 'react';
import { FaUserCog, FaLock, FaBell, FaCheck } from 'react-icons/fa';
import useAuth from '../../hooks/useAuth';
import './Settings.css';

function Settings() {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Grooming Explorer',
    email: user?.email || 'user@urbangroom.com'
  });
  const [passData, setPassData] = useState({ current: '', newPass: '', confirm: '' });
  const [notifs, setNotifs] = useState({
    orders: true,
    replenish: true,
    tips: false
  });
  const [savedProfile, setSavedProfile] = useState(false);
  const [savedPass, setSavedPass] = useState(false);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setSavedProfile(true);
    setTimeout(() => setSavedProfile(false), 3000);
  };

  const handlePassSubmit = (e) => {
    e.preventDefault();
    if (passData.newPass !== passData.confirm) {
      alert("New passwords do not match!");
      return;
    }
    setSavedPass(true);
    setPassData({ current: '', newPass: '', confirm: '' });
    setTimeout(() => setSavedPass(false), 3000);
  };

  const toggleNotif = (key) => {
    setNotifs({ ...notifs, [key]: !notifs[key] });
  };

  return (
    <div className="settings-page-wrapper">
      <div className="settings-hero-header">
        <h2>Account Settings</h2>
        <p>Edit personal details, update credentials, and configure notifications.</p>
      </div>

      <div className="container mt-4">
        <div className="settings-grid-layout">
          {/* Left Col: Profile & Password */}
          <div className="settings-forms-col">
            {/* Profile Detail Form */}
            <div className="settings-card card-item-base">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <FaUserCog size={18} style={{ color: 'var(--accent)' }} />
                <h3 className="card-title" style={{ margin: 0 }}>Personal Profile Details</h3>
              </div>

              {savedProfile && (
                <div className="settings-alert-success mb-3">
                  <FaCheck style={{ marginRight: '6px' }} /> Profile details updated successfully!
                </div>
              )}

              <form onSubmit={handleProfileSubmit} className="settings-form">
                <div className="form-group-settings">
                  <label>Full Display Name</label>
                  <input 
                    type="text" 
                    value={profileData.name} 
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group-settings">
                  <label>Registered Email Address</label>
                  <input 
                    type="email" 
                    value={profileData.email} 
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary mt-2">
                  Update Account Details
                </button>
              </form>
            </div>

            {/* Password Form */}
            <div className="settings-card card-item-base mt-4">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <FaLock size={16} style={{ color: 'var(--accent)' }} />
                <h3 className="card-title" style={{ margin: 0 }}>Security Password Update</h3>
              </div>

              {savedPass && (
                <div className="settings-alert-success mb-3">
                  <FaCheck style={{ marginRight: '6px' }} /> Password reset successfully!
                </div>
              )}

              <form onSubmit={handlePassSubmit} className="settings-form">
                <div className="form-group-settings">
                  <label>Current Account Password</label>
                  <input 
                    type="password" 
                    value={passData.current} 
                    onChange={(e) => setPassData({ ...passData, current: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group-settings">
                  <label>New Selected Password</label>
                  <input 
                    type="password" 
                    value={passData.newPass} 
                    onChange={(e) => setPassData({ ...passData, newPass: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group-settings">
                  <label>Confirm New Password</label>
                  <input 
                    type="password" 
                    value={passData.confirm} 
                    onChange={(e) => setPassData({ ...passData, confirm: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-secondary mt-2">
                  Reset Account Password
                </button>
              </form>
            </div>
          </div>

          {/* Right Col: Preferences */}
          <div className="settings-prefs-col">
            <div className="settings-card card-item-base">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <FaBell size={16} style={{ color: 'var(--accent)' }} />
                <h3 className="card-title" style={{ margin: 0 }}>System Notifications</h3>
              </div>
              <p className="small-text text-subtext mb-4">Choose how you wish to be alerted regarding orders and replenishment cycles.</p>

              <div className="prefs-list-group">
                <label className="pref-item-lbl">
                  <input 
                    type="checkbox" 
                    checked={notifs.orders} 
                    onChange={() => toggleNotif('orders')} 
                  />
                  <div>
                    <strong>Order Shipments Alerts</strong>
                    <p>Receive email receipts and real-time shipping carrier tracking links.</p>
                  </div>
                </label>

                <label className="pref-item-lbl">
                  <input 
                    type="checkbox" 
                    checked={notifs.replenish} 
                    onChange={() => toggleNotif('replenish')} 
                  />
                  <div>
                    <strong>Replenishment Notifications</strong>
                    <p>Receive reminder alerts 3 days prior to auto-shipment subscription cycles.</p>
                  </div>
                </label>

                <label className="pref-item-lbl">
                  <input 
                    type="checkbox" 
                    checked={notifs.tips} 
                    onChange={() => toggleNotif('tips')} 
                  />
                  <div>
                    <strong>Grooming tips & Promotions</strong>
                    <p>Receive custom weekly advice matching your AI Consultant Skin parameters.</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
