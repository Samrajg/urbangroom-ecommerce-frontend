import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function ForgotPassword() {
  const navigate = useNavigate();

  const handleSendOTP = (e) => {
    e.preventDefault();
    navigate('/otp');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="section-heading">Forgot Password</h2>
          <p className="normal-text text-subtext">Enter your email to receive an OTP</p>
        </div>
        
        <form onSubmit={handleSendOTP}>
          <div className="input-group">
            <label>Email</label>
            <input type="email" className="input-field" placeholder="Enter your email" required />
          </div>
          
          <button type="submit" className="btn btn-primary">Send OTP</button>
        </form>

        <div className="auth-links" style={{ justifyContent: 'center', marginTop: '24px' }}>
          <Link to="/user/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
