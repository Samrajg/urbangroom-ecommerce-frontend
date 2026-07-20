import React, { useState } from 'react';
import { FaInbox, FaCheck } from 'react-icons/fa';
import './EnquiryForm.css';

function EnquiryForm() {
  const [formData, setFormData] = useState({
    email: '',
    topic: 'Ingredients Inquiry',
    productId: '101',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message) {
      alert("Please fill in email and message fields.");
      return;
    }
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ email: '', topic: 'Ingredients Inquiry', productId: '101', message: '' });
    }, 4000);
  };

  return (
    <div className="enquiry-page">
      <div className="enquiry-hero">
        <h2>Product Enquiry Form</h2>
        <p>Submit questions regarding ingredients checks, batch sizing, or shipping issues.</p>
      </div>

      <div className="container mt-4">
        <div className="enquiry-container-box">
          <div className="enquiry-header">
            <FaInbox size={30} style={{ color: 'var(--accent)', marginBottom: '10px' }} />
            <h3>Ask Our Grooming Experts</h3>
            <p className="small-text text-subtext">Are you allergic to an ingredient? Or do you want details on organic certifications? Submit a ticket and our laboratory team will get back to you.</p>
          </div>

          {sent ? (
            <div className="enquiry-success">
              <FaCheck size={28} style={{ marginBottom: '12px' }} />
              <h4>Ticket Synthesized!</h4>
              <p>Your enquiry has been successfully logged under Ticket ID: <strong>#ENQ-{Math.floor(Math.random() * 8999) + 1000}</strong>. We will reply to your registered email address shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="enquiry-form">
              <div className="form-group">
                <label>Registered Email Address *</label>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Enquiry Category Topic</label>
                <select 
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                >
                  <option value="Ingredients Inquiry">Ingredients Formulation Details</option>
                  <option value="Allergy Check">Allergic Reactions & Side Checks</option>
                  <option value="Bulk Stock Enquiry">Bulk B2B Purchase Orders</option>
                  <option value="Shipping Issue">Customs / Delivery Delays</option>
                </select>
              </div>

              <div className="form-group">
                <label>Select Relevant Product</label>
                <select 
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                >
                  <option value="101">Premium Beard Oil</option>
                  <option value="102">Charcoal Face Wash</option>
                  <option value="103">Hydrating Face Cream</option>
                  <option value="104">Hair Styling Wax</option>
                  <option value="201">Signature Cologne</option>
                  <option value="202">Exfoliating Scrub</option>
                  <option value="203">Beard Balm</option>
                  <option value="204">Anti-Dandruff Shampoo</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Question Details *</label>
                <textarea 
                  rows="5" 
                  placeholder="Describe your question or allergic concerns in details..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary mt-2">
                Submit Enquiry Ticket
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default EnquiryForm;
