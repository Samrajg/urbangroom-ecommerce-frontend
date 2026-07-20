import React, { useState } from 'react';
import { FaCalendarAlt, FaToggleOn, FaToggleOff, FaStepForward, FaUndo } from 'react-icons/fa';
import './Subscriptions.jsx'; // We'll keep stylesheet next to it
import './Subscriptions.css';

function Subscriptions() {
  const [subs, setSubs] = useState([
    { id: 1, productName: 'Premium Beard Oil', interval: 30, price: '₹ 449', nextBilling: 'August 18, 2026', active: true },
    { id: 2, productName: 'Charcoal Face Wash', interval: 45, price: '₹ 269', nextBilling: 'September 2, 2026', active: true }
  ]);

  const [alerts, setAlerts] = useState({});

  const toggleSub = (id) => {
    setSubs(subs.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  const handleSkip = (id, name) => {
    setAlerts(prev => ({ ...prev, [id]: `Next shipment of ${name} skipped successfully!` }));
    setSubs(subs.map(s => {
      if (s.id === id) {
        const nextDate = new Date(s.nextBilling);
        nextDate.setDate(nextDate.getDate() + s.interval);
        return { ...s, nextBilling: nextDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) };
      }
      return s;
    }));
    setTimeout(() => {
      setAlerts(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 4000);
  };

  const changeFrequency = (id, val) => {
    setSubs(subs.map(s => s.id === id ? { ...s, interval: Number(val) } : s));
  };

  return (
    <div className="subscriptions-page">
      <div className="subscriptions-hero">
        <h2>Smart Replenish Planner</h2>
        <p>Edit frequencies, skip cycles, or temporarily pause active grooming subscriptions.</p>
      </div>

      <div className="container mt-4">
        <div className="subscriptions-list-grid">
          {subs.map(sub => (
            <div key={sub.id} className={`sub-planner-card ${!sub.active ? 'paused' : ''}`}>
              <div className="sub-card-header">
                <div>
                  <h3 className="sub-product-title">{sub.productName}</h3>
                  <span className="sub-badge-status">{sub.active ? 'Auto-Replenish Active' : 'Paused'}</span>
                </div>
                <strong className="sub-price-val">{sub.price}</strong>
              </div>

              {alerts[sub.id] && (
                <div className="sub-alert mt-2">{alerts[sub.id]}</div>
              )}

              <div className="sub-details-grid mt-4">
                <div className="sub-detail-col">
                  <span>Frequency Interval</span>
                  <select 
                    value={sub.interval} 
                    onChange={(e) => changeFrequency(sub.id, e.target.value)}
                    disabled={!sub.active}
                  >
                    <option value={30}>Every 30 Days (Recommended)</option>
                    <option value={45}>Every 45 Days</option>
                    <option value={60}>Every 60 Days</option>
                  </select>
                </div>

                <div className="sub-detail-col">
                  <span>Next Shipment Date</span>
                  <p><strong>{sub.nextBilling}</strong></p>
                </div>
              </div>

              <div className="sub-actions-row mt-4">
                <button 
                  onClick={() => toggleSub(sub.id)}
                  className={`btn btn-sm ${sub.active ? 'btn-secondary' : 'btn-primary'}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  {sub.active ? <><FaToggleOff /> Pause Cycles</> : <><FaToggleOn /> Resume Cycles</>}
                </button>
                
                {sub.active && (
                  <button 
                    onClick={() => handleSkip(sub.id, sub.productName)}
                    className="btn btn-outline btn-sm"
                    style={{ marginLeft: '10px', display: 'flex', alignItems: 'center', gap: '6px', width: 'auto' }}
                  >
                    <FaStepForward size={12} /> Skip Next
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Subscriptions;
