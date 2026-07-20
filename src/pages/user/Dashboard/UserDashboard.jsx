import React, { useState } from 'react';
import './UserDashboard.css';
import { 
  FaStar, FaStarHalfAlt, FaRegStar, FaCut, FaSprayCan, FaTint,
  FaTimes, FaSun, FaMoon, FaCheckCircle, FaSpinner, FaPlus, FaCheck
} from 'react-icons/fa';
import { recommendRoutine } from '../../../utils/helpers';
import useAuth from '../../../hooks/useAuth';
import useCart from '../../../hooks/useCart';

function UserDashboard() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'cabinet' | 'subscriptions'
  const { user, updateSkinProfile } = useAuth();
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = useState({});

  // AI Skin Consultant State
  const [showConsultant, setShowConsultant] = useState(false);
  const [consultantStep, setConsultantStep] = useState(1);
  const [consultantAnswers, setConsultantAnswers] = useState({
    skinType: '',
    beardType: '',
    mainConcern: '',
    sunExposure: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeScanStep, setActiveScanStep] = useState(0);
  const [routineResult, setRoutineResult] = useState(null);
  const [addedRecItems, setAddedRecItems] = useState({});
  const [bulkAdded, setBulkAdded] = useState(false);

  // Grooming Cabinet State (persists daily checklists)
  const [cabinetItems, setCabinetItems] = useState([
    { id: 101, name: 'Premium Beard Oil', image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', amChecked: false, pmChecked: false },
    { id: 102, name: 'Charcoal Face Wash', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', amChecked: false, pmChecked: false },
    { id: 103, name: 'Hydrating Face Cream', image: 'https://images.unsplash.com/photo-1608248593842-8021f11c505f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', amChecked: false, pmChecked: false }
  ]);

  // Subscriptions State
  const [subscriptions, setSubscriptions] = useState([
    { id: 1, name: 'Premium Beard Oil', price: 449, frequency: 30, daysRemaining: 12, image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', status: 'Active' },
    { id: 2, name: 'Charcoal Face Wash', price: 269, frequency: 45, daysRemaining: 28, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', status: 'Active' }
  ]);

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

  const triggerAddToCart = (product) => {
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
    addToCart(product);
  };

  // Subscriptions Actions
  const handlePauseSub = (id) => {
    setSubscriptions(subscriptions.map(s => {
      if (s.id === id) {
        return { ...s, status: s.status === 'Active' ? 'Paused' : 'Active' };
      }
      return s;
    }));
  };

  // Cabinet Checkbox Actions
  const toggleCabinetCheck = (id, timeOfDay) => {
    setCabinetItems(cabinetItems.map(item => {
      if (item.id === id) {
        return {
          ...item,
          [timeOfDay === 'am' ? 'amChecked' : 'pmChecked']: !item[timeOfDay === 'am' ? 'amChecked' : 'pmChecked']
        };
      }
      return item;
    }));
  };

  // AI Consultant Actions
  const startConsultation = () => {
    setConsultantStep(1);
    setConsultantAnswers({
      skinType: '',
      beardType: '',
      mainConcern: '',
      sunExposure: ''
    });
    setRoutineResult(null);
    setBulkAdded(false);
    setAddedRecItems({});
    setShowConsultant(true);
  };

  const selectOption = (field, value) => {
    setConsultantAnswers(prev => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (consultantStep < 4) {
      setConsultantStep(p => p + 1);
    } else {
      setIsAnalyzing(true);
      setActiveScanStep(0);
      
      setTimeout(() => setActiveScanStep(1), 700);
      setTimeout(() => setActiveScanStep(2), 1400);
      setTimeout(() => {
        setIsAnalyzing(false);
        const result = recommendRoutine(consultantAnswers);
        setRoutineResult(result);
        updateSkinProfile(result);
      }, 2200);
    }
  };

  const handlePrevStep = () => {
    if (consultantStep > 1) {
      setConsultantStep(p => p - 1);
    }
  };

  const handleAddRecToCart = (productId, productName, price) => {
    setAddedRecItems(prev => ({ ...prev, [productId]: true }));
    addToCart({ id: productId, name: productName, price: price, image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' });
  };

  const handleAddAllToCart = () => {
    routineResult.productIds.forEach(id => {
      const step = [...routineResult.amSteps, ...routineResult.pmSteps].find(s => s.productId === id);
      if (step) {
        handleAddRecToCart(id, step.productName, step.price);
      }
    });
    setBulkAdded(true);
    setTimeout(() => setBulkAdded(false), 3000);
  };

  const isCurrentStepValid = () => {
    switch (consultantStep) {
      case 1: return consultantAnswers.skinType !== '';
      case 2: return consultantAnswers.beardType !== '';
      case 3: return consultantAnswers.mainConcern !== '';
      case 4: return consultantAnswers.sunExposure !== '';
      default: return false;
    }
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
            <a href={`/user/product/${item.id}`} className="card-title-link">
              <h4 className="card-title">{item.name}</h4>
            </a>
            <div className="product-rating">
              {renderStars(item.rating)}
              <span className="rating-text">({item.rating})</span>
            </div>
            <p className="product-price">{item.price}</p>
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <button 
                className={`btn add-to-cart-btn ${addedItems[item.id] ? 'btn-success' : 'btn-primary'}`}
                onClick={() => triggerAddToCart(item)}
                style={{ flexGrow: 1 }}
              >
                {addedItems[item.id] ? 'Added!' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="dashboard-content-wrapper">
      {/* Sub-navbar tabs in Dashboard page */}
      <div className="dashboard-subnav" style={{ background: '#0f172a', padding: '10px 24px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button className={`nav-link-btn ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>Overview</button>
        <button className={`nav-link-btn ${activeTab === 'cabinet' ? 'active' : ''}`} onClick={() => setActiveTab('cabinet')}>My Cabinet Shelf</button>
        <button className={`nav-link-btn ${activeTab === 'subscriptions' ? 'active' : ''}`} onClick={() => setActiveTab('subscriptions')}>Subscriptions</button>
      </div>

      <div className="container" style={{ marginTop: '24px' }}>
        
        {/* TAB 1: STORE / HOME VIEW */}
        {activeTab === 'home' && (
          <>
            {/* Hero Banner */}
            <div className="hero-banner" style={{ marginBottom: '40px' }}>
              <div className="hero-content">
                <h1>Elevate Your Grooming Routine</h1>
                <p>Discover premium essentials crafted for the modern man.</p>
                <button className="btn btn-primary hero-btn" style={{ width: 'auto' }}>Shop Now</button>
              </div>
            </div>

            <header className="user-header">
              <h2 className="main-heading">Welcome, {user?.name || 'Explorer'}</h2>
              <div className="category-bar">
                {categories.map(cat => (
                  <div key={cat.id} className="category-item">
                    <div className="category-icon">{cat.icon}</div>
                    <span className="category-name">{cat.name}</span>
                  </div>
                ))}
              </div>
            </header>

            {/* AI Skin Consultant Banner */}
            <div className="ai-consultant-card">
              <div className="ai-consultant-info">
                <h3>AI Grooming Consultant</h3>
                <p>Get a personalized AM & PM skin and beard routine recommended by our advanced matching engine. Tailored specifically for men's skin profile.</p>
              </div>
              <button className="ai-consultant-btn" onClick={startConsultation}>Start Skin Consultation</button>
            </div>

            <section className="featured-products mb-5">
              <h3 className="section-heading mb-4">Featured Products</h3>
              {renderProductGrid(featuredProducts)}
            </section>

            <section className="best-sellers">
              <h3 className="section-heading mb-4">Best Sellers</h3>
              {renderProductGrid(bestSellers)}
            </section>
          </>
        )}

        {/* TAB 2: MY GROOMING CABINET SHELF */}
        {activeTab === 'cabinet' && (
          <div className="cabinet-workspace">
            <div className="cabinet-mirror-header">
              <h2 className="main-heading">My Grooming Cabinet</h2>
              <p className="text-subtext">Toggle your custom skin and beard care items. Log your daily routine consistency.</p>
            </div>

            <div className="cabinet-counter">
              <div className="cabinet-mirror">
                <div className="mirror-reflection">
                  <span className="mirror-glow">AM/PM ROUTINE TRACKER</span>
                </div>
              </div>
              
              <div className="cabinet-shelf">
                {cabinetItems.map(item => (
                  <div key={item.id} className="cabinet-item-wrap">
                    <div className="cabinet-bottle-spot">
                      <img src={item.image} alt={item.name} className="cabinet-bottle" />
                    </div>
                    <span className="cabinet-item-name">{item.name}</span>
                    <div className="routine-checkboxes">
                      <label className={`routine-check-lbl am ${item.amChecked ? 'checked' : ''}`}>
                        <input type="checkbox" checked={item.amChecked} onChange={() => toggleCabinetCheck(item.id, 'am')} />
                        <span>AM</span>
                      </label>
                      <label className={`routine-check-lbl pm ${item.pmChecked ? 'checked' : ''}`}>
                        <input type="checkbox" checked={item.pmChecked} onChange={() => toggleCabinetCheck(item.id, 'pm')} />
                        <span>PM</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
              <div className="shelf-board"></div>
            </div>
          </div>
        )}

        {/* TAB 3: ACTIVE SUBSCRIPTIONS TIMELINE */}
        {activeTab === 'subscriptions' && (
          <div className="subscriptions-workspace">
            <h2 className="main-heading">My Subscriptions</h2>
            <p className="text-subtext" style={{ marginBottom: '24px' }}>Monitor auto-shipments. Enjoy a 10% discount on subscription cycles.</p>

            <div className="subscriptions-grid">
              {subscriptions.map(sub => (
                <div key={sub.id} className={`sub-card ${sub.status === 'Paused' ? 'paused' : ''}`}>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <img src={sub.image} alt={sub.name} style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
                    <div style={{ flexGrow: 1 }}>
                      <h4 className="card-title" style={{ margin: 0 }}>{sub.name}</h4>
                      <p className="normal-text" style={{ fontWeight: 'bold', color: 'var(--accent)', margin: '4px 0' }}>₹ {sub.price} <span className="small-text text-subtext">(10% Off Applied)</span></p>
                      <p className="small-text text-subtext">Delivery cycle: Every {sub.frequency} days</p>
                    </div>
                  </div>

                  <div className="sub-timeline-area" style={{ marginTop: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }} className="small-text">
                      <span>Shipment Countdown</span>
                      <strong>{sub.status === 'Paused' ? 'PAUSED' : `${sub.daysRemaining} days left`}</strong>
                    </div>
                    <div className="sub-progress-track">
                      <div 
                        className="sub-progress-bar" 
                        style={{ 
                          width: sub.status === 'Paused' ? '0%' : `${(sub.daysRemaining / sub.frequency) * 100}%`,
                          backgroundColor: sub.daysRemaining < 10 ? 'var(--error)' : 'var(--success)'
                        }}
                      ></div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => handlePauseSub(sub.id)}>
                      {sub.status === 'Active' ? 'Pause Shipments' : 'Resume'}
                    </button>
                    <button className="btn btn-outline btn-sm" style={{ border: '1px solid var(--border)', color: 'var(--error)', width: 'auto' }}>
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* AI Consultant Modal Overlay */}
      {showConsultant && (
        <div className="modal-overlay">
          <div className={`consultant-modal ${routineResult ? 'results-modal' : ''}`}>
            <button className="modal-close-btn" onClick={() => setShowConsultant(false)}>
              <FaTimes />
            </button>

            {/* Scanning Loader State */}
            {isAnalyzing && (
              <div className="scanning-container">
                <div className="radar-loader">
                  <div className="radar-circle"></div>
                  <div className="radar-circle"></div>
                  <div className="radar-circle"></div>
                  <div className="radar-center"></div>
                </div>
                <h3>AI Skin Analysis In Progress</h3>
                <p className="text-subtext">Mapping dermal parameters and matching active ingredients...</p>
                <ul className="scanning-steps">
                  <li className={activeScanStep >= 0 ? (activeScanStep > 0 ? 'completed' : 'active') : ''}>
                    {activeScanStep > 0 ? '✓' : <FaSpinner className="fa-spin" />} Analyzing skin moisture & sebum indexes
                  </li>
                  <li className={activeScanStep >= 1 ? (activeScanStep > 1 ? 'completed' : 'active') : ''}>
                    {activeScanStep > 1 ? '✓' : (activeScanStep === 1 ? <FaSpinner className="fa-spin" /> : '●')} Calculating follicular density & beard state
                  </li>
                  <li className={activeScanStep >= 2 ? (activeScanStep > 2 ? 'completed' : 'active') : ''}>
                    {activeScanStep > 2 ? '✓' : (activeScanStep === 2 ? <FaSpinner className="fa-spin" /> : '●')} Matching active grooming ingredients
                  </li>
                </ul>
              </div>
            )}

            {/* Routine Results State */}
            {!isAnalyzing && routineResult && (
              <div>
                <h3 className="section-heading text-center" style={{ color: 'var(--primary)', marginBottom: '8px' }}>Your AI Recommended Routine</h3>
                <p className="normal-text text-subtext text-center">Based on your skin profile answers, we've designed a specialized daily routine.</p>

                <div className="routine-results-container">
                  <div className="routine-columns-grid">
                    {/* AM Routine */}
                    <div className="routine-column am">
                      <div className="routine-column-header">
                        <FaSun /> AM Routine
                      </div>
                      <div className="routine-steps-list">
                        {routineResult.amSteps.map((step, idx) => (
                          <div key={idx} className="routine-step-item">
                            <div className="step-meta">
                              <span className="step-number">Step {idx + 1}</span>
                              <span className="step-title">{step.step}</span>
                            </div>
                            <p className="step-instruction">{step.instruction}</p>
                            {step.productId && (
                              <div className="step-product-rec">
                                <div className="rec-details">
                                  <span className="rec-name">{step.productName}</span>
                                  <span className="rec-price">{step.price}</span>
                                </div>
                                <button 
                                  className={`rec-action-btn ${addedRecItems[step.productId] ? 'added' : ''}`}
                                  onClick={() => handleAddRecToCart(step.productId, step.productName, step.price)}
                                >
                                  {addedRecItems[step.productId] ? <FaCheck /> : <FaPlus />}
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PM Routine */}
                    <div className="routine-column pm">
                      <div className="routine-column-header">
                        <FaMoon /> PM Routine
                      </div>
                      <div className="routine-steps-list">
                        {routineResult.pmSteps.map((step, idx) => (
                          <div key={idx} className="routine-step-item">
                            <div className="step-meta">
                              <span className="step-number">Step {idx + 1}</span>
                              <span className="step-title">{step.step}</span>
                            </div>
                            <p className="step-instruction">{step.instruction}</p>
                            {step.productId && (
                              <div className="step-product-rec">
                                <div className="rec-details">
                                  <span className="rec-name">{step.productName}</span>
                                  <span className="rec-price">{step.price}</span>
                                </div>
                                <button 
                                  className={`rec-action-btn ${addedRecItems[step.productId] ? 'added' : ''}`}
                                  onClick={() => handleAddRecToCart(step.productId, step.productName, step.price)}
                                >
                                  {addedRecItems[step.productId] ? <FaCheck /> : <FaPlus />}
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="routine-results-footer">
                    <p>Total items recommended: <strong>{routineResult.productIds.length} products</strong></p>
                    <div style={{ display: 'flex', gap: '15px' }}>
                      <button 
                        className={`btn ${bulkAdded ? 'btn-success' : 'btn-primary'}`} 
                        style={{ width: 'auto' }}
                        onClick={handleAddAllToCart}
                      >
                        {bulkAdded ? 'Added Entire Routine!' : 'Add All to Cart'}
                      </button>
                      <button className="btn btn-secondary" style={{ width: 'auto' }} onClick={startConsultation}>
                        Retake Skin Test
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Questions Step Flow State */}
            {!isAnalyzing && !routineResult && (
              <div>
                <h3 className="section-heading" style={{ color: 'var(--primary)' }}>AI Grooming Test</h3>
                <div className="modal-progress-container">
                  <div className="modal-progress-bar" style={{ width: `${(consultantStep / 4) * 100}%` }}></div>
                </div>

                {consultantStep === 1 && (
                  <div>
                    <h4 className="card-title">What is your skin type?</h4>
                    <p className="small-text text-subtext">This helps us pick correct hydration bases.</p>
                    <div className="choice-grid">
                      <div className={`choice-card ${consultantAnswers.skinType === 'oily' ? 'selected' : ''}`} onClick={() => selectOption('skinType', 'oily')}>
                        <div className="choice-icon"><FaTint /></div>
                        <span className="choice-name">Oily</span>
                        <span className="choice-desc">Visible shine, larger pores, prone to blackheads</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.skinType === 'dry' ? 'selected' : ''}`} onClick={() => selectOption('skinType', 'dry')}>
                        <div className="choice-icon"><FaTint style={{ opacity: 0.5 }} /></div>
                        <span className="choice-name">Dry</span>
                        <span className="choice-desc">Tight feeling, flaking, rough skin texture</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.skinType === 'combination' ? 'selected' : ''}`} onClick={() => selectOption('skinType', 'combination')}>
                        <div className="choice-icon"><FaTint /></div>
                        <span className="choice-name">Combination</span>
                        <span className="choice-desc">Oily T-zone (forehead & nose) but dry cheeks</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.skinType === 'normal' ? 'selected' : ''}`} onClick={() => selectOption('skinType', 'normal')}>
                        <div className="choice-icon"><FaCheckCircle /></div>
                        <span className="choice-name">Normal</span>
                        <span className="choice-desc">Balanced moisture, rarely breaks out</span>
                      </div>
                    </div>
                  </div>
                )}

                {consultantStep === 2 && (
                  <div>
                    <h4 className="card-title">Describe your beard style:</h4>
                    <p className="small-text text-subtext">This determines if you need beard softening oils or shaven repair creams.</p>
                    <div className="choice-grid">
                      <div className={`choice-card ${consultantAnswers.beardType === 'full' ? 'selected' : ''}`} onClick={() => selectOption('beardType', 'full')}>
                        <div className="choice-icon"><FaCut /></div>
                        <span className="choice-name">Full Beard</span>
                        <span className="choice-desc">Thick facial hair requiring deep hydration and styling</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.beardType === 'stubble' ? 'selected' : ''}`} onClick={() => selectOption('beardType', 'stubble')}>
                        <div className="choice-icon"><FaCut style={{ transform: 'scale(0.8)' }} /></div>
                        <span className="choice-name">Stubble</span>
                        <span className="choice-desc">Short growth, prone to skin itchiness & dryness</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.beardType === 'patchy' ? 'selected' : ''}`} onClick={() => selectOption('beardType', 'patchy')}>
                        <div className="choice-icon"><FaCut style={{ opacity: 0.5 }} /></div>
                        <span className="choice-name">Patchy Growth</span>
                        <span className="choice-desc">Uneven beard lines, needs follicular conditioning</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.beardType === 'shaven' ? 'selected' : ''}`} onClick={() => selectOption('beardType', 'shaven')}>
                        <div className="choice-icon"><FaCheckCircle /></div>
                        <span className="choice-name">Clean Shaven</span>
                        <span className="choice-desc">Regular shaving, prone to razor burn and cuts</span>
                      </div>
                    </div>
                  </div>
                )}

                {consultantStep === 3 && (
                  <div>
                    <h4 className="card-title">What is your primary skin concern?</h4>
                    <p className="small-text text-subtext">This targets specific active formulations.</p>
                    <div className="choice-grid">
                      <div className={`choice-card ${consultantAnswers.mainConcern === 'acne' ? 'selected' : ''}`} onClick={() => selectOption('mainConcern', 'acne')}>
                        <div className="choice-icon"><FaTint /></div>
                        <span className="choice-name">Acne & Clogged Pores</span>
                        <span className="choice-desc">Breakouts, whiteheads, or visible blackheads</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.mainConcern === 'dryness' ? 'selected' : ''}`} onClick={() => selectOption('mainConcern', 'dryness')}>
                        <div className="choice-icon"><FaTint style={{ opacity: 0.5 }} /></div>
                        <span className="choice-name">Dryness & Flaking</span>
                        <span className="choice-desc">Dehydrated skin, dry patches under beard hair</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.mainConcern === 'razor_burn' ? 'selected' : ''}`} onClick={() => selectOption('mainConcern', 'razor_burn')}>
                        <div className="choice-icon"><FaCut /></div>
                        <span className="choice-name">Razor Irritation</span>
                        <span className="choice-desc">Redness, bumps, or ingrown hairs post-shaving</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.mainConcern === 'aging' ? 'selected' : ''}`} onClick={() => selectOption('mainConcern', 'aging')}>
                        <div className="choice-icon"><FaRegStar /></div>
                        <span className="choice-name">Anti-Aging & Fatigue</span>
                        <span className="choice-desc">Fine lines, under-eye bags, or dull skin tone</span>
                      </div>
                    </div>
                  </div>
                )}

                {consultantStep === 4 && (
                  <div>
                    <h4 className="card-title">What is your daily sun exposure?</h4>
                    <p className="small-text text-subtext">This adjusts protective barrier recommendations.</p>
                    <div className="choice-grid">
                      <div className={`choice-card ${consultantAnswers.sunExposure === 'high' ? 'selected' : ''}`} onClick={() => selectOption('sunExposure', 'high')}>
                        <div className="choice-icon"><FaSun /></div>
                        <span className="choice-name">High (Outdoors)</span>
                        <span className="choice-desc">Spend 3+ hours under direct sun daily</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.sunExposure === 'medium' ? 'selected' : ''}`} onClick={() => selectOption('sunExposure', 'medium')}>
                        <div className="choice-icon"><FaSun style={{ opacity: 0.5 }} /></div>
                        <span className="choice-name">Medium (Commuting)</span>
                        <span className="choice-desc">Moderate exposure during standard commutes</span>
                      </div>
                      <div className={`choice-card ${consultantAnswers.sunExposure === 'low' ? 'selected' : ''}`} onClick={() => selectOption('sunExposure', 'low')}>
                        <div className="choice-icon"><FaMoon /></div>
                        <span className="choice-name">Low (Indoors)</span>
                        <span className="choice-desc">Work in climate-controlled office spaces</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="modal-actions">
                  <button 
                    className="btn btn-secondary" 
                    onClick={handlePrevStep}
                    disabled={consultantStep === 1}
                  >
                    Back
                  </button>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleNextStep}
                    disabled={!isCurrentStepValid()}
                  >
                    {consultantStep === 4 ? 'Analyze & Recommend' : 'Next'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;
