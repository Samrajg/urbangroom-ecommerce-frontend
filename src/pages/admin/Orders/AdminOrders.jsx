import React, { useState, useMemo } from 'react';
import { FaSearch, FaSort, FaSortUp, FaSortDown, FaEye, FaPrint, FaFilePdf } from 'react-icons/fa';

function AdminOrders() {
  const [orders, setOrders] = useState([
    { id: 'ORD-001', customer: 'John Doe', date: '2023-10-25', total: '₹ 1,499', status: 'Delivered', paymentMethod: 'UPI', itemsCount: 3 },
    { id: 'ORD-002', customer: 'Michael Smith', date: '2023-10-26', total: '₹ 899', status: 'Shipped', paymentMethod: 'Credit Card', itemsCount: 2 },
    { id: 'ORD-003', customer: 'David Johnson', date: '2023-10-27', total: '₹ 2,499', status: 'Pending', paymentMethod: 'Cash on Delivery', itemsCount: 5 },
    { id: 'ORD-004', customer: 'Chris Evans', date: new Date().toISOString().split('T')[0], total: '₹ 499', status: 'Pending', paymentMethod: 'UPI', itemsCount: 1 },
    { id: 'ORD-005', customer: 'Bruce Wayne', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], total: '₹ 5,000', status: 'Shipped', paymentMethod: 'Credit Card', itemsCount: 10 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Search and Filter Logic
  const filteredAndSortedOrders = useMemo(() => {
    let result = orders.filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            order.customer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      
      let matchesDate = true;
      if (dateFilter !== 'All') {
        const orderDate = new Date(order.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Normalize today
        
        if (dateFilter === 'Today') {
          matchesDate = orderDate.getTime() === today.getTime();
        } else if (dateFilter === 'Last 7 Days') {
          const sevenDaysAgo = new Date(today);
          sevenDaysAgo.setDate(today.getDate() - 7);
          matchesDate = orderDate >= sevenDaysAgo && orderDate <= today;
        } else if (dateFilter === 'This Month') {
          matchesDate = orderDate.getMonth() === today.getMonth() && orderDate.getFullYear() === today.getFullYear();
        }
      }

      return matchesSearch && matchesStatus && matchesDate;
    });

    if (sortConfig.key) {
      result.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        // Custom numerical sorting for Total (e.g. "₹ 1,499" -> 1499)
        if (sortConfig.key === 'total') {
          valA = parseInt(valA.replace(/[^\d]/g, ''), 10);
          valB = parseInt(valB.replace(/[^\d]/g, ''), 10);
        }

        if (valA < valB) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (valA > valB) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return result;
  }, [orders, searchTerm, statusFilter, dateFilter, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedOrders.length / itemsPerPage);
  const currentOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedOrders.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedOrders, currentPage, itemsPerPage]);

  // Handlers
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="sort-icon" color="#ccc" style={{ marginLeft: '4px', verticalAlign: 'middle' }} />;
    return sortConfig.direction === 'asc' 
      ? <FaSortUp className="sort-icon" style={{ marginLeft: '4px', verticalAlign: 'middle' }} /> 
      : <FaSortDown className="sort-icon" style={{ marginLeft: '4px', verticalAlign: 'middle' }} />;
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedOrders(currentOrders.map(o => o.id));
    } else {
      setSelectedOrders([]);
    }
  };

  const handleSelectOrder = (id) => {
    if (selectedOrders.includes(id)) {
      setSelectedOrders(selectedOrders.filter(oId => oId !== id));
    } else {
      setSelectedOrders([...selectedOrders, id]);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return '#198754'; // success green
      case 'Shipped': return '#0dcaf0'; // info cyan
      case 'Pending': return '#ffc107'; // warning yellow
      default: return '#6c757d';
    }
  };

  return (
    <>
      <div className="admin-page-header" style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 className="section-heading" style={{ margin: 0 }}>Orders</h2>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <FaSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
              <input 
                type="text" 
                placeholder="Search ID or Customer..." 
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                style={{ padding: '8px 8px 8px 30px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none' }}
              />
            </div>
            <select 
              value={statusFilter} 
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none', backgroundColor: '#fff' }}
            >
              <option value="All">All Orders</option>
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
            <select 
              value={dateFilter} 
              onChange={(e) => { setDateFilter(e.target.value); setCurrentPage(1); }}
              style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none', backgroundColor: '#fff' }}
            >
              <option value="All">All Time</option>
              <option value="Today">Today</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="This Month">This Month</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '40px', textAlign: 'center' }}>
                <input 
                  type="checkbox" 
                  checked={selectedOrders.length === currentOrders.length && currentOrders.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th onClick={() => handleSort('id')} style={{ cursor: 'pointer', userSelect: 'none' }}>Order ID {getSortIcon('id')}</th>
              <th>Customer</th>
              <th onClick={() => handleSort('date')} style={{ cursor: 'pointer', userSelect: 'none' }}>Date {getSortIcon('date')}</th>
              <th>Payment Method</th>
              <th>Items</th>
              <th onClick={() => handleSort('total')} style={{ cursor: 'pointer', userSelect: 'none' }}>Total {getSortIcon('total')}</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.map((order) => (
              <tr key={order.id}>
                <td style={{ textAlign: 'center' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedOrders.includes(order.id)}
                    onChange={() => handleSelectOrder(order.id)}
                  />
                </td>
                <td style={{ fontWeight: '500' }}>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{order.paymentMethod}</td>
                <td>{order.itemsCount} {order.itemsCount === 1 ? 'item' : 'items'}</td>
                <td style={{ fontWeight: 'bold' }}>{order.total}</td>
                <td>
                  <select 
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    style={{
                      padding: '4px 8px',
                      borderRadius: '12px',
                      border: `1px solid ${getStatusColor(order.status)}`,
                      backgroundColor: 'transparent',
                      color: getStatusColor(order.status),
                      fontWeight: 'bold',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="Pending" style={{ color: '#000' }}>Pending</option>
                    <option value="Shipped" style={{ color: '#000' }}>Shipped</option>
                    <option value="Delivered" style={{ color: '#000' }}>Delivered</option>
                  </select>
                </td>
                <td>
                  <button className="action-btn" title="View Details" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0d6efd', marginRight: '10px' }}>
                    <FaEye size={18} />
                  </button>
                  <button className="action-btn" title="Print Invoice" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#198754' }}>
                    <FaPrint size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {currentOrders.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '20px', color: '#777' }}>No orders found matching the criteria.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
        <div>
          <span style={{ marginRight: '10px' }}>Show</span>
          <select 
            value={itemsPerPage} 
            onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
            style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ddd', backgroundColor: '#fff' }}
          >
            <option value={5}>5 rows</option>
            <option value={10}>10 rows</option>
            <option value={20}>20 rows</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
          <button 
            disabled={currentPage === 1} 
            onClick={() => setCurrentPage(p => p - 1)}
            style={{ padding: '5px 10px', borderRadius: '4px', border: '1px solid #ddd', background: currentPage === 1 ? '#eee' : '#fff', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
          >
            &lt; Prev
          </button>
          <span style={{ padding: '5px 10px', fontSize: '14px' }}>Page {currentPage} of {totalPages === 0 ? 1 : totalPages}</span>
          <button 
            disabled={currentPage === totalPages || totalPages === 0} 
            onClick={() => setCurrentPage(p => p + 1)}
            style={{ padding: '5px 10px', borderRadius: '4px', border: '1px solid #ddd', background: currentPage === totalPages || totalPages === 0 ? '#eee' : '#fff', cursor: currentPage === totalPages || totalPages === 0 ? 'not-allowed' : 'pointer' }}
          >
            Next &gt;
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminOrders;
