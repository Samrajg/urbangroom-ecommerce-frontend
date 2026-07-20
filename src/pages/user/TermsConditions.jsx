import React from 'react';
import './Legal.css';

function TermsConditions() {
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <h2>Terms & Conditions</h2>
        <p>Effective Date: July 20, 2026</p>
      </div>

      <div className="container mt-4">
        <div className="legal-content-card">
          <section className="legal-section">
            <h3>1. Store Usage Agreements</h3>
            <p>By registering on the UrbanGroom portal and placing orders, you agree to comply with our commercial store guidelines. You must be at least 18 years of age to establish B2B distributor relationships.</p>
          </section>

          <section className="legal-section">
            <h3>2. Subscriptions replenishment</h3>
            <p>Smart Replenish Subscriptions authorize automated recurring billing cycles every 30, 45, or 60 days. You receive a 10% discount on each cycle. Subscriptions can be paused or cancelled via the Subscriptions Dashboard panel at any time without fees.</p>
          </section>

          <section className="legal-section">
            <h3>3. Pricing & Payments</h3>
            <p>All prices listed on the store directory are inclusive of GST taxes. We reserve the right to alter pricing catalogs or coupon campaigns (such as Scratch off codes) without prior notice.</p>
          </section>

          <section className="legal-section">
            <h3>4. Disclaimers</h3>
            <p>While our AI Skin Consultant uses advanced ingredient calculations, recommendations do not constitute clinical medical diagnosis. Discontinue use immediately if skin irritations occur.</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default TermsConditions;
