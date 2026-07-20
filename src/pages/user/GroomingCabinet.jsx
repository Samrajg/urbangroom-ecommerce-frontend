import React, { useState, useEffect } from 'react';
import { FaCheckCircle, FaFire, FaTimes, FaCalendarCheck } from 'react-icons/fa';
import './GroomingCabinet.css';

function GroomingCabinet() {
  const [cabinetItems, setCabinetItems] = useState([
    { id: 101, name: 'Premium Beard Oil', shelf: 'am', image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', directions: 'Apply 3-5 drops daily after washing face. Massage into beard roots.', time: 'AM Routine' },
    { id: 102, name: 'Charcoal Face Wash', shelf: 'am', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', directions: 'Wash morning and evening. Lather gently, rinse with cool water.', time: 'AM & PM Routine' },
    { id: 103, name: 'Hydrating Face Cream', shelf: 'pm', image: 'https://images.unsplash.com/photo-1608248593842-8021f11c505f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80', directions: 'Apply right before bed to lock in deep dermal moisture overnight.', time: 'PM Routine' }
  ]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [streakCount, setStreakCount] = useState(3); // Start with a mock 3-day streak
  const [completedActions, setCompletedActions] = useState({ am: false, pm: false });
  const [showCelebrate, setShowCelebrate] = useState(false);

  // Check off AM or PM routine
  const handleCheckIn = (type) => {
    setCompletedActions(prev => {
      const next = { ...prev, [type]: true };
      // If both routines are completed today, increment streak!
      if ((type === 'am' && prev.pm) || (type === 'pm' && prev.am)) {
        setStreakCount(s => s + 1);
        setShowCelebrate(true);
        setTimeout(() => setShowCelebrate(false), 3000);
      }
      return next;
    });
  };

  const handleResetDay = () => {
    setCompletedActions({ am: false, pm: false });
  };

  return (
    <div className="cabinet-page-container">
      <div className="cabinet-hero">
        <h2>My Grooming Cabinet</h2>
        <p>Your interactive vanity cabinet shelf. Click formulations to inspect guidelines and log your daily AM/PM skincare routines.</p>
      </div>

      <div className="container mt-4">
        {/* Gamified Streak Banner */}
        <div className="streak-stats-banner">
          <div className="streak-counter">
            <FaFire size={24} className="streak-fire-icon" />
            <div>
              <strong>{streakCount} Day Grooming Streak!</strong>
              <p className="small-text text-subtext" style={{ margin: 0 }}>Maintain your routine daily to unlock exclusive loyalty coupon codes.</p>
            </div>
          </div>
          
          <div className="routine-buttons-row">
            <button 
              disabled={completedActions.am}
              onClick={() => handleCheckIn('am')}
              className={`btn btn-sm ${completedActions.am ? 'btn-success' : 'btn-primary'}`}
            >
              {completedActions.am ? '☀️ AM Checked!' : 'Log AM Routine'}
            </button>
            <button 
              disabled={completedActions.pm}
              onClick={() => handleCheckIn('pm')}
              className={`btn btn-sm ${completedActions.pm ? 'btn-success' : 'btn-primary'}`}
              style={{ marginLeft: '10px' }}
            >
              {completedActions.pm ? '🌙 PM Checked!' : 'Log PM Routine'}
            </button>
            <button 
              className="btn btn-outline btn-sm" 
              onClick={handleResetDay}
              title="Reset today's logs for testing"
              style={{ marginLeft: '10px', width: 'auto', padding: '6px' }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Celebrating Banner */}
        {showCelebrate && (
          <div className="streak-celebration mt-3">
            <strong>🎉 Streak Upgraded!</strong> Streak level reached {streakCount} days. Enjoy this special day's success!
          </div>
        )}

        {/* Dynamic Cabinet Shelves */}
        <div className="vanity-cabinet-framework mt-5">
          {/* Shelf 1: AM Products */}
          <div className="vanity-shelf">
            <h3 className="shelf-title">☀️ Morning Routine Shelf</h3>
            <div className="shelf-row-bottles">
              {cabinetItems.filter(i => i.shelf === 'am' || i.id === 102).map(item => (
                <div key={item.id} className="shelf-bottle-card" onClick={() => setSelectedProduct(item)}>
                  <img src={item.image} alt={item.name} className="cabinet-bottle-img" />
                  <span className="bottle-label-name">{item.name}</span>
                </div>
              ))}
            </div>
            <div className="wooden-ledge"></div>
          </div>

          {/* Shelf 2: PM Products */}
          <div className="vanity-shelf mt-5">
            <h3 className="shelf-title">🌙 Night Routine Shelf</h3>
            <div className="shelf-row-bottles">
              {cabinetItems.filter(i => i.shelf === 'pm').map(item => (
                <div key={item.id} className="shelf-bottle-card" onClick={() => setSelectedProduct(item)}>
                  <img src={item.image} alt={item.name} className="cabinet-bottle-img" />
                  <span className="bottle-label-name">{item.name}</span>
                </div>
              ))}
            </div>
            <div className="wooden-ledge"></div>
          </div>
        </div>

        {/* Detail Modal Overlay */}
        {selectedProduct && (
          <div className="cabinet-modal-overlay" onClick={() => setSelectedProduct(null)}>
            <div className="cabinet-modal-card" onClick={(e) => e.stopPropagation()}>
              <button className="close-modal-btn" onClick={() => setSelectedProduct(null)}>
                <FaTimes />
              </button>
              
              <div className="modal-content-flex">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="modal-bottle-img" />
                <div>
                  <span className="badge badge-accent-sm">{selectedProduct.time}</span>
                  <h3 className="modal-prod-title mt-2">{selectedProduct.name}</h3>
                  
                  <div className="modal-info-block mt-3">
                    <strong>Usage Instructions:</strong>
                    <p className="small-text text-subtext mt-1">{selectedProduct.directions}</p>
                  </div>

                  <div className="modal-info-block mt-3">
                    <strong>Active Ingredients:</strong>
                    <p className="small-text text-subtext mt-1">Jojoba Carrier Extracts, Tea Tree, Vitamins E, Shea Extract.</p>
                  </div>

                  <button className="btn btn-primary mt-4" style={{ width: '100%' }} onClick={() => setSelectedProduct(null)}>
                    Got it!
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default GroomingCabinet;
