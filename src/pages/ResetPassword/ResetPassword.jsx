import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function ResetPassword() {
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();
    navigate('/user/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="section-heading">Reset Password</h2>
          <p className="normal-text text-subtext">Enter your new password below</p>
        </div>
        
        <form onSubmit={handleReset}>
          <div className="input-group">
            <label>New Password</label>
            <input type="password" className="input-field" placeholder="Enter new password" required />
          </div>
          <div className="input-group">
            <label>Confirm Password</label>
            <input type="password" className="input-field" placeholder="Confirm new password" required />
          </div>
          
          <button type="submit" className="btn btn-primary">Reset Password</button>
        </form>

        <div className="auth-links" style={{ justifyContent: 'center', marginTop: '24px' }}>
          <Link to="/user/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
