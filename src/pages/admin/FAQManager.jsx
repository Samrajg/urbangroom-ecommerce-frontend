import React, { useState, useEffect } from 'react';
import { FaPlus, FaTrash, FaEdit, FaSave, FaTimes, FaQuestionCircle } from 'react-icons/fa';

function FAQManager() {
  const [faqs, setFaqs] = useState([]);
  const [formData, setFormData] = useState({ id: null, q: '', a: '', category: 'general' });
  const [isEditing, setIsEditing] = useState(false);

  const defaultFaqs = {
    general: [
      { id: 1, q: "Are your grooming products safe for sensitive skin?", a: "Yes. All UrbanGroom formulations are dermatologically tested, hypoallergenic, and certified 100% free of parabens, sulfates, and harsh synthetic chemicals. Our AI skin test helps match products to your specific skin needs.", category: 'general' },
      { id: 2, q: "How do I determine my correct routine steps?", a: "We highly recommend taking our AI Skin Consultation test on the User Dashboard. It analyzes your skin parameters, shaving habits, and concerns to output a personalized AM & PM routine.", category: 'general' },
      { id: 3, q: "Are your products cruelty-free?", a: "Absolutely. We strictly enforce a cruelty-free policy. None of our active ingredients or finished formulations are ever tested on animals.", category: 'general' }
    ],
    shipping: [
      { id: 4, q: "What is your average delivery timeline?", a: "Orders are processed within 24 business hours. Deliveries typically arrive in 3-5 business days depending on your metropolitan zone.", category: 'shipping' },
      { id: 5, q: "Do you offer free delivery?", a: "Yes. We offer free shipping on all orders totaling above ₹999. For orders below this threshold, a standard flat fee of ₹99 applies.", category: 'shipping' },
      { id: 6, q: "How can I track my shipment?", a: "Once your package leaves our fulfillment center, you will receive a email and SMS notification containing a tracking number and link.", category: 'shipping' }
    ],
    returns: [
      { id: 7, q: "What is your product return policy?", a: "We offer a hassle-free 7-day return window. If a formulation does not suit your skin, simply email support@urbangroom.com to initiate a full refund or exchange.", category: 'returns' },
      { id: 8, q: "How long does a refund transaction take?", a: "Once the returned parcel is received at our HQ and audited, the refund is processed directly to your original payment mode within 5-7 bank working days.", category: 'returns' }
    ]
  };

  // Load FAQs from LocalStorage
  useEffect(() => {
    const stored = localStorage.getItem('urbangroom_faqs');
    if (stored) {
      try {
        setFaqs(JSON.parse(stored));
      } catch (err) {
        console.error(err);
      }
    } else {
      // Flatten defaults
      const flattened = [
        ...defaultFaqs.general,
        ...defaultFaqs.shipping,
        ...defaultFaqs.returns
      ];
      setFaqs(flattened);
      localStorage.setItem('urbangroom_faqs', JSON.stringify(flattened));
    }
  }, []);

  const saveToStorage = (updated) => {
    setFaqs(updated);
    localStorage.setItem('urbangroom_faqs', JSON.stringify(updated));
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.q || !formData.a) {
      alert("Please fill in question and answer fields.");
      return;
    }

    if (isEditing) {
      const updated = faqs.map(item => item.id === formData.id ? { ...formData } : item);
      saveToStorage(updated);
      setIsEditing(false);
    } else {
      const newItem = {
        ...formData,
        id: Date.now()
      };
      saveToStorage([...faqs, newItem]);
    }

    setFormData({ id: null, q: '', a: '', category: 'general' });
  };

  const startEdit = (item) => {
    setFormData({ ...item });
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setFormData({ id: null, q: '', a: '', category: 'general' });
    setIsEditing(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      const updated = faqs.filter(item => item.id !== id);
      saveToStorage(updated);
    }
  };

  return (
    <div className="faq-manager-container">
      <style>{`
        .faq-manager-container {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .faq-manager-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 24px;
        }
        @media (max-width: 900px) {
          .faq-manager-grid {
            grid-template-columns: 1fr;
          }
        }
        .faq-form-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          border: 1px solid var(--border);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          height: fit-content;
        }
        .faq-list-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          border: 1px solid var(--border);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .faq-items-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 16px;
        }
        .faq-manager-item {
          background: #f8fafc;
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 16px;
          position: relative;
        }
        .faq-category-badge {
          display: inline-block;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          background: #e2e8f0;
          color: #475569;
          padding: 2px 8px;
          border-radius: 4px;
          margin-bottom: 8px;
        }
        .faq-manager-actions {
          position: absolute;
          top: 16px;
          right: 16px;
          display: flex;
          gap: 8px;
        }
        .action-btn-faq {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          transition: opacity 0.2s;
        }
        .action-btn-faq:hover {
          opacity: 0.7;
        }
        .form-group-faq {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 14px;
        }
        .form-group-faq label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text);
        }
        .form-group-faq input, .form-group-faq textarea, .form-group-faq select {
          padding: 10px;
          border: 1px solid var(--border);
          border-radius: 6px;
          font-family: 'Inter', sans-serif;
          font-size: 13.5px;
          background: #f8fafc;
          outline: none;
        }
        .form-group-faq input:focus, .form-group-faq textarea:focus, .form-group-faq select:focus {
          border-color: var(--accent);
          background: white;
        }
      `}</style>

      <div className="admin-page-header">
        <h2 className="section-heading">FAQ Content Manager</h2>
        <p className="text-subtext">Add, update, or delete FAQ articles displaying on the customer support portal.</p>
      </div>

      <div className="faq-manager-grid">
        {/* Form Column */}
        <div className="faq-form-card">
          <h3 className="card-title mb-4">{isEditing ? 'Edit FAQ Article' : 'Create FAQ Article'}</h3>
          <form onSubmit={handleFormSubmit}>
            <div className="form-group-faq">
              <label>FAQ Category Topic</label>
              <select name="category" value={formData.category} onChange={handleInputChange}>
                <option value="general">General & Formulation</option>
                <option value="shipping">Shipping & Delivery</option>
                <option value="returns">Returns & Refunds</option>
              </select>
            </div>

            <div className="form-group-faq">
              <label>Question Prompt</label>
              <input 
                type="text" 
                name="q"
                placeholder="e.g. Do you ship internationally?"
                value={formData.q} 
                onChange={handleInputChange} 
                required 
              />
            </div>

            <div className="form-group-faq">
              <label>Detailed Answer</label>
              <textarea 
                rows="5"
                name="a"
                placeholder="Provide accurate, detailed support documentation..."
                value={formData.a} 
                onChange={handleInputChange} 
                required 
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn btn-primary" style={{ flexGrow: 1 }}>
                {isEditing ? <><FaSave style={{ marginRight: '6px' }} /> Save Edits</> : <><FaPlus style={{ marginRight: '6px' }} /> Publish Article</>}
              </button>
              {isEditing && (
                <button type="button" className="btn btn-secondary" onClick={cancelEdit}>
                  <FaTimes />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List Column */}
        <div className="faq-list-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FaQuestionCircle size={20} style={{ color: 'var(--accent)' }} />
            <h3 className="card-title" style={{ margin: 0 }}>Published Articles ({faqs.length})</h3>
          </div>

          <div className="faq-items-list">
            {faqs.map(item => (
              <div key={item.id} className="faq-manager-item">
                <span className="faq-category-badge">{item.category}</span>
                <div className="faq-manager-actions">
                  <button className="action-btn-faq" title="Edit Article" onClick={() => startEdit(item)} style={{ color: '#0d6efd' }}>
                    <FaEdit size={16} />
                  </button>
                  <button className="action-btn-faq" title="Delete Article" onClick={() => handleDelete(item.id)} style={{ color: 'var(--error)' }}>
                    <FaTrash size={16} />
                  </button>
                </div>
                <h4 style={{ fontSize: '14.5px', fontWeight: 700, margin: '4px 0 8px 0', paddingRight: '60px' }}>{item.q}</h4>
                <p style={{ fontSize: '13px', color: 'var(--subtext)', lineHeight: 1.5, margin: 0 }}>{item.a}</p>
              </div>
            ))}
            {faqs.length === 0 && (
              <p className="small-text text-subtext" style={{ textAlign: 'center', padding: '30px' }}>No FAQ articles exist. Add one using the form!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQManager;
