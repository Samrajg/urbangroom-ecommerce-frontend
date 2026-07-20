import React, { useState, useMemo } from 'react';
import { FaEdit, FaTrash, FaSearch, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';

function AdminProducts() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Premium Beard Oil', category: 'Beard Care', price: 499, stock: 45, status: 'Active', image: 'https://via.placeholder.com/40' },
    { id: 2, name: 'Charcoal Face Wash', category: 'Skincare', price: 299, stock: 120, status: 'Active', image: 'https://via.placeholder.com/40' },
    { id: 3, name: 'Hydrating Face Cream', category: 'Skincare', price: 399, stock: 85, status: 'Active', image: 'https://via.placeholder.com/40' },
    { id: 4, name: 'Hair Styling Wax', category: 'Haircare', price: 349, stock: 20, status: 'Active', image: 'https://via.placeholder.com/40' },
    { id: 5, name: 'Exfoliating Scrub', category: 'Skincare', price: 199, stock: 0, status: 'Inactive', image: 'https://via.placeholder.com/40' },
    { id: 6, name: 'Beard Trimmer', category: 'Accessories', price: 1299, stock: 15, status: 'Active', image: 'https://via.placeholder.com/40' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Get unique categories for the dropdown
  const categories = useMemo(() => {
    const allCategories = products.map(p => p.category);
    return [...new Set(allCategories)];
  }, [products]);

  // Filtering and Sorting
  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            product.id.toString().includes(searchTerm);
      const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });

    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return result;
  }, [products, searchTerm, selectedCategory, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedProducts, currentPage, itemsPerPage]);

  // Handlers
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
      setSelectedProducts(selectedProducts.filter(pId => pId !== id));
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedProducts(currentProducts.map(p => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(selectedProducts.filter(pId => pId !== id));
    } else {
      setSelectedProducts([...selectedProducts, id]);
    }
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="sort-icon" color="#ccc" style={{ marginLeft: '4px', verticalAlign: 'middle' }} />;
    return sortConfig.direction === 'asc' 
      ? <FaSortUp className="sort-icon" style={{ marginLeft: '4px', verticalAlign: 'middle' }} /> 
      : <FaSortDown className="sort-icon" style={{ marginLeft: '4px', verticalAlign: 'middle' }} />;
  };

  return (
    <>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '20px' }}>
        <h2 className="section-heading" style={{ margin: 0 }}>Products</h2>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              style={{ padding: '8px 8px 8px 30px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none' }}
            />
          </div>
          <select 
            value={selectedCategory} 
            onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none', backgroundColor: '#fff' }}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button className="btn btn-primary" style={{ width: 'auto' }}>+ Add Product</button>
        </div>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '40px', textAlign: 'center' }}>
                <input 
                  type="checkbox" 
                  checked={selectedProducts.length === currentProducts.length && currentProducts.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th>Image</th>
              <th onClick={() => handleSort('id')} style={{ cursor: 'pointer', userSelect: 'none' }}>ID {getSortIcon('id')}</th>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>Product Name {getSortIcon('name')}</th>
              <th onClick={() => handleSort('category')} style={{ cursor: 'pointer', userSelect: 'none' }}>Category {getSortIcon('category')}</th>
              <th onClick={() => handleSort('price')} style={{ cursor: 'pointer', userSelect: 'none' }}>Price {getSortIcon('price')}</th>
              <th onClick={() => handleSort('stock')} style={{ cursor: 'pointer', userSelect: 'none' }}>Stock {getSortIcon('stock')}</th>
              <th>Est. Days Left</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentProducts.map((product) => (
              <tr key={product.id}>
                <td style={{ textAlign: 'center' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedProducts.includes(product.id)}
                    onChange={() => handleSelectProduct(product.id)}
                  />
                </td>
                <td>
                  <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
                </td>
                <td>#{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹ {product.price}</td>
                <td>
                  <span 
                    className={`badge ${product.stock > 30 ? 'badge-success' : product.stock === 0 ? 'badge-error' : 'badge-warning'}`}
                    style={product.stock === 0 ? { backgroundColor: '#dc3545', color: '#fff' } : {}}
                  >
                    {product.stock} in stock
                  </span>
                </td>
                <td>
                  {(() => {
                    const velocity = product.id === 1 ? 4.5 : product.id === 2 ? 8.2 : product.id === 3 ? 5.0 : product.id === 4 ? 2.1 : product.id === 5 ? 0 : 1.5;
                    if (product.stock === 0) return <span style={{ color: 'var(--error)', fontWeight: 'bold' }}>Out of Stock</span>;
                    const daysLeft = Math.ceil(product.stock / velocity);
                    return (
                      <span 
                        className={`badge ${daysLeft > 15 ? 'badge-success' : daysLeft > 7 ? 'badge-warning' : 'badge-error'}`}
                        style={daysLeft <= 7 ? { backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', fontWeight: 'bold' } : {}}
                      >
                        {daysLeft} days left
                      </span>
                    );
                  })()}
                </td>
                <td>
                  <span className={`badge ${product.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  <button className="action-btn" title="Edit" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0d6efd', marginRight: '10px' }}>
                    <FaEdit size={18} />
                  </button>
                  <button className="action-btn delete" title="Delete" onClick={() => handleDelete(product.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#dc3545' }}>
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {currentProducts.length === 0 && (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '20px', color: '#777' }}>No products found.</td>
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

export default AdminProducts;
