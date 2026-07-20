import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import './ContactUs.css';

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h2>Contact Us</h2>
        <p>Have questions about formulations, shipping, or partners? Get in touch with us.</p>
      </div>

      <div className="container mt-4">
        <div className="contact-grid">
          {/* Info Card Panel */}
          <div className="contact-info-panel">
            <h3 className="panel-title">Get in Touch</h3>
            <p className="normal-text text-subtext mb-4">Our grooming support team answers inquiries within 24 business hours.</p>
            
            <div className="info-items">
              <div className="info-item">
                <FaPhone className="info-icon" />
                <div>
                  <strong>Phone Support</strong>
                  <p>+1 (800) 555-0199 (Mon-Fri 9AM-6PM)</p>
                </div>
              </div>
              
              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <div>
                  <strong>Email Inquiries</strong>
                  <p>support@urbangroom.com</p>
                </div>
              </div>

              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <div>
                  <strong>HQ Address</strong>
                  <p>500 Premium Dermal Way, Suite 10, New York, NY 10001</p>
                </div>
              </div>
            </div>

            {/* Mock Google Map */}
            <div className="mock-map">
              <span>Google Maps Location Mock</span>
            </div>
          </div>

          {/* Form Panel */}
          <div className="contact-form-panel">
            <h3 className="panel-title">Send a Message</h3>
            
            {submitted ? (
              <div className="form-success-alert">
                <FaPaperPlane size={24} style={{ marginBottom: '12px' }} />
                <h4>Message Sent!</h4>
                <p>Thank you for reaching out. We have logged your request and our support desk will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <input 
                    type="text" 
                    placeholder="Inquiry subject" 
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Your Message *</label>
                  <textarea 
                    rows="5" 
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary mt-2">
                  <FaPaperPlane style={{ marginRight: '6px' }} /> Submit Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
