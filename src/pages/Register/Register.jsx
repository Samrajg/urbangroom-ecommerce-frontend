import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/user/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="section-heading">Create Account</h2>
          <p className="normal-text text-subtext">Join BeautyStore today</p>
        </div>
        
        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label>Full Name</label>
            <input type="text" className="input-field" placeholder="John Doe" required />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input type="email" className="input-field" placeholder="Enter your email" required />
          </div>
          <div className="input-group">
            <label>Phone Number</label>
            <input type="tel" className="input-field" placeholder="+1 234 567 890" required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" className="input-field" placeholder="Create password" required />
          </div>
          <div className="input-group">
            <label>Confirm Password</label>
            <input type="password" className="input-field" placeholder="Confirm password" required />
          </div>
          
          <button type="submit" className="btn btn-primary">Create Account</button>
        </form>

        <div className="auth-links" style={{ justifyContent: 'center', marginTop: '24px' }}>
          <span className="text-subtext">Already have an account? <Link to="/user/login">Login here</Link></span>
        </div>
      </div>
    </div>
  );
}

export default Register;
