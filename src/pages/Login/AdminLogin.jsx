import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AdminLogin() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/admin/dashboard');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="section-heading">Admin Login</h2>
          <p className="normal-text text-subtext">Access your dashboard</p>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Admin Email</label>
            <input type="email" className="input-field" placeholder="admin@beautystore.com" required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" className="input-field" placeholder="Enter password" required />
          </div>
          
          <button type="submit" className="btn btn-primary">Login</button>
        </form>

        <div className="auth-links" style={{ justifyContent: 'center' }}>
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
