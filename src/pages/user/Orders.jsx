import React, { useState } from 'react';
import { FaBoxOpen, FaTruck, FaClock, FaCheckCircle, FaUndo } from 'react-icons/fa';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([
    {
      id: 'ORD-88229',
      date: 'July 18, 2026',
      total: '₹ 898',
      status: 'Shipped', // Processed | Shipped | Delivered | Ordered
      step: 3, // 1: Ordered, 2: Processed, 3: Shipped, 4: Delivered
      items: [
        { id: 101, name: 'Premium Beard Oil', price: '₹ 499', quantity: 1, type: 'One-Time' },
        { id: 103, name: 'Hydrating Face Cream', price: '₹ 399', quantity: 1, type: 'One-Time' }
      ]
    },
    {
      id: 'ORD-77112',
      date: 'June 25, 2026',
      total: '₹ 299',
      status: 'Delivered',
      step: 4,
      items: [
        { id: 102, name: 'Charcoal Face Wash', price: '₹ 299', quantity: 1, type: 'One-Time' }
      ]
    },
    {
      id: 'SUB-99001',
      date: 'Auto-shipment scheduled',
      total: '₹ 449',
      status: 'Auto-Replenish Cycle Active',
      step: 1,
      isSubscription: true,
      nextShipDate: 'August 18, 2026',
      frequency: 'Every 30 Days',
      items: [
        { id: 101, name: 'Premium Beard Oil', price: '₹ 449', quantity: 1, type: 'Subscription Cycle' }
      ]
    }
  ]);

  const getStepClass = (orderStep, currentStep) => {
    if (orderStep >= currentStep) {
      return orderStep === currentStep ? 'step-active' : 'step-completed';
    }
    return 'step-pending';
  };

  return (
    <div className="orders-page-wrapper">
      <div className="orders-hero-header">
        <h2>My Order History</h2>
        <p>Inspect standard orders status timelines and B2C replenishment schedules.</p>
      </div>

      <div className="container mt-4">
        <div className="orders-timeline-list">
          {orders.map(order => (
            <div key={order.id} className="order-tracker-card">
              {/* Card Header */}
              <div className="order-tracker-header">
                <div>
                  <span className="order-id-lbl">{order.id}</span>
                  <span className="order-date-val">{order.date}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="order-total-lbl">Order Total</span>
                  <strong className="order-total-val">{order.total}</strong>
                </div>
              </div>

              {/* Items List */}
              <div className="order-items-summary mt-3">
                {order.items.map(item => (
                  <div key={item.id} className="order-item-mini-row">
                    <span>{item.name} <strong>x {item.quantity}</strong></span>
                    <span className="badge badge-outline-sm">{item.type}</span>
                  </div>
                ))}
              </div>

              {/* Replenish parameters summary if active */}
              {order.isSubscription && (
                <div className="order-subscription-params mt-3">
                  <FaClock style={{ color: 'var(--accent)', marginRight: '6px' }} />
                  <span>Replenishment Frequency: <strong>{order.frequency}</strong>. Next shipment triggers: <strong>{order.nextShipDate}</strong>.</span>
                </div>
              )}

              {/* Stepper Timeline */}
              {!order.isSubscription && (
                <div className="order-stepper-timeline mt-4">
                  <div className={`stepper-step ${getStepClass(order.step, 1)}`}>
                    <div className="step-circle">1</div>
                    <span className="step-label">Ordered</span>
                  </div>
                  <div className="step-line"></div>
                  <div className={`stepper-step ${getStepClass(order.step, 2)}`}>
                    <div className="step-circle">2</div>
                    <span className="step-label">Processed</span>
                  </div>
                  <div className="step-line"></div>
                  <div className={`stepper-step ${getStepClass(order.step, 3)}`}>
                    <div className="step-circle">3</div>
                    <span className="step-label">Shipped</span>
                  </div>
                  <div className="step-line"></div>
                  <div className={`stepper-step ${getStepClass(order.step, 4)}`}>
                    <div className="step-circle">4</div>
                    <span className="step-label">Delivered</span>
                  </div>
                </div>
              )}

              {/* Action buttons */}
              <div className="order-actions-row mt-4">
                <button className="btn btn-secondary btn-sm" style={{ width: 'auto' }}>
                  Download Invoice PDF
                </button>
                {order.status === 'Delivered' && (
                  <button className="btn btn-outline btn-sm" style={{ width: 'auto', border: '1px solid var(--border)', marginLeft: '10px' }}>
                    <FaUndo style={{ marginRight: '6px' }} /> Return Order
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

export default Orders;
