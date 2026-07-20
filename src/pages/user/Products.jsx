import React, { useState, useMemo } from 'react';
import { FaSearch, FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import useCart from '../../hooks/useCart';
import './Products.css';

function Products() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular'); // popular | priceAsc | priceDesc
  const [addedItems, setAddedItems] = useState({});

  const allProducts = useMemo(() => [
    { id: 101, name: 'Premium Beard Oil', category: 'Beard Care', price: 499, rating: 4.5, image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true, description: 'Organic argan and jojoba oils blended for beard softness.' },
    { id: 102, name: 'Charcoal Face Wash', category: 'Skincare', price: 299, rating: 4.0, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: 'Activated charcoal pulls sebum and toxins out of pores.' },
    { id: 103, name: 'Hydrating Face Cream', category: 'Skincare', price: 399, rating: 5.0, image: 'https://images.unsplash.com/photo-1608248593842-8021f11c505f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: '24-hour intense moisture lock with hyaluronic acid.' },
    { id: 104, name: 'Hair Styling Wax', category: 'Haircare', price: 349, rating: 3.5, image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true, description: 'Matte finish styling clay for long-lasting hold.' },
    { id: 201, name: 'Signature Cologne', category: 'Fragrance', price: 1299, rating: 4.8, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: 'Woody oud and fresh bergamot long-lasting premium scent.' },
    { id: 202, name: 'Exfoliating Scrub', category: 'Skincare', price: 199, rating: 4.2, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7ceb4478?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: 'Micro-apricot kernels scrub away dry dead skin cells.' },
    { id: 203, name: 'Beard Balm', category: 'Beard Care', price: 249, rating: 4.6, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true, description: 'Shea butter and beeswax styling balm to tame wild beard hairs.' },
    { id: 204, name: 'Anti-Dandruff Shampoo', category: 'Haircare', price: 450, rating: 4.1, image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: 'Salicylic acid formula clears scalp flakiness completely.' },
  ], []);

  const categories = ['All', 'Beard Care', 'Skincare', 'Haircare', 'Fragrance'];

  const filteredProducts = useMemo(() => {
    return allProducts
      .filter(p => {
        const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              p.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'priceAsc') return a.price - b.price;
        if (sortBy === 'priceDesc') return b.price - a.price;
        return b.rating - a.rating; // default: popular (rating)
      });
  }, [selectedCategory, searchQuery, sortBy, allProducts]);

  const handleAddToCart = (product) => {
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} color="#ffc107" />);
      } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
        stars.push(<FaStarHalfAlt key={i} color="#ffc107" />);
      } else {
        stars.push(<FaRegStar key={i} color="#ffc107" />);
      }
    }
    return stars;
  };

  return (
    <div className="products-page-container">
      <div className="products-hero">
        <h2>Store Directory</h2>
        <p>Premium grooming formulations crafted specifically for men's skin & hair.</p>
      </div>

      <div className="container mt-4">
        {/* Filtering & Search Bar */}
        <div className="filter-controls-row">
          <div className="search-input-wrap">
            <FaSearch className="search-icon-inside" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="category-select-buttons">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="sort-picker-wrap">
            <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--subtext)', marginRight: '8px' }}>Sort By:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="popular">Popularity</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Dynamic Products Grid */}
        <div className="product-grid" style={{ marginTop: '24px' }}>
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                {product.sale && <span className="sale-badge">SALE</span>}
                <img src={product.image} alt={product.name} className="product-image" />
              </div>
              <div className="product-details">
                <span className="product-card-category">{product.category}</span>
                <a href={`/user/product/${product.id}`} className="card-title-link">
                  <h4 className="card-title">{product.name}</h4>
                </a>
                <p className="product-desc-short">{product.description}</p>
                <div className="product-rating">
                  {renderStars(product.rating)}
                  <span className="rating-text">({product.rating})</span>
                </div>
                <div className="product-price-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                  <span className="product-price">₹ {product.price}</span>
                  <button 
                    className={`btn add-to-cart-btn ${addedItems[product.id] ? 'btn-success' : 'btn-primary'}`}
                    onClick={() => handleAddToCart(product)}
                    style={{ width: 'auto', padding: '8px 16px', fontSize: '13px' }}
                  >
                    {addedItems[product.id] ? 'Added!' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <div style={{ gridColumn: 'span 4', textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
              <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>No products match your criteria.</p>
              <p style={{ fontSize: '0.9rem', marginTop: '4px' }}>Try resetting the filters or typing a different query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Products;
