import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import './AdminDashboard.css';

// Dummy Data
const revenueData = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 2000 },
  { name: 'Thu', revenue: 2780 },
  { name: 'Fri', revenue: 1890 },
  { name: 'Sat', revenue: 2390 },
  { name: 'Sun', revenue: 3490 },
];

const orderStatusData = [
  { name: 'Shipped', value: 60 },
  { name: 'Pending', value: 30 },
  { name: 'Returned', value: 10 },
];
const COLORS = ['#22C55E', '#F59E0B', '#EF4444'];

const recentOrders = [
  { id: 'ORD-092', customer: 'Alice Cooper', price: '₹ 1,499', status: 'Delivered' },
  { id: 'ORD-093', customer: 'Bob Marley', price: '₹ 899', status: 'Pending' },
  { id: 'ORD-094', customer: 'Charlie Puth', price: '₹ 2,499', status: 'Shipped' },
  { id: 'ORD-095', customer: 'Diana Ross', price: '₹ 499', status: 'Pending' },
  { id: 'ORD-096', customer: 'Elton John', price: '₹ 3,999', status: 'Delivered' },
];

const topProducts = [
  { name: 'Premium Beard Oil', sold: 342, img: 'https://via.placeholder.com/40' },
  { name: 'Charcoal Face Wash', sold: 298, img: 'https://via.placeholder.com/40' },
  { name: 'Hydrating Face Cream', sold: 215, img: 'https://via.placeholder.com/40' },
];

const recentCustomers = [
  { name: 'John Doe', date: '2 mins ago' },
  { name: 'Jane Smith', date: '15 mins ago' },
  { name: 'Mike Johnson', date: '1 hour ago' },
];

const reviews = [
  { name: 'Alex M.', rating: 5, text: 'Amazing beard oil! Smells great.' },
  { name: 'Chris P.', rating: 3, text: 'Decent face wash, but packaging was damaged.' },
  { name: 'Sam T.', rating: 5, text: 'Highly recommend the hydrating cream.' },
];

function AdminDashboard() {
  const [dateRange, setDateRange] = useState('Today');
  const [liveFeed, setLiveFeed] = useState([
    { id: 1, text: 'John Doe registered as a new user.', time: 'Just now', type: 'user' },
    { id: 2, text: 'Order #ORD-092 completed by Alice Cooper.', time: '1 min ago', type: 'order' },
    { id: 3, text: 'Bob Marley added Charcoal Face Wash to cart.', time: '3 mins ago', type: 'cart' },
  ]);

  React.useEffect(() => {
    const feedInterval = setInterval(() => {
      const names = ['Michael S.', 'Sarah K.', 'David L.', 'Emma W.', 'Vikram R.', 'Jessica M.'];
      const actions = [
        { text: 'added Premium Beard Oil to cart.', type: 'cart' },
        { text: 'placed a new order.', type: 'order' },
        { text: 'created a new account.', type: 'user' },
        { text: 'added Hydrating Face Cream to wishlist.', type: 'wishlist' },
        { text: 'applied coupon BEARD20.', type: 'coupon' },
      ];
      
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const newEvent = {
        id: Date.now(),
        text: `${randomName} ${randomAction.text}`,
        time: 'Just now',
        type: randomAction.type
      };

      setLiveFeed(prev => [newEvent, ...prev.slice(0, 4)]);
    }, 6000);

    return () => clearInterval(feedInterval);
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered': return 'badge-success';
      case 'Shipped': return 'badge-info';
      case 'Pending': return 'badge-warning';
      default: return '';
    }
  };

  return (
    <div className="dashboard-wrapper">
      {/* 1. Header & 7. Global Date Range Filter */}
      <header className="admin-header">
        <div>
          <h2 className="section-heading">Welcome Admin</h2>
          {/* 9. Quick Action Buttons */}
          <div className="quick-actions">
            <button className="btn btn-primary btn-sm">Add New Product</button>
            <button className="btn btn-secondary btn-sm">Export Sales Report</button>
          </div>
        </div>
        <div className="date-filter">
          <select 
            className="input-field" 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
        </div>
      </header>

      {/* 5. Growth Comparison Indicators inside Stat Cards */}
      <div className="dashboard-cards">
        <div className="card stat-card">
          <h3 className="text-subtext">Total Products</h3>
          <p className="stat-value">124</p>
          <span className="growth positive">↑ +5% this week</span>
        </div>
        <div className="card stat-card">
          <h3 className="text-subtext">Total Orders</h3>
          <p className="stat-value">856</p>
          <span className="growth negative">↓ -2% this week</span>
        </div>
        <div className="card stat-card">
          <h3 className="text-subtext">Revenue</h3>
          <p className="stat-value">₹ 1,24,500</p>
          <span className="growth positive">↑ +12% this week</span>
        </div>
        <div className="card stat-card">
          <h3 className="text-subtext">Total Users</h3>
          <p className="stat-value">3,216</p>
          <span className="growth positive">↑ +8% this week</span>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* 1. Revenue Analytics Chart */}
        <div className="card chart-card">
          <h3 className="card-title mb-4">Revenue Analytics</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <RechartsTooltip />
                <Line type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 6. Order Status Distribution (Pie Chart) */}
        <div className="card pie-card">
          <h3 className="card-title mb-4">Order Status</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="pie-legend">
            {orderStatusData.map((entry, index) => (
              <div key={entry.name} className="legend-item">
                <span className="legend-dot" style={{ backgroundColor: COLORS[index] }}></span>
                <span className="small-text">{entry.name} ({entry.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Recent Orders Table */}
        <div className="card orders-card">
          <h3 className="card-title mb-4">Recent Orders</h3>
          <div className="table-responsive">
            <table className="admin-table mini-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.price}</td>
                    <td>
                      <span className={`badge ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Low Stock Alert Box */}
        <div className="card alerts-card">
          <h3 className="card-title mb-4">Low Stock Alerts</h3>
          <div className="alert-list">
            <div className="alert-item warning">
              <span>⚠️ Only 3 items left for <strong>Hair Styling Wax</strong>!</span>
            </div>
            <div className="alert-item error">
              <span>🚨 <strong>Charcoal Soap</strong> is out of stock!</span>
            </div>
          </div>
        </div>

        {/* Predictive Restocking Estimator */}
        <div className="card alerts-card">
          <h3 className="card-title mb-4">Predictive Inventory Depletion</h3>
          <div className="alert-list">
            <div className="alert-item error" style={{ background: '#fffbeb', border: '1px solid #fde68a', color: '#b45309', padding: '10px 14px', borderRadius: '6px', fontSize: '13px', display: 'flex', alignItems: 'center' }}>
              <span>🔮 <strong>Charcoal Face Wash</strong>: Estimated 4 days of stock remaining (depletes July 24, 2026).</span>
            </div>
            <div className="alert-item warning" style={{ padding: '10px 14px', borderRadius: '6px', fontSize: '13px', display: 'flex', alignItems: 'center' }}>
              <span>🔮 <strong>Premium Beard Oil</strong>: Estimated 22 days of stock remaining (depletes August 11, 2026).</span>
            </div>
            <div className="alert-item" style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '10px 14px', borderRadius: '6px', fontSize: '13px', display: 'flex', alignItems: 'center' }}>
              <span>🔮 <strong>Signature Cologne</strong>: Estimated 82 days of stock remaining (depletes October 10, 2026).</span>
            </div>
          </div>
        </div>

        {/* 3. Top-Selling Products List */}
        <div className="card list-card">
          <h3 className="card-title mb-4">Top-Selling Products</h3>
          <ul className="item-list">
            {topProducts.map((prod, idx) => (
              <li key={idx} className="list-row">
                <img src={prod.img} alt={prod.name} className="list-img" />
                <div className="list-info">
                  <p className="normal-text" style={{fontWeight: 500}}>{prod.name}</p>
                  <p className="small-text text-subtext">{prod.sold} sold</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* 8. Recent Customer Registrations */}
        <div className="card list-card">
          <h3 className="card-title mb-4">New Customers</h3>
          <ul className="item-list">
            {recentCustomers.map((cust, idx) => (
              <li key={idx} className="list-row">
                <div className="avatar">{cust.name.charAt(0)}</div>
                <div className="list-info">
                  <p className="normal-text" style={{fontWeight: 500}}>{cust.name}</p>
                  <p className="small-text text-subtext">{cust.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* 10. Customer Feedback / Review Feed */}
        <div className="card list-card">
          <h3 className="card-title mb-4">Recent Reviews</h3>
          <ul className="item-list">
            {reviews.map((rev, idx) => (
              <li key={idx} className="list-row review-row">
                <div className="review-header">
                  <span className="small-text" style={{fontWeight: 600}}>{rev.name}</span>
                  <span className="stars">{'★'.repeat(rev.rating)}{'☆'.repeat(5-rev.rating)}</span>
                </div>
                <p className="small-text text-subtext">"{rev.text}"</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Live Sales Activity Feed */}
        <div className="card list-card live-feed-card">
          <div className="feed-header mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title" style={{ margin: 0 }}>Live Activity Feed</h3>
            <span className="live-dot-pulse"></span>
          </div>
          <ul className="item-list">
            {liveFeed.map((item) => (
              <li key={item.id} className="list-row feed-row" style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid var(--border)' }}>
                <div className={`feed-icon-badge ${item.type}`} style={{
                  width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: item.type === 'user' ? '#eff6ff' : item.type === 'order' ? '#ecfdf5' : item.type === 'cart' ? '#fff7ed' : '#f5f5f5',
                  fontSize: '14px'
                }}>
                  {item.type === 'user' ? '👤' : item.type === 'order' ? '💰' : item.type === 'cart' ? '🛒' : '⚡'}
                </div>
                <div className="list-info" style={{ flexGrow: 1 }}>
                  <p className="small-text" style={{ fontWeight: 600, color: '#1e293b', margin: 0 }}>{item.text}</p>
                  <p className="small-text text-subtext" style={{ fontSize: '0.75rem', margin: 0 }}>{item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
