import React, { useState } from 'react';
import { FaTicketAlt, FaTrash, FaPlus, FaGripHorizontal, FaTimes, FaInbox } from 'react-icons/fa';

function Coupons() {
  const [draggableRules] = useState([
    { id: 'r1', type: 'rule', value: '10%', name: '10% Discount', codeSuffix: '10' },
    { id: 'r2', type: 'rule', value: '20%', name: '20% Discount', codeSuffix: '20' },
    { id: 'r3', type: 'rule', value: '30%', name: '30% Discount', codeSuffix: '30' },
    { id: 'r4', type: 'rule', value: 'Free Shipping', name: 'Free Shipping', codeSuffix: 'SHIP' },
    { id: 'r5', type: 'rule', value: 'BOGO', name: 'Buy 1 Get 1', codeSuffix: 'BOGO' },
  ]);

  const [draggableCategories] = useState([
    { id: 'c1', type: 'category', name: 'Beard Care', codePrefix: 'BEARD' },
    { id: 'c2', type: 'category', name: 'Skincare', codePrefix: 'SKIN' },
    { id: 'c3', type: 'category', name: 'Haircare', codePrefix: 'HAIR' },
    { id: 'c4', type: 'category', name: 'Fragrance', codePrefix: 'FRAG' },
  ]);

  const [activeCoupons, setActiveCoupons] = useState([
    { id: 101, code: 'BEARD20', discount: '20% Discount', category: 'Beard Care', description: '20% off all Beard Care items', status: 'Active' },
    { id: 102, code: 'SKINSHIP', discount: 'Free Shipping', category: 'Skincare', description: 'Free shipping on Skincare products', status: 'Active' },
  ]);

  // Drag states
  const [droppedRule, setDroppedRule] = useState(null);
  const [droppedCategory, setDroppedCategory] = useState(null);
  const [isOverRuleSlot, setIsOverRuleSlot] = useState(false);
  const [isOverCatSlot, setIsOverCatSlot] = useState(false);

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(item));
  };

  const handleDragOver = (e, type) => {
    e.preventDefault();
    if (type === 'rule') {
      setIsOverRuleSlot(true);
    } else {
      setIsOverCatSlot(true);
    }
  };

  const handleDragLeave = (type) => {
    if (type === 'rule') {
      setIsOverRuleSlot(false);
    } else {
      setIsOverCatSlot(false);
    }
  };

  const handleDrop = (e, type) => {
    e.preventDefault();
    setIsOverRuleSlot(false);
    setIsOverCatSlot(false);
    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (type === 'rule' && data.type === 'rule') {
        setDroppedRule(data);
      } else if (type === 'category' && data.type === 'category') {
        setDroppedCategory(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const createCoupon = () => {
    if (!droppedRule || !droppedCategory) return;

    const couponCode = `${droppedCategory.codePrefix}${droppedRule.codeSuffix}`.toUpperCase();
    
    // Check if duplicate code
    if (activeCoupons.some(c => c.code === couponCode)) {
      alert("This coupon code already exists!");
      return;
    }

    const newCoupon = {
      id: Date.now(),
      code: couponCode,
      discount: droppedRule.name,
      category: droppedCategory.name,
      description: `${droppedRule.name} on ${droppedCategory.name}`,
      status: 'Active'
    };

    setActiveCoupons([newCoupon, ...activeCoupons]);
    setDroppedRule(null);
    setDroppedCategory(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this coupon?")) {
      setActiveCoupons(activeCoupons.filter(c => c.id !== id));
    }
  };

  return (
    <div className="coupons-container">
      {/* Dynamic inline styles */}
      <style>{`
        .coupons-container {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .coupons-grid {
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 24px;
        }
        @media (max-width: 900px) {
          .coupons-grid {
            grid-template-columns: 1fr;
          }
        }
        .sidebar-panel {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .draggable-section {
          background: white;
          border-radius: 12px;
          padding: 20px;
          border: 1px solid var(--border);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .section-title-sub {
          font-size: 13px;
          font-weight: 700;
          color: var(--subtext);
          margin-bottom: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border);
          padding-bottom: 6px;
        }
        .drag-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .drag-item {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #F8FAFC;
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 10px 14px;
          cursor: grab;
          font-size: 14px;
          font-weight: 600;
          color: var(--text);
          transition: all 0.2s ease;
          user-select: none;
        }
        .drag-item:hover {
          border-color: var(--accent);
          background: #eff6ff;
          transform: translateY(-1px);
          box-shadow: 0 2px 6px rgba(37, 99, 235, 0.08);
        }
        .drag-item:active {
          cursor: grabbing;
        }
        .builder-workspace {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .dropzone-container {
          background: white;
          border-radius: 16px;
          padding: 32px;
          border: 1px solid var(--border);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .drop-slots-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }
        @media (max-width: 600px) {
          .drop-slots-grid {
            grid-template-columns: 1fr;
          }
        }
        .drop-slot {
          height: 130px;
          border: 2px dashed #cbd5e1;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #f8fafc;
          color: #64748b;
          transition: all 0.25s ease;
        }
        .drop-slot.active-drag {
          border-color: var(--accent);
          background: #eff6ff;
          color: #1d4ed8;
          border-style: dashed;
        }
        .drop-slot.filled {
          border-style: solid;
          border-color: #10b981;
          background: #ecfdf5;
          color: #047857;
        }
        .slot-val {
          font-weight: 700;
          font-size: 16px;
          color: #0f172a;
        }
        .slot-val.success {
          color: #047857;
        }
        .dropzone-result-box {
          background: #f8fafc;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .coupon-preview-card {
          background: linear-gradient(135deg, #1e293b, #0f172a);
          color: white;
          border-radius: 10px;
          padding: 16px 32px;
          font-family: monospace;
          font-size: 24px;
          letter-spacing: 3px;
          font-weight: bold;
          border: 2px dashed rgba(255, 255, 255, 0.25);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }
        .active-coupons-container {
          background: white;
          border-radius: 16px;
          padding: 24px;
          border: 1px solid var(--border);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .coupons-card-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
          margin-top: 16px;
        }
        .coupon-card {
          background: #f8fafc;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          position: relative;
          border-left: 5px solid var(--accent);
        }
        .coupon-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .coupon-badge-code {
          background: #e2e8f0;
          color: #1e293b;
          padding: 4px 12px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 0.5px;
        }
        .coupon-card-trash {
          background: none;
          border: none;
          color: var(--error);
          cursor: pointer;
          padding: 4px;
          transition: opacity 0.2s;
        }
        .coupon-card-trash:hover {
          opacity: 0.7;
        }
      `}</style>

      <div className="admin-page-header">
        <h2 className="section-heading">Coupon Workspace</h2>
        <p className="text-subtext">Drag products categories and discount logic nodes together to synthesize coupons.</p>
      </div>

      <div className="coupons-grid">
        {/* Left Side: Draggable elements */}
        <div className="sidebar-panel">
          <div className="draggable-section">
            <h4 className="section-title-sub">1. Discount Rules</h4>
            <div className="drag-list">
              {draggableRules.map(rule => (
                <div 
                  key={rule.id} 
                  className="drag-item"
                  draggable
                  onDragStart={(e) => handleDragStart(e, rule)}
                >
                  <FaGripHorizontal style={{ color: '#94a3b8' }} />
                  <span>{rule.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="draggable-section">
            <h4 className="section-title-sub">2. Categories</h4>
            <div className="drag-list">
              {draggableCategories.map(cat => (
                <div 
                  key={cat.id} 
                  className="drag-item"
                  draggable
                  onDragStart={(e) => handleDragStart(e, cat)}
                >
                  <FaGripHorizontal style={{ color: '#94a3b8' }} />
                  <span>{cat.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Workspace */}
        <div className="builder-workspace">
          <div className="dropzone-container">
            <h3 className="card-title mb-4">Coupon Synthesis Drop Zone</h3>
            
            <div className="drop-slots-grid">
              {/* Category Slot */}
              <div 
                className={`drop-slot ${isOverCatSlot ? 'active-drag' : ''} ${droppedCategory ? 'filled' : ''}`}
                onDragOver={(e) => handleDragOver(e, 'category')}
                onDragLeave={() => handleDragLeave('category')}
                onDrop={(e) => handleDrop(e, 'category')}
              >
                {droppedCategory ? (
                  <>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category Dropped</span>
                    <span className="slot-val success">{droppedCategory.name}</span>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }} onClick={() => setDroppedCategory(null)}>
                      <FaTimes /> Remove
                    </button>
                  </>
                ) : (
                  <>
                    <FaInbox size={28} style={{ opacity: 0.6 }} />
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Drop Category Here</span>
                  </>
                )}
              </div>

              {/* Rule Slot */}
              <div 
                className={`drop-slot ${isOverRuleSlot ? 'active-drag' : ''} ${droppedRule ? 'filled' : ''}`}
                onDragOver={(e) => handleDragOver(e, 'rule')}
                onDragLeave={() => handleDragLeave('rule')}
                onDrop={(e) => handleDrop(e, 'rule')}
              >
                {droppedRule ? (
                  <>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Discount Dropped</span>
                    <span className="slot-val success">{droppedRule.name}</span>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }} onClick={() => setDroppedRule(null)}>
                      <FaTimes /> Remove
                    </button>
                  </>
                ) : (
                  <>
                    <FaTicketAlt size={28} style={{ opacity: 0.6 }} />
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Drop Discount Rule Here</span>
                  </>
                )}
              </div>
            </div>

            {droppedCategory && droppedRule ? (
              <div className="dropzone-result-box">
                <span className="small-text text-subtext">Generated Coupon Preview</span>
                <div className="coupon-preview-card">
                  {droppedCategory.codePrefix}{droppedRule.codeSuffix}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn btn-primary" style={{ width: 'auto' }} onClick={createCoupon}>
                    <FaPlus style={{ marginRight: '6px' }} /> Create Active Coupon
                  </button>
                  <button className="btn btn-secondary" style={{ width: 'auto' }} onClick={() => { setDroppedRule(null); setDroppedCategory(null); }}>
                    Clear
                  </button>
                </div>
              </div>
            ) : (
              <div className="dropzone-result-box" style={{ background: '#f8fafc', color: '#64748b' }}>
                <p className="small-text">Drag one item from **Discount Rules** and one from **Categories** to generate a coupon preview.</p>
              </div>
            )}
          </div>

          {/* Active Coupons List */}
          <div className="active-coupons-container">
            <h3 className="card-title">Active Store Coupons</h3>
            <div className="coupons-card-grid">
              {activeCoupons.map(coupon => (
                <div key={coupon.id} className="coupon-card">
                  <div className="coupon-header">
                    <span className="coupon-badge-code">{coupon.code}</span>
                    <button className="coupon-card-trash" onClick={() => handleDelete(coupon.id)}>
                      <FaTrash size={16} />
                    </button>
                  </div>
                  <div style={{ marginTop: '8px' }}>
                    <p className="normal-text" style={{ fontWeight: 700 }}>{coupon.discount}</p>
                    <p className="small-text text-subtext">{coupon.category}</p>
                    <p className="small-text" style={{ marginTop: '4px', color: '#475569' }}>{coupon.description}</p>
                  </div>
                </div>
              ))}
              {activeCoupons.length === 0 && (
                <p className="small-text text-subtext" style={{ gridColumn: 'span 3', textAlign: 'center', padding: '20px' }}>No active coupons. Create one above!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Coupons;
