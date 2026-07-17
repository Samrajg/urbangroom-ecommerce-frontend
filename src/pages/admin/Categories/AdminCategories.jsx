import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaSearch, FaSort, FaSortUp, FaSortDown, FaGripVertical } from 'react-icons/fa';

function AdminCategories() {
  const [categories, setCategories] = useState([
    { id: 1, name: 'Skin Care', description: 'Face washes, moisturizers, and scrubs', count: 24, status: 'Active', image: 'https://via.placeholder.com/40' },
    { id: 2, name: 'Hair Care', description: 'Shampoos, conditioners, and styling products', count: 18, status: 'Active', image: 'https://via.placeholder.com/40' },
    { id: 3, name: 'Beard Grooming', description: 'Oils, balms, and trimmers for beard maintenance', count: 12, status: 'Active', image: 'https://via.placeholder.com/40' },
    { id: 4, name: 'Fragrances', description: 'Scented sprays, colognes, and perfumes', count: 8, status: 'Inactive', image: 'https://via.placeholder.com/40' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Drag and drop state
  const dragItem = useRef();
  const dragOverItem = useRef();

  // Search and Sort Logic
  const filteredAndSortedCategories = useMemo(() => {
    let result = categories.filter(cat => 
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
  }, [categories, searchTerm, sortConfig]);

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

  const handleDelete = (id) => {
    if (window.confirm("Are you sure? This will affect the items inside this category.")) {
      setCategories(categories.filter(c => c.id !== id));
      setSelectedCategories(selectedCategories.filter(cId => cId !== id));
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedCategories(filteredAndSortedCategories.map(c => c.id));
    } else {
      setSelectedCategories([]);
    }
  };

  const handleSelectCategory = (id) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter(cId => cId !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };

  const toggleStatus = (id) => {
    setCategories(categories.map(c => {
      if (c.id === id) {
        return { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' };
      }
      return c;
    }));
  };

  // Drag and Drop Logic
  const dragStart = (e, position) => {
    dragItem.current = position;
  };

  const dragEnter = (e, position) => {
    dragOverItem.current = position;
  };

  const drop = (e) => {
    const copyListItems = [...categories];
    const dragItemIndex = copyListItems.findIndex(c => c.id === dragItem.current);
    const dragOverItemIndex = copyListItems.findIndex(c => c.id === dragOverItem.current);
    
    if (dragItemIndex !== -1 && dragOverItemIndex !== -1) {
      const dragItemContent = copyListItems[dragItemIndex];
      copyListItems.splice(dragItemIndex, 1);
      copyListItems.splice(dragOverItemIndex, 0, dragItemContent);
      dragItem.current = null;
      dragOverItem.current = null;
      setCategories(copyListItems);
    }
  };

  return (
    <>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <h2 className="section-heading" style={{ margin: 0 }}>Categories</h2>
          <div style={{ position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
            <input 
              type="text" 
              placeholder="Search categories..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: '8px 8px 8px 30px', borderRadius: '4px', border: '1px solid #ddd', outline: 'none', width: '250px' }}
            />
          </div>
        </div>
        <button className="btn btn-primary" style={{ width: 'auto' }}>+ Add Category</button>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '40px', textAlign: 'center' }}>
                <input 
                  type="checkbox" 
                  checked={selectedCategories.length === filteredAndSortedCategories.length && filteredAndSortedCategories.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th style={{ width: '40px' }}></th> {/* For drag handle */}
              <th>Icon</th>
              <th onClick={() => handleSort('id')} style={{ cursor: 'pointer', userSelect: 'none' }}>ID {getSortIcon('id')}</th>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>Category Name {getSortIcon('name')}</th>
              <th>Description</th>
              <th onClick={() => handleSort('count')} style={{ cursor: 'pointer', userSelect: 'none' }}>Products Count {getSortIcon('count')}</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedCategories.map((cat, index) => (
              <tr 
                key={cat.id}
                draggable
                onDragStart={(e) => dragStart(e, cat.id)}
                onDragEnter={(e) => dragEnter(e, cat.id)}
                onDragEnd={drop}
                onDragOver={(e) => e.preventDefault()}
              >
                <td style={{ textAlign: 'center' }}>
                  <input 
                    type="checkbox" 
                    checked={selectedCategories.includes(cat.id)}
                    onChange={() => handleSelectCategory(cat.id)}
                  />
                </td>
                <td style={{ textAlign: 'center', color: '#aaa', cursor: 'grab' }}>
                  <FaGripVertical />
                </td>
                <td>
                  <img src={cat.image} alt={cat.name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
                </td>
                <td>#{cat.id}</td>
                <td style={{ fontWeight: '500' }}>{cat.name}</td>
                <td style={{ color: '#666', fontSize: '0.9em' }}>{cat.description}</td>
                <td>
                  <Link to={`/admin/products?category=${encodeURIComponent(cat.name)}`} style={{ color: '#0d6efd', textDecoration: 'none', fontWeight: 'bold' }}>
                    {cat.count} items
                  </Link>
                </td>
                <td>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <div style={{
                      width: '40px', height: '20px', borderRadius: '20px', 
                      backgroundColor: cat.status === 'Active' ? '#198754' : '#dc3545',
                      position: 'relative', transition: 'background-color 0.3s'
                    }}>
                      <div style={{
                        width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'white',
                        position: 'absolute', top: '2px', left: cat.status === 'Active' ? '22px' : '2px',
                        transition: 'left 0.3s'
                      }} />
                    </div>
                    <span style={{ marginLeft: '8px', fontSize: '0.85em', color: cat.status === 'Active' ? '#198754' : '#dc3545', fontWeight: 'bold' }}>
                      {cat.status}
                    </span>
                    <input type="checkbox" checked={cat.status === 'Active'} onChange={() => toggleStatus(cat.id)} style={{ display: 'none' }} />
                  </label>
                </td>
                <td>
                  <button className="action-btn" title="Edit" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0d6efd', marginRight: '10px' }}>
                    <FaEdit size={18} />
                  </button>
                  <button className="action-btn delete" title="Delete" onClick={() => handleDelete(cat.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#dc3545' }}>
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {filteredAndSortedCategories.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '20px', color: '#777' }}>No categories found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AdminCategories;
