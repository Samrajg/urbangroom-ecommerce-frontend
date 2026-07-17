import React, { useState, useMemo } from 'react';
import { FaSearch, FaSort, FaSortUp, FaSortDown, FaEnvelope, FaUser, FaDownload } from 'react-icons/fa';

function AdminCustomers() {
  const [customers, setCustomers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', spent: '₹ 4,500', joinDate: '2023-01-15', avatar: null, ordersCount: 5, status: 'Active' },
    { id: 2, name: 'Michael Smith', email: 'michael@example.com', spent: '₹ 1,200', joinDate: '2023-03-22', avatar: 'https://via.placeholder.com/40', ordersCount: 2, status: 'Active' },
    { id: 3, name: 'David Johnson', email: 'david@example.com', spent: '₹ 8,900', joinDate: '2022-11-05', avatar: null, ordersCount: 12, status: 'Active' },
    { id: 4, name: 'Chris Evans', email: 'chris@example.com', spent: '₹ 499', joinDate: '2023-10-10', avatar: null, ordersCount: 1, status: 'Blocked' },
    { id: 5, name: 'Tony Stark', email: 'tony@stark.com', spent: '₹ 150,000', joinDate: new Date().toISOString().split('T')[0], avatar: null, ordersCount: 55, status: 'Active' },
    { id: 6, name: 'Bruce Banner', email: 'bruce@hulk.com', spent: '₹ 0', joinDate: new Date().toISOString().split('T')[0], avatar: null, ordersCount: 0, status: 'Active' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [spendTierFilter, setSpendTierFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Search and Filter Logic
  const filteredAndSortedCustomers = useMemo(() => {
    let result = customers.filter(customer => {
      const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            customer.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesSpendTier = true;
      const numericSpent = parseInt(customer.spent.replace(/[^\d]/g, ''), 10) || 0;
      
      if (spendTierFilter === 'Top Spenders') {
        matchesSpendTier = numericSpent > 5000;
      } else if (spendTierFilter === 'New Users') {
        // Consider new users as those with 0 orders
        matchesSpendTier = customer.ordersCount === 0;
      }

      return matchesSearch && matchesSpendTier;
    });

    if (sortConfig.key) {
      result.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        // Custom numerical sorting for Total Spent (e.g. "₹ 4,500" -> 4500)
        if (sortConfig.key === 'spent') {
          valA = parseInt(valA.replace(/[^\d]/g, ''), 10) || 0;
          valB = parseInt(valB.replace(/[^\d]/g, ''), 10) || 0;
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
  }, [customers, searchTerm, spendTierFilter, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedCustomers.length / itemsPerPage);
  const currentCustomers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedCustomers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedCustomers, currentPage, itemsPerPage]);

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
      setSelectedCustomers(currentCustomers.map(c => c.id));
    } else {
      setSelectedCustomers([]);
    }
  };

  const handleSelectCustomer = (id) => {
    if (selectedCustomers.includes(id)) {
      setSelectedCustomers(selectedCustomers.filter(cId => cId !== id));
    } else {
      setSelectedCustomers([...selectedCustomers, id]);
    }
  };

  const toggleStatus = (id) => {
    setCustomers(customers.map(c => {
      if (c.id === id) {
        return { ...c, status: c.status === 'Active' ? 'Blocked' : 'Active' };
      }
      return c;
    }));
  };

  const handleSendEmail = (email) => {
    window.location.href = `mailto:${email}`;
  };

  const exportCSV = () => {
    // Generate CSV from filteredAndSortedCustomers
    const headers = ['ID', 'Name', 'Email', 'Total Spent', 'Orders Count', 'Join Date', 'Status'];
    const csvRows = [];
    csvRows.push(headers.join(','));

    filteredAndSortedCustomers.forEach(c => {
      const row = [
        c.id,
        `"${c.name}"`,
        `"${c.email}"`,
        `"${c.spent}"`,
        c.ordersCount,
        c.joinDate,
        c.status
      ];
      csvRows.push(row.join(','));
    });

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', 'customers_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <>
      <div className="admin-page-header" style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 className="section-heading" style={{ margin: 0 }}>Customers</h2>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <FaSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
              <input 
                type="text" 
                placeholder="Search Name or Email..." 
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                style={{ padding: '8px 8px 8px 30px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none' }}
              />
            </div>
            <select 
              value={spendTierFilter} 
              onChange={(e) => { setSpendTierFilter(e.target.value); setCurrentPage(1); }}
              style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none', backgroundColor: '#fff' }}
            >
              <option value="All">All Customers</option>
              <option value="Top Spenders">Top Spenders (&gt; ₹5,000)</option>
              <option value="New Users">New Users (0 Orders)</option>
            </select>
            <button className="btn btn-outline" onClick={exportCSV} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 15px', borderRadius: '4px', border: '1px solid #ddd', backgroundColor: '#fff', cursor: 'pointer' }}>
              <FaDownload /> Export CSV
            </button>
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
                  checked={selectedCustomers.length === currentCustomers.length && currentCustomers.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th>Avatar</th>
              <th>ID</th>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>Name {getSortIcon('name')}</th>
              <th>Email</th>
              <th onClick={() => handleSort('spent')} style={{ cursor: 'pointer', userSelect: 'none' }}>Total Spent {getSortIcon('spent')}</th>
              <th>Orders</th>
              <th onClick={() => handleSort('joinDate')} style={{ cursor: 'pointer', userSelect: 'none' }}>Join Date {getSortIcon('joinDate')}</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentCustomers.map((customer) => (
              <tr key={customer.id}>
                <td style={{ textAlign: 'center' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedCustomers.includes(customer.id)}
                    onChange={() => handleSelectCustomer(customer.id)}
                  />
                </td>
                <td>
                  {customer.avatar ? (
                    <img src={customer.avatar} alt={customer.name} style={{ width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '35px', height: '35px', borderRadius: '50%', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6c757d', fontWeight: 'bold', fontSize: '14px' }}>
                      {getInitials(customer.name)}
                    </div>
                  )}
                </td>
                <td>#{customer.id}</td>
                <td style={{ fontWeight: '500' }}>{customer.name}</td>
                <td>{customer.email}</td>
                <td style={{ fontWeight: 'bold' }}>{customer.spent}</td>
                <td>{customer.ordersCount}</td>
                <td>{customer.joinDate}</td>
                <td>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <div style={{
                      width: '40px', height: '20px', borderRadius: '20px', 
                      backgroundColor: customer.status === 'Active' ? '#198754' : '#dc3545',
                      position: 'relative', transition: 'background-color 0.3s'
                    }}>
                      <div style={{
                        width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'white',
                        position: 'absolute', top: '2px', left: customer.status === 'Active' ? '22px' : '2px',
                        transition: 'left 0.3s'
                      }} />
                    </div>
                    <span style={{ marginLeft: '8px', fontSize: '0.85em', color: customer.status === 'Active' ? '#198754' : '#dc3545', fontWeight: 'bold' }}>
                      {customer.status}
                    </span>
                    <input type="checkbox" checked={customer.status === 'Active'} onChange={() => toggleStatus(customer.id)} style={{ display: 'none' }} />
                  </label>
                </td>
                <td>
                  <button className="action-btn" title="View Profile" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0d6efd', marginRight: '10px' }}>
                    <FaUser size={18} />
                  </button>
                  <button className="action-btn" title="Send Email" onClick={() => handleSendEmail(customer.email)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#198754' }}>
                    <FaEnvelope size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {currentCustomers.length === 0 && (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '20px', color: '#777' }}>No customers found matching the criteria.</td>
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

export default AdminCustomers;
