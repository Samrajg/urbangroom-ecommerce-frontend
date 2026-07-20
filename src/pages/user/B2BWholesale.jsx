import React, { useState, useMemo } from 'react';
import { FaBuilding, FaCalculator, FaTruckLoading, FaFileInvoiceDollar, FaCheck } from 'react-icons/fa';
import './B2BWholesale.css';

function B2BWholesale() {
  const [qty, setQty] = useState(500);
  const [selectedProduct, setSelectedProduct] = useState('Premium Beard Oil');
  const [submitted, setSubmitted] = useState(false);
  const [dealerName, setDealerName] = useState('');
  const [dealerEmail, setDealerEmail] = useState('');

  // Calculate pricing curves dynamically
  const math = useMemo(() => {
    let unitBase = 350; // default for 100 units
    if (qty >= 2500) {
      unitBase = 150; // heavy volume bulk
    } else if (qty >= 1000) {
      unitBase = 220; // high volume bulk
    } else if (qty >= 500) {
      unitBase = 280; // moderate volume bulk
    }

    const itemTotal = qty * unitBase;
    const weight = Number((qty * 0.15).toFixed(1)); // 150g per bottle
    const tax = Math.round(itemTotal * 0.18); // 18% GST
    const shipping = qty >= 1000 ? 0 : Math.round(weight * 12); // Free cargo over 1000 units
    const grandTotal = itemTotal + tax + shipping;

    return { unitBase, itemTotal, weight, tax, shipping, grandTotal };
  }, [qty]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!dealerName || !dealerEmail) {
      alert("Please fill in contact name and email fields.");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setDealerName('');
      setDealerEmail('');
    }, 4500);
  };

  return (
    <div className="wholesale-page">
      <div className="wholesale-hero">
        <h2>B2B Wholesale Quote Builder</h2>
        <p>Estimate logistics bulk quotes, volumetric weights, and volume pricing discounts on custom wholesale orders.</p>
      </div>

      <div className="container mt-4">
        <div className="wholesale-grid">
          
          {/* Calculator controls */}
          <div className="wholesale-calculator">
            <div className="wholesale-card card-item-base">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaCalculator style={{ color: 'var(--accent)' }} />
                <h3 className="card-title" style={{ margin: 0 }}>Configure Bulk Order</h3>
              </div>

              <div className="form-group-wholesale mt-4">
                <label>Select Formulation</label>
                <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)}>
                  <option>Premium Beard Oil</option>
                  <option>Charcoal Face Wash</option>
                  <option>Hydrating Face Cream</option>
                  <option>Signature Cologne</option>
                </select>
              </div>

              <div className="slider-group mt-4">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label>Order Quantity (Bottles)</label>
                  <strong>{qty} units</strong>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="5000" 
                  step="50" 
                  value={qty} 
                  onChange={(e) => setQty(Number(e.target.value))}
                />
                <div className="slider-limits">
                  <span>100 units</span>
                  <span>5,000 units</span>
                </div>
              </div>

              <div className="bulk-pricing-tiers mt-4">
                <span className="small-lbl">Volumetric Discount Tiers:</span>
                <div className="tiers-list mt-2">
                  <div className={`tier-item ${qty < 500 ? 'active' : ''}`}>100+ units: <strong>₹ 350 / unit</strong></div>
                  <div className={`tier-item ${qty >= 500 && qty < 1000 ? 'active' : ''}`}>500+ units: <strong>₹ 280 / unit</strong></div>
                  <div className={`tier-item ${qty >= 1000 && qty < 2500 ? 'active' : ''}`}>1,000+ units: <strong>₹ 220 / unit</strong></div>
                  <div className={`tier-item ${qty >= 2500 ? 'active' : ''}`}>2,500+ units: <strong>₹ 150 / unit</strong></div>
                </div>
              </div>
            </div>

            {/* Request Quote form */}
            <div className="wholesale-card card-item-base mt-4">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <FaBuilding style={{ color: 'var(--accent)' }} />
                <h3 className="card-title" style={{ margin: 0 }}>Submit Dealer Request</h3>
              </div>

              {submitted ? (
                <div className="wholesale-success">
                  <FaCheck size={20} />
                  <div>
                    <strong>Quote Request Staged!</strong>
                    <p className="small-text" style={{ margin: 0 }}>Ticket staged successfully under ID: <strong>#B2B-{Math.floor(Math.random() * 89999) + 10000}</strong>. We will email the official invoice contract shortly.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="wholesale-form">
                  <div className="form-group-wholesale">
                    <label>Dealer Company / Contact Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Groom Labs Distributors" 
                      value={dealerName}
                      onChange={(e) => setDealerName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group-wholesale mt-3">
                    <label>Corporate Email Address</label>
                    <input 
                      type="email" 
                      placeholder="e.g. procurement@groomlabs.com" 
                      value={dealerEmail}
                      onChange={(e) => setDealerEmail(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary mt-3" style={{ width: '100%' }}>
                    Request Pro Forma Invoice
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Pricing calculations details */}
          <div className="wholesale-pricing-details">
            <div className="pricing-sticky-wholesale">
              
              <div className="wholesale-card card-item-base pricing-summary-wholesale">
                <h3 className="card-title" style={{ fontSize: '15px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>Estimate Invoice Breakdown</h3>

                <div className="wholesale-breakdown-details mt-4">
                  <div className="breakdown-row">
                    <span>Target Formulation</span>
                    <strong>{selectedProduct}</strong>
                  </div>

                  <div className="breakdown-row">
                    <span>Volumetric Order Quantity</span>
                    <strong>{qty} bottles</strong>
                  </div>

                  <div className="breakdown-row">
                    <span>Base wholesale Cost</span>
                    <strong>₹ {math.unitBase} / unit</strong>
                  </div>

                  <div className="breakdown-row">
                    <span>Total Cargo Weight</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold' }}>
                      <FaTruckLoading style={{ color: 'var(--subtext)' }} /> {math.weight} kg
                    </span>
                  </div>

                  <div className="breakdown-row mt-3" style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
                    <span>Goods Subtotal</span>
                    <strong>₹ {math.itemTotal}</strong>
                  </div>

                  <div className="breakdown-row">
                    <span>GST taxes (18%)</span>
                    <strong>₹ {math.tax}</strong>
                  </div>

                  <div className="breakdown-row">
                    <span>Cargo shipping freight</span>
                    <strong>{math.shipping === 0 ? 'FREE' : `₹ ${math.shipping}`}</strong>
                  </div>

                  <div className="breakdown-row grand-total-wholesale mt-4">
                    <span>Total Cost Estimation</span>
                    <strong>₹ {math.grandTotal}</strong>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default B2BWholesale;
