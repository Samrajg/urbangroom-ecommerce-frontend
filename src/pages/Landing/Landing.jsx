import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-content-split">
        <div className="landing-text-section">
          <h1 className="hero-heading">Welcome to our shop</h1>
          <p className="normal-text text-subtext landing-paragraph">
            Modern men's cosmetic products are specifically engineered to elevate
            daily grooming routines with subtle, high-performance results. Tailored
            for thicker, typically oilier male skin, these advanced formulations focus
            on delivering a natural, undetectable finish that enhances appearance
            without feeling heavy. Discover practical, lightweight skincare and makeup
            essentials that boost your daily confidence and project a sharp,
            well-groomed image.
          </p>
          <button 
            className="btn btn-primary landing-btn" 
            onClick={() => navigate('/user/login')}
          >
            Login to Continue
          </button>
        </div>
        
        <div className="landing-image-section">
          <img
            src="https://procosmeticsoem.com/templates/yootheme/cache/49/mens%20skin%20care%20sample-49abc4b4.jpeg"
            alt="Men's skin care sample"
            className="landing-hero-img"
          />
        </div>
      </div>
    </div>
  );
}

export default Landing;
