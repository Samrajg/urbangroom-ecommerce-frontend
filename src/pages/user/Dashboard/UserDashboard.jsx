import React, { useState } from 'react';
import './UserDashboard.css';
import { FaSearch, FaStar, FaStarHalfAlt, FaRegStar, FaCut, FaSprayCan, FaTint } from 'react-icons/fa'; // Importing icons

function UserDashboard() {
  const [addedItems, setAddedItems] = useState({});

  const categories = [
    { id: 1, name: 'Beard', icon: <FaCut size={24} /> },
    { id: 2, name: 'Face Wash', icon: <FaTint size={24} /> },
    { id: 3, name: 'Fragrance', icon: <FaSprayCan size={24} /> },
  ];

  const featuredProducts = [
    { id: 101, name: 'Premium Beard Oil', price: '₹ 499', rating: 4.5, image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true },
    { id: 102, name: 'Charcoal Face Wash', price: '₹ 299', rating: 4.0, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false },
    { id: 103, name: 'Hydrating Face Cream', price: '₹ 399', rating: 5.0, image: 'https://images.unsplash.com/photo-1608248593842-8021f11c505f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false },
    { id: 104, name: 'Hair Styling Wax', price: '₹ 349', rating: 3.5, image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true },
  ];

  const bestSellers = [
    { id: 201, name: 'Signature Cologne', price: '₹ 1,299', rating: 4.8, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false },
    { id: 202, name: 'Exfoliating Scrub', price: '₹ 199', rating: 4.2, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7ceb4478?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false },
    { id: 203, name: 'Beard Balm', price: '₹ 249', rating: 4.6, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true },
    { id: 204, name: 'Anti-Dandruff Shampoo', price: '₹ 450', rating: 4.1, image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false },
  ];

  const handleAddToCart = (id) => {
    setAddedItems((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [id]: false }));
    }, 2000); // Reset after 2 seconds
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

  const renderProductGrid = (products) => (
    <div className="product-grid">
      {products.map((item) => (
        <div key={item.id} className="product-card">
          <div className="product-image-container">
            {item.sale && <span className="sale-badge">SALE</span>}
            <img src={item.image} alt={item.name} className="product-image" />
          </div>
          <div className="product-details">
            <a href={`/product/${item.id}`} className="card-title-link">
              <h4 className="card-title">{item.name}</h4>
            </a>
            <div className="product-rating">
              {renderStars(item.rating)}
              <span className="rating-text">({item.rating})</span>
            </div>
            <p className="product-price">{item.price}</p>
            <button 
              className={`btn mt-2 add-to-cart-btn ${addedItems[item.id] ? 'btn-success' : 'btn-secondary'}`}
              onClick={() => handleAddToCart(item.id)}
            >
              {addedItems[item.id] ? 'Added!' : 'Add to Cart'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="user-layout">
      {/* Navbar */}
      <nav className="user-navbar">
        <div className="navbar-container">
          <h2 className="brand">BeautyStore</h2>
          <div className="nav-links">
            <a href="#" className="active">Home</a>
            <a href="#">Products</a>
            <a href="#">Cart</a>
            <a href="#">Wishlist</a>
            <a href="#">Orders</a>
            <a href="#">Profile</a>
            <div className="nav-search-bar">
              <FaSearch className="search-icon" />
              <input type="text" placeholder="Search products..." />
            </div>
            <a href="/user/login" className="logout-btn">Logout</a>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Elevate Your Grooming Routine</h1>
          <p>Discover premium essentials crafted for the modern man.</p>
          <button className="btn btn-primary hero-btn">Shop Now</button>
        </div>
      </div>

      {/* Main Content */}
      <main className="user-main">
        <div className="container">
          <header className="user-header">
            <h2 className="main-heading">Welcome User</h2>
            
            {/* Category Bar */}
            <div className="category-bar">
              {categories.map(cat => (
                <div key={cat.id} className="category-item">
                  <div className="category-icon">{cat.icon}</div>
                  <span className="category-name">{cat.name}</span>
                </div>
              ))}
            </div>
          </header>

          <section className="featured-products mb-5">
            <h3 className="section-heading mb-4">Featured Products</h3>
            {renderProductGrid(featuredProducts)}
          </section>

          <section className="best-sellers">
            <h3 className="section-heading mb-4">Best Sellers</h3>
            {renderProductGrid(bestSellers)}
          </section>
        </div>
      </main>
    </div>
  );
}

export default UserDashboard;
