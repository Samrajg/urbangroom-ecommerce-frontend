import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function OTP() {
  const navigate = useNavigate();

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    navigate('/reset-password');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="section-heading">Verify OTP</h2>
          <p className="normal-text text-subtext">Enter the 6-digit code sent to your email</p>
        </div>
        
        <form onSubmit={handleVerifyOTP}>
          <div className="input-group">
            <label>Enter 6 Digit OTP</label>
            <input type="text" className="input-field" placeholder="000000" maxLength="6" required />
          </div>
          
          <button type="submit" className="btn btn-primary">Verify OTP</button>
        </form>

        <div className="auth-links" style={{ justifyContent: 'center', marginTop: '24px' }}>
          <Link to="/user/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default OTP;
