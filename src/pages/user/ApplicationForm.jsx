import React, { useState } from 'react';
import { FaUserTie, FaCheckCircle } from 'react-icons/fa';
import './ApplicationForm.css';

function ApplicationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'distributor',
    territory: '',
    motivation: '',
    resumeName: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resumeName: e.target.files[0].name });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in all mandatory fields.");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', role: 'distributor', territory: '', motivation: '', resumeName: '' });
    }, 4500);
  };

  return (
    <div className="application-page">
      <div className="application-hero">
        <h2>Partner Application Form</h2>
        <p>Apply to become a licensed retail distributor, barber franchise, or grooming partner.</p>
      </div>

      <div className="container mt-4">
        <div className="application-container-box">
          <div className="application-header-intro">
            <FaUserTie size={32} style={{ color: 'var(--accent)', marginBottom: '12px' }} />
            <h3>UrbanGroom B2B Partnership Program</h3>
            <p className="small-text text-subtext">Submit your credentials below. Our partner division reviews all applications and schedules discovery calls within 3 business days.</p>
          </div>

          {submitted ? (
            <div className="application-success-box">
              <FaCheckCircle size={36} color="#10b981" style={{ marginBottom: '16px' }} />
              <h4>Application Submitted Successfully!</h4>
              <p>Thank you for your interest in partnering with UrbanGroom. An executive from our dealer network department has been assigned to your file and will contact you via email ({formData.email}) shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="application-form">
              <div className="form-row-double">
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
                    placeholder="Enter your business email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row-double">
                <div className="form-group">
                  <label>Contact Phone Number *</label>
                  <input 
                    type="tel" 
                    placeholder="e.g. +91 9876543210" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Proposed Partnership Role *</label>
                  <select 
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  >
                    <option value="distributor">Retail Distributor (Stockist)</option>
                    <option value="salon">Barber Shop / Salon Franchise</option>
                    <option value="beautician">Certified Grooming Consultant (Affiliate)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Target Coverage Territory (Cities/States) *</label>
                <input 
                  type="text" 
                  placeholder="e.g. Mumbai Metro Area, Karnataka State" 
                  value={formData.territory}
                  onChange={(e) => setFormData({ ...formData, territory: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Tell us about your business background & distribution capabilities</label>
                <textarea 
                  rows="4" 
                  placeholder="Summarize your current logistics, setup size, and why you wish to distribute UrbanGroom."
                  value={formData.motivation}
                  onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                ></textarea>
              </div>

              <div className="form-group">
                <label>Attach Business License / Company Profile (Mock File Upload)</label>
                <div className="file-input-wrapper">
                  <input 
                    type="file" 
                    id="business_file" 
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="business_file" className="file-custom-button">
                    Choose Document File
                  </label>
                  <span className="file-name-label">
                    {formData.resumeName ? formData.resumeName : 'No file selected (PDF/DOCX)'}
                  </span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary mt-2">
                Submit Partnership Application
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ApplicationForm;
