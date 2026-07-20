import React, { useState, useEffect } from 'react';
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from 'react-icons/fa';
import './FAQ.css';

function FAQ() {
  const [activeCategory, setActiveCategory] = useState('general');
  const [activeIndex, setActiveIndex] = useState(null);
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('urbangroom_faqs');
    if (stored) {
      try {
        setFaqs(JSON.parse(stored));
      } catch (err) {
        console.error(err);
      }
    } else {
      const defaults = [
        { id: 1, q: "Are your grooming products safe for sensitive skin?", a: "Yes. All UrbanGroom formulations are dermatologically tested, hypoallergenic, and certified 100% free of parabens, sulfates, and harsh synthetic chemicals. Our AI skin test helps match products to your specific skin needs.", category: 'general' },
        { id: 2, q: "How do I determine my correct routine steps?", a: "We highly recommend taking our AI Skin Consultation test on the User Dashboard. It analyzes your skin parameters, shaving habits, and concerns to output a personalized AM & PM routine.", category: 'general' },
        { id: 3, q: "Are your products cruelty-free?", a: "Absolutely. We strictly enforce a cruelty-free policy. None of our active ingredients or finished formulations are ever tested on animals.", category: 'general' },
        { id: 4, q: "What is your average delivery timeline?", a: "Orders are processed within 24 business hours. Deliveries typically arrive in 3-5 business days depending on your metropolitan zone.", category: 'shipping' },
        { id: 5, q: "Do you offer free delivery?", a: "Yes. We offer free shipping on all orders totaling above ₹999. For orders below this threshold, a standard flat fee of ₹99 applies.", category: 'shipping' },
        { id: 6, q: "How can I track my shipment?", a: "Once your package leaves our fulfillment center, you will receive a email and SMS notification containing a tracking number and link.", category: 'shipping' },
        { id: 7, q: "What is your product return policy?", a: "We offer a hassle-free 7-day return window. If a formulation does not suit your skin, simply email support@urbangroom.com to initiate a full refund or exchange.", category: 'returns' },
        { id: 8, q: "How long does a refund transaction take?", a: "Once the returned parcel is received at our HQ and audited, the refund is processed directly to your original payment mode within 5-7 bank working days.", category: 'returns' }
      ];
      setFaqs(defaults);
      localStorage.setItem('urbangroom_faqs', JSON.stringify(defaults));
    }
  }, []);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const selectCategory = (cat) => {
    setActiveCategory(cat);
    setActiveIndex(null);
  };

  const filteredFaqs = faqs.filter(f => f.category === activeCategory);

  return (
    <div className="faq-page">
      <div className="faq-hero">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about our dermal products, orders, and returns.</p>
      </div>

      <div className="container mt-4">
        <div className="faq-workspace-grid">
          {/* Categories Sidebar */}
          <div className="faq-categories-panel">
            <button 
              className={`faq-cat-btn ${activeCategory === 'general' ? 'active' : ''}`}
              onClick={() => selectCategory('general')}
            >
              General & Formulation
            </button>
            <button 
              className={`faq-cat-btn ${activeCategory === 'shipping' ? 'active' : ''}`}
              onClick={() => selectCategory('shipping')}
            >
              Shipping & Delivery
            </button>
            <button 
              className={`faq-cat-btn ${activeCategory === 'returns' ? 'active' : ''}`}
              onClick={() => selectCategory('returns')}
            >
              Returns & Refunds
            </button>
          </div>

          {/* Accordion panel */}
          <div className="faq-accordion-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
              <FaQuestionCircle size={22} style={{ color: 'var(--accent)' }} />
              <h3 className="card-title" style={{ margin: 0, textTransform: 'capitalize' }}>{activeCategory} Questions</h3>
            </div>

            <div className="accordion-list">
              {filteredFaqs.map((item, idx) => (
                <div key={item.id || idx} className={`accordion-card ${activeIndex === idx ? 'expanded' : ''}`}>
                  <div className="accordion-header" onClick={() => toggleAccordion(idx)}>
                    <span>{item.q}</span>
                    {activeIndex === idx ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                  {activeIndex === idx && (
                    <div className="accordion-body">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
              {filteredFaqs.length === 0 && (
                <p className="small-text text-subtext" style={{ textAlign: 'center', padding: '20px' }}>No FAQ questions published in this category.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQ;
