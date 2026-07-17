import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function UserLogin() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/user/dashboard');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="section-heading">User Login</h2>
          <p className="normal-text text-subtext">Welcome back to BeautyStore</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input type="email" className="input-field" placeholder="Enter your email" required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" className="input-field" placeholder="Enter your password" required />
          </div>
          
          <button type="submit" className="btn btn-primary">Login</button>
        </form>

        <div className="auth-links">
          <Link to="/register">Create Account</Link>
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>
        
        <div className="auth-links" style={{ justifyContent: 'center', marginTop: '16px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
          <span className="text-subtext">Are you an administrator? <Link to="/admin/login">Login as Admin</Link></span>
        </div>
      </div>
    </div>
  );
}

export default UserLogin;
