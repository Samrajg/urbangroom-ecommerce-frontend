import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaStar, FaStarHalfAlt, FaRegStar, FaPlus, FaCheck, FaTruck, FaUndo, FaShieldAlt, FaPenNib } from 'react-icons/fa';
import useCart from '../../hooks/useCart';
import './ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [purchaseMode, setPurchaseMode] = useState('onetime'); // onetime | subscription
  const [frequency, setFrequency] = useState(30); // 30 | 45 | 60
  const [added, setAdded] = useState(false);

  const allProducts = useMemo(() => [
    { id: 101, name: 'Premium Beard Oil', category: 'Beard Care', price: 499, rating: 4.5, image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true, description: 'Organic argan and jojoba oils blended for beard softness.', ingredients: 'Argan Oil, Jojoba Oil, Cedarwood Essential Oil, Sweet Almond Oil, Vitamin E.', directions: 'Apply 3-5 drops daily onto clean damp facial hair, massage into the roots.' },
    { id: 102, name: 'Charcoal Face Wash', category: 'Skincare', price: 299, rating: 4.0, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: 'Activated charcoal pulls sebum and toxins out of pores.', ingredients: 'Activated Charcoal Powder, Aloe Vera Ext, Salicylic Acid, Glycerin, Essential Oils.', directions: 'Apply small amount on damp face, lather gently in circular motions, rinse thoroughly.' },
    { id: 103, name: 'Hydrating Face Cream', category: 'Skincare', price: 399, rating: 5.0, image: 'https://images.unsplash.com/photo-1608248593842-8021f11c505f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: '24-hour intense moisture lock with hyaluronic acid.', ingredients: 'Hyaluronic Acid, Shea Butter, Green Tea Extract, Vitamin C, Niacinamide.', directions: 'Apply morning and night after cleansing face. Massage into face and neck areas.' },
    { id: 104, name: 'Hair Styling Wax', category: 'Haircare', price: 349, rating: 3.5, image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true, description: 'Matte finish styling clay for long-lasting hold.', ingredients: 'Bentonite Clay, Beeswax, Petrolatum, Castor Oil, Essential Fragrances.', directions: 'Warm a dime-sized amount between fingers and apply to towel-dried or dry hair to style.' },
    { id: 201, name: 'Signature Cologne', category: 'Fragrance', price: 1299, rating: 4.8, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: 'Woody oud and fresh bergamot long-lasting premium scent.', ingredients: 'Denatured Ethyl Alcohol, Aqua, Perfume Oil (Oud, Bergamot, Sandalwood notes).', directions: 'Spray onto pulse points: wrists, neck, inner elbows.' },
    { id: 202, name: 'Exfoliating Scrub', category: 'Skincare', price: 199, rating: 4.2, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7ceb4478?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: 'Micro-apricot kernels scrub away dry dead skin cells.', ingredients: 'Crushed Apricot Seed Kernels, Oatmeal Extract, Honey, Sweet Almond Oil, Salicylic Acid.', directions: 'Use 2-3 times weekly. Massage gently on clean damp skin. Rinse off thoroughly.' },
    { id: 203, name: 'Beard Balm', category: 'Beard Care', price: 249, rating: 4.6, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: true, description: 'Shea butter and beeswax styling balm to tame wild beard hairs.', ingredients: 'Raw Shea Butter, Pure Beeswax, Jojoba Oil, Sandalwood Fragrance Oil.', directions: 'Scrape a pea-sized amount, rub between palms until melted, and spread through beard.' },
    { id: 204, name: 'Anti-Dandruff Shampoo', category: 'Haircare', price: 450, rating: 4.1, image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', sale: false, description: 'Salicylic acid formula clears scalp flakiness completely.', ingredients: 'Salicylic Acid, Ketoconazole, Tea Tree Extract, Aloe Vera Leaf Juice, Menthol.', directions: 'Lather into wet hair, leave on scalp for 2 minutes, rinse completely.' },
  ], []);

  const product = useMemo(() => {
    return allProducts.find(p => p.id === Number(id));
  }, [id, allProducts]);

  // Review states
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Alex M.', rating: 5, comment: 'Amazing formula. Smells incredible and keeps my skin soft all day.' },
    { id: 2, name: 'Siddharth R.', rating: 4, comment: 'Great results within 3 days. Strongly recommend this for dry patches.' }
  ]);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return Number((total / reviews.length).toFixed(1));
  }, [reviews]);

  if (!product) {
    return (
      <div className="container text-center" style={{ padding: '80px 0' }}>
        <h2>Product Not Found</h2>
        <p className="text-subtext">The product you are looking for does not exist in our catalog.</p>
        <Link to="/user/products" className="btn btn-primary mt-4" style={{ width: 'auto' }}>Back to Store</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    
    addToCart(product, 1, {
      isSubscription: purchaseMode === 'subscription',
      frequency: frequency
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) {
      alert("Please fill in both name and review comment!");
      return;
    }
    const submitted = {
      id: Date.now(),
      name: newReviewName,
      rating: newReviewRating,
      comment: newReviewComment
    };
    setReviews([submitted, ...reviews]);
    setNewReviewName('');
    setNewReviewComment('');
    setNewReviewRating(5);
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
    <div className="product-details-page">
      <div className="container mt-4">
        {/* Breadcrumb */}
        <div className="breadcrumb-nav">
          <Link to="/user/dashboard">Home</Link> &gt; <Link to="/user/products">Products</Link> &gt; <span>{product.name}</span>
        </div>

        <div className="product-details-grid">
          {/* Image */}
          <div className="details-image-panel">
            <div className="image-card-frame">
              <img src={product.image} alt={product.name} className="main-detail-img" />
              {product.sale && <span className="detail-sale-badge">SALE</span>}
            </div>
          </div>

          {/* Configuration & Order Panel */}
          <div className="details-info-panel">
            <span className="info-category-tag">{product.category}</span>
            <h2 className="info-name-heading">{product.name}</h2>
            
            <div className="product-rating mb-3">
              {renderStars(averageRating)}
              <span className="rating-text" style={{ fontSize: '14px', fontWeight: 600 }}>({averageRating} / 5.0 rating from {reviews.length} reviews)</span>
            </div>

            <div className="info-price-display">
              {purchaseMode === 'subscription' ? (
                <>
                  <span className="original-price">₹ {product.price}</span>
                  <span className="subscription-price">₹ {Math.floor(product.price * 0.9)}</span>
                  <span className="discount-label">Save 10%</span>
                </>
              ) : (
                <span className="normal-price">₹ {product.price}</span>
              )}
            </div>

            <p className="description-text mt-3">{product.description}</p>

            {/* Buying configuration options */}
            <div className="buying-options-box mt-4">
              <label className={`option-card ${purchaseMode === 'onetime' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="purchase_mode" 
                  checked={purchaseMode === 'onetime'}
                  onChange={() => setPurchaseMode('onetime')}
                />
                <div>
                  <strong>One-Time Purchase</strong>
                  <p className="small-text text-subtext">Order single shipment immediately</p>
                </div>
              </label>

              <label className={`option-card ${purchaseMode === 'subscription' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="purchase_mode"
                  checked={purchaseMode === 'subscription'}
                  onChange={() => setPurchaseMode('subscription')}
                />
                <div>
                  <strong>Smart Replenish Subscription</strong>
                  <p className="small-text text-accent">Auto-shipments cycle. Cancel anytime.</p>
                </div>
              </label>
            </div>

            {/* If subscription, show frequency intervals */}
            {purchaseMode === 'subscription' && (
              <div className="replenishment-interval mt-3">
                <span className="small-lbl">Select replenishment frequency interval:</span>
                <div className="intervals-flex">
                  {[30, 45, 60].map((days) => (
                    <button 
                      key={days} 
                      type="button"
                      className={`interval-btn ${frequency === days ? 'active' : ''}`}
                      onClick={() => setFrequency(days)}
                    >
                      Every {days} Days
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button 
              className={`btn add-to-cart-btn-large ${added ? 'btn-success' : 'btn-primary'} mt-4`}
              onClick={handleAddToCart}
            >
              {added ? 'Added to Cart!' : (purchaseMode === 'subscription' ? 'Subscribe & Add' : 'Add to Cart')}
            </button>

            {/* Features trust badges */}
            <div className="trust-badges-grid mt-4">
              <div className="trust-badge">
                <FaTruck /> <span>Free Shipping &gt; ₹999</span>
              </div>
              <div className="trust-badge">
                <FaUndo /> <span>7-Day Return policy</span>
              </div>
              <div className="trust-badge">
                <FaShieldAlt /> <span>100% Skin Safe Certified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab section: Ingredients & Directions */}
        <div className="product-specifications-container mt-5">
          <div className="spec-card">
            <h3>Ingredients</h3>
            <p>{product.ingredients}</p>
          </div>
          <div className="spec-card">
            <h3>How to Use</h3>
            <p>{product.directions}</p>
          </div>
        </div>

        {/* Reviews segment */}
        <div className="product-reviews-mockup mt-5">
          <div className="reviews-section-header">
            <h3 className="section-heading" style={{ margin: 0 }}>Customer Reviews ({reviews.length})</h3>
            <div className="rating-summary-row mt-2">
              <div className="stars">{renderStars(averageRating)}</div>
              <strong>{averageRating} out of 5 stars</strong>
            </div>
          </div>

          <div className="reviews-layout-grid mt-4">
            {/* Reviews list */}
            <div className="reviews-list-block">
              {reviews.map(item => (
                <div key={item.id} className="review-card">
                  <div className="review-meta">
                    <strong>{item.name}</strong>
                    <div className="stars">{renderStars(item.rating)}</div>
                  </div>
                  <p className="small-text text-subtext mt-2">"{item.comment}"</p>
                </div>
              ))}
              {reviews.length === 0 && (
                <p className="small-text text-subtext" style={{ padding: '20px', textAlign: 'center' }}>No reviews written yet. Be the first to review!</p>
              )}
            </div>

            {/* Write a review form */}
            <div className="write-review-form-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <FaPenNib style={{ color: 'var(--accent)' }} />
                <h4 style={{ fontSize: '15px', fontWeight: 700, margin: 0 }}>Submit Product Review</h4>
              </div>
              <form onSubmit={handleReviewSubmit}>
                <div className="form-group-reviews">
                  <label>Your Name *</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name" 
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-reviews mt-3">
                  <label>Selected Rating *</label>
                  <div className="stars-selector-row">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star}
                        type="button"
                        className="star-rating-btn"
                        onClick={() => setNewReviewRating(star)}
                      >
                        {star <= newReviewRating ? <FaStar color="#ffc107" size={18} /> : <FaRegStar color="#cbd5e1" size={18} />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group-reviews mt-3">
                  <label>Your Feedback *</label>
                  <textarea 
                    rows="3" 
                    placeholder="Explain what you liked or disliked about this formulation..."
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-sm mt-3" style={{ width: '100%' }}>
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
