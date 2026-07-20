import React from 'react';
import './Legal.css';

function PrivacyPolicy() {
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <h2>Privacy Policy</h2>
        <p>Effective Date: July 20, 2026</p>
      </div>

      <div className="container mt-4">
        <div className="legal-content-card">
          <section className="legal-section">
            <h3>1. Data We Collect</h3>
            <p>We collect personal information that you provide to us when registering, placing orders, subscribing to grooming deliveries, or taking our AI Skin Consultation test. This includes name, email address, physical address, phone number, and dermal characteristics.</p>
          </section>

          <section className="legal-section">
            <h3>2. How We Use Your Data</h3>
            <p>Your details are processed to manage shopping cart checkouts, ship subscription orders, and feed our skin-matching algorithms to recommend suitable oils and face washes. We do not sell or trade your data to third-party brokers.</p>
          </section>

          <section className="legal-section">
            <h3>3. Cookie Policies</h3>
            <p>We employ standard browser cookies to retain your shopping cart configuration, localStorage variables, and session details to improve portal performance.</p>
          </section>

          <section className="legal-section">
            <h3>4. Contact Privacy Desk</h3>
            <p>For inquiries regarding data erasure or account updates, please open an ingredients check ticket or email privacy@urbangroom.com.</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
