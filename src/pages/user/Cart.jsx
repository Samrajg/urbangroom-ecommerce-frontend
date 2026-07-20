import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaCheckCircle, FaShoppingBag } from 'react-icons/fa';
import useCart from '../../hooks/useCart';
import './Cart.css';

function Cart() {
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    toggleSubscription, 
    changeFrequency,
    couponUnlocked,
    unlockCoupon,
    cartSubtotal,
    cartDiscount,
    cartShipping,
    cartTotal,
    clearCart
  } = useCart();

  const canvasRef = useRef(null);
  const confettiCanvasRef = useRef(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Confetti Physics loop
  useEffect(() => {
    if (showConfetti && confettiCanvasRef.current) {
      const canvas = confettiCanvasRef.current;
      const ctx = canvas.getContext('2d');
      
      // Fit to screen size
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      let animationFrameId;
      const colors = ['#3b82f6', '#10b981', '#ef4444', '#f59e0b', '#8b5cf6', '#ec4899'];
      
      const particles = Array.from({ length: 120 }).map(() => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        r: Math.random() * 6 + 4,
        d: Math.random() * canvas.height,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 5,
        tiltAngleIncremental: Math.random() * 0.07 + 0.02,
        tiltAngle: 0
      }));

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, idx) => {
          p.tiltAngle += p.tiltAngleIncremental;
          p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
          p.x += Math.sin(p.tiltAngle);
          p.tilt = Math.sin(p.tiltAngle - idx / 3) * 15;

          ctx.beginPath();
          ctx.lineWidth = p.r;
          ctx.strokeStyle = p.color;
          ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
          ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
          ctx.stroke();

          // Reset particle to top if it falls off screen
          if (p.y > canvas.height) {
            particles[idx] = {
              ...p,
              x: Math.random() * canvas.width,
              y: -20,
              tilt: Math.random() * 10 - 5
            };
          }
        });

        animationFrameId = requestAnimationFrame(draw);
      };

      draw();

      const timer = setTimeout(() => {
        cancelAnimationFrame(animationFrameId);
        setShowConfetti(false);
      }, 5000);

      return () => {
        cancelAnimationFrame(animationFrameId);
        clearTimeout(timer);
      };
    }
  }, [showConfetti]);

  useEffect(() => {
    if (cartItems.length > 0 && canvasRef.current && !couponUnlocked) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      // Draw silver cover
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(0, 0, 260, 90);

      // Label text
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillStyle = '#475569';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SCRATCH TO REVEAL 20% OFF', 130, 45);

      let isDrawing = false;

      const scratch = (e) => {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        if (!clientX) return;

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 18, 0, Math.PI * 2);
        ctx.fill();

        // Check clear progress
        const imgData = ctx.getImageData(0, 0, 260, 90);
        const data = imgData.data;
        let cleared = 0;
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] === 0) cleared++;
        }
        const percent = (cleared / (260 * 90)) * 100;
        if (percent > 45) {
          setShowConfetti(true);
          unlockCoupon();
          ctx.clearRect(0, 0, 260, 90);
        }
      };

      const startDrawing = (e) => {
        isDrawing = true;
        scratch(e);
      };

      const stopDrawing = () => {
        isDrawing = false;
      };

      canvas.addEventListener('mousedown', startDrawing);
      canvas.addEventListener('mousemove', scratch);
      canvas.addEventListener('mouseup', stopDrawing);
      canvas.addEventListener('mouseleave', stopDrawing);

      canvas.addEventListener('touchstart', startDrawing);
      canvas.addEventListener('touchmove', scratch);
      canvas.addEventListener('touchend', stopDrawing);

      return () => {
        canvas.removeEventListener('mousedown', startDrawing);
        canvas.removeEventListener('mousemove', scratch);
        canvas.removeEventListener('mouseup', stopDrawing);
        canvas.removeEventListener('mouseleave', stopDrawing);

        canvas.removeEventListener('touchstart', startDrawing);
        canvas.removeEventListener('touchmove', scratch);
        canvas.removeEventListener('touchend', stopDrawing);
      };
    }
  }, [cartItems, couponUnlocked, unlockCoupon]);

  const handleCheckout = () => {
    alert("Order Completed Successfully! Check your subscriptions or dashboard timeline for delivery tracking.");
    clearCart();
  };

  return (
    <div className="cart-page-container">
      {/* Confetti Overlay */}
      {showConfetti && (
        <canvas 
          ref={confettiCanvasRef} 
          style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 99999 }}
        />
      )}

      <div className="cart-hero-header">
        <h2>Your Shopping Cart</h2>
        <p>Review items, customize delivery cycles, and checkout securely.</p>
      </div>

      <div className="container mt-4">
        {cartItems.length === 0 ? (
          <div className="empty-cart-view">
            <FaShoppingBag size={48} style={{ color: '#cbd5e1', marginBottom: '16px' }} />
            <h3>Your cart is empty</h3>
            <p className="text-subtext">Add products to your cart from our store collection.</p>
            <Link to="/user/products" className="btn btn-primary mt-3" style={{ width: 'auto' }}>Browse Products</Link>
          </div>
        ) : (
          <div className="cart-workspace-grid">
            {/* List side */}
            <div className="cart-items-panel">
              <h3 className="panel-title">Shopping Items</h3>
              
              <div className="items-list-box">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item-row-detail">
                    <img src={item.image} alt={item.name} className="detail-item-img" />
                    
                    <div className="detail-item-info">
                      <div className="item-name-row">
                        {item.isHamper ? (
                          <span className="item-name-link" style={{ cursor: 'default' }}>{item.name}</span>
                        ) : (
                          <Link to={`/user/product/${item.id}`} className="item-name-link">{item.name}</Link>
                        )}
                        <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>
                          <FaTrash />
                        </button>
                      </div>

                      <div className="item-controls-price-row mt-2">
                        <div className="qty-picker">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                        
                        <div className="price-item-block">
                          {item.isSubscription && !item.isHamper ? (
                            <>
                              <span className="strike-price-sm">₹ {item.price * item.quantity}</span>
                              <span className="final-price-sm">₹ {Math.floor(item.price * 0.9) * item.quantity}</span>
                            </>
                          ) : (
                            <span className="final-price-sm">₹ {item.price * item.quantity}</span>
                          )}
                        </div>
                      </div>

                      {/* Display custom hamper details */}
                      {item.isHamper && item.hamperDetails && (
                        <div className="hamper-meta-details mt-3" style={{ fontSize: '12.5px', borderTop: '1px dashed var(--border)', paddingTop: '10px', color: 'var(--text)' }}>
                          <p style={{ margin: '3px 0' }}>📦 Packaging: <strong>{item.hamperDetails.packaging}</strong></p>
                          <p style={{ margin: '3px 0' }}>🎗️ Ribbon: <strong>{item.hamperDetails.ribbon} Satin Ribbon</strong></p>
                          <p style={{ margin: '3px 0' }}>✨ Engraving: <strong>{item.hamperDetails.engraving}</strong></p>
                          <p style={{ margin: '3px 0' }}>💌 Note to <strong>{item.hamperDetails.recipient}</strong>: <em>"{item.hamperDetails.message}"</em></p>
                          <p style={{ margin: '8px 0 4px 0', fontWeight: 'bold' }}>Packed items:</p>
                          <ul style={{ paddingLeft: '16px', margin: 0, color: 'var(--subtext)', listStyleType: 'circle' }}>
                            {item.hamperDetails.items.map((sub, sIdx) => (
                              <li key={sIdx} style={{ margin: '2px 0' }}>{sub.name}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Replenish subscription parameters */}
                      {!item.isHamper && (
                        <div className="item-subscription-options mt-3">
                          <label className="sub-toggle-lbl">
                            <input 
                              type="checkbox" 
                              checked={item.isSubscription} 
                              onChange={() => toggleSubscription(item.id)} 
                            />
                            <span>Replenish Subscriptions (10% Discount)</span>
                          </label>
                          
                          {item.isSubscription && (
                            <div className="freq-selector-inline mt-1">
                              <span style={{ fontSize: '12px', color: 'var(--subtext)' }}>Deliver: </span>
                              <select 
                                value={item.frequency} 
                                onChange={(e) => changeFrequency(item.id, Number(e.target.value))}
                              >
                                <option value={30}>Every 30 Days</option>
                                <option value={45}>Every 45 Days</option>
                                <option value={60}>Every 60 Days</option>
                              </select>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculations & Scratch card side */}
            <div className="cart-calculations-panel">
              <div className="checkout-summary-box mb-4">
                <h3 className="panel-title">Order Summary</h3>
                
                <div className="summary-details mt-3">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>₹ {cartSubtotal}</span>
                  </div>
                  {couponUnlocked && (
                    <div className="summary-row discount">
                      <span>Scratch Code (20% Off)</span>
                      <span>- ₹ {cartDiscount}</span>
                    </div>
                  )}
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span>{cartShipping === 0 ? 'FREE' : `₹ ${cartShipping}`}</span>
                  </div>
                  <div className="summary-row grand-total mt-3">
                    <span>Total Amount</span>
                    <span>₹ {cartTotal}</span>
                  </div>
                </div>

                <button className="btn btn-primary mt-4" onClick={handleCheckout}>
                  Secure Checkout
                </button>
              </div>

              {/* Gamified Scratch Card */}
              <div className="checkout-scratch-box">
                <h4 className="scratch-title">Scratch & Save Coupon</h4>
                <p className="small-text text-subtext mb-3">Scratch off the silver cover below to unlock an extra 20% checkout coupon discount.</p>
                
                {couponUnlocked ? (
                  <div className="scratch-revealed-banner">
                    <FaCheckCircle size={20} />
                    <div>
                      <strong>Coupon GROOM20 Unlocked!</strong>
                      <p className="small-text" style={{ margin: 0 }}>20% extra discount is applied to your shopping cart.</p>
                    </div>
                  </div>
                ) : (
                  <div className="canvas-wrapper">
                    <canvas ref={canvasRef} width="260" height="90" className="scratch-canvas" />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
