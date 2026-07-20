import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaGift, FaCheck, FaInfoCircle, FaHeart, FaChevronRight } from 'react-icons/fa';
import useCart from '../../hooks/useCart';
import './GiftStudio.css';

function GiftStudio() {
  const { addToCart } = useCart();

  // Hamper Builder States
  const [selectedPackaging, setSelectedPackaging] = useState('box'); // cloth | box | basket
  const [selectedRibbon, setSelectedRibbon] = useState('Gold'); // Gold | Black | Crimson | Forest Green
  const [engravingName, setEngravingName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [cardMessage, setCardMessage] = useState('');
  const [selectedProducts, setSelectedProducts] = useState([101]); // default starts with Beard Oil
  const [added, setAdded] = useState(false);

  // Available packaging options
  const packagingOptions = {
    cloth: { name: 'Eco-Friendly Canvas Wrap', price: 99, desc: 'Sustainable canvas wrap bound by rustic jute threads.' },
    box: { name: 'Premium Engraved Wooden Box', price: 249, desc: 'Luxury timber storage box with custom name laser engraving.' },
    basket: { name: 'Hand-Woven Willow Basket', price: 199, desc: 'Classic woven country-style basket nested in pine shavings.' }
  };

  // Products available to pack
  const catalogProducts = useMemo(() => [
    { id: 101, name: 'Premium Beard Oil', price: 499, category: 'Beard Care' },
    { id: 102, name: 'Charcoal Face Wash', price: 299, category: 'Skincare' },
    { id: 103, name: 'Hydrating Face Cream', price: 399, category: 'Skincare' },
    { id: 201, name: 'Signature Cologne', price: 1299, category: 'Fragrance' },
    { id: 203, name: 'Beard Balm', price: 249, category: 'Beard Care' }
  ], []);

  // Ribbon options
  const ribbons = ['Gold', 'Black', 'Crimson', 'Forest Green'];

  // Toggle products inside hamper
  const toggleProduct = (productId) => {
    if (selectedProducts.includes(productId)) {
      if (selectedProducts.length === 1) {
        alert("A gift hamper must contain at least 1 grooming product!");
        return;
      }
      setSelectedProducts(selectedProducts.filter(id => id !== productId));
    } else {
      setSelectedProducts([...selectedProducts, productId]);
    }
  };

  // Compute pricing totals
  const totalPricing = useMemo(() => {
    const basePrice = packagingOptions[selectedPackaging].price;
    const productsSum = selectedProducts.reduce((sum, pid) => {
      const prod = catalogProducts.find(p => p.id === pid);
      return sum + (prod ? prod.price : 0);
    }, 0);
    return basePrice + productsSum;
  }, [selectedPackaging, selectedProducts, catalogProducts]);

  const handleAddHamper = () => {
    const packedItems = selectedProducts.map(pid => {
      const prod = catalogProducts.find(p => p.id === pid);
      return { name: prod.name, price: prod.price };
    });

    const hamperProduct = {
      name: `Custom Grooming Gift Hamper (${packagingOptions[selectedPackaging].name})`,
      price: totalPricing,
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    };

    const details = {
      packaging: packagingOptions[selectedPackaging].name,
      ribbon: selectedRibbon,
      engraving: engravingName || 'None Requested',
      recipient: recipientName || 'Grooming Connoisseur',
      message: cardMessage || 'Enjoy this bespoke grooming collection!',
      items: packedItems
    };

    addToCart(hamperProduct, 1, {
      isHamper: true,
      hamperDetails: details
    });

    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      // Reset details
      setEngravingName('');
      setRecipientName('');
      setCardMessage('');
    }, 3000);
  };

  return (
    <div className="gift-studio-page">
      <div className="gift-studio-hero">
        <h2>Grooming Gift Studio</h2>
        <p>Design a bespoke luxury gift package with customized engraving bottle labels and message cards.</p>
      </div>

      <div className="container mt-4">
        <div className="gift-studio-grid">
          {/* Builder Controls */}
          <div className="gift-builder-controls">
            {/* Step 1: Packaging Base */}
            <div className="builder-section-card">
              <span className="step-badge">Step 1</span>
              <h3 className="section-title mt-2">Choose Luxury Packaging</h3>
              <div className="packaging-options-flex mt-3">
                {Object.entries(packagingOptions).map(([key, opt]) => (
                  <button 
                    key={key}
                    type="button"
                    className={`pkg-select-card ${selectedPackaging === key ? 'active' : ''}`}
                    onClick={() => setSelectedPackaging(key)}
                  >
                    <strong>{opt.name}</strong>
                    <span className="price-tag">+ ₹ {opt.price}</span>
                    <p className="small-text desc">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select ribbon */}
            <div className="builder-section-card mt-4">
              <span className="step-badge">Step 2</span>
              <h3 className="section-title mt-2">Select Satin Ribbon Color</h3>
              <div className="ribbons-flex mt-3">
                {ribbons.map(color => (
                  <button 
                    key={color}
                    type="button"
                    className={`ribbon-color-btn ribbon-${color.toLowerCase().replace(' ', '')} ${selectedRibbon === color ? 'active' : ''}`}
                    onClick={() => setSelectedRibbon(color)}
                    title={`${color} Satin Ribbon`}
                  >
                    {selectedRibbon === color && <FaCheck size={10} color={color === 'Gold' ? '#000' : '#fff'} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Engraving Details */}
            <div className="builder-section-card mt-4">
              <span className="step-badge">Step 3</span>
              <h3 className="section-title mt-2">Custom Bottle Engraving</h3>
              <p className="small-text text-subtext">Type a name or message to be laser-engraved on the cologne or beard oil bottle label.</p>
              <div className="form-group-gift mt-3">
                <input 
                  type="text" 
                  maxLength="20"
                  placeholder="e.g. For Dad, Happy Birthday"
                  value={engravingName}
                  onChange={(e) => setEngravingName(e.target.value)}
                />
              </div>
            </div>

            {/* Step 4: Choose Items to Pack */}
            <div className="builder-section-card mt-4">
              <span className="step-badge">Step 4</span>
              <h3 className="section-title mt-2">Add Grooming Products</h3>
              <p className="small-text text-subtext">Select which organic formulations to place inside the luxury box.</p>
              <div className="gift-products-grid mt-3">
                {catalogProducts.map(prod => (
                  <label key={prod.id} className={`gift-product-selector-card ${selectedProducts.includes(prod.id) ? 'selected' : ''}`}>
                    <input 
                      type="checkbox"
                      checked={selectedProducts.includes(prod.id)}
                      onChange={() => toggleProduct(prod.id)}
                    />
                    <div>
                      <strong>{prod.name}</strong>
                      <span className="small-text text-subtext" style={{ display: 'block' }}>{prod.category}</span>
                      <strong style={{ fontSize: '13px', display: 'block', marginTop: '4px' }}>₹ {prod.price}</strong>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 5: Handwriting Gift Card */}
            <div className="builder-section-card mt-4">
              <span className="step-badge">Step 5</span>
              <h3 className="section-title mt-2">Personalized Note Card</h3>
              <div className="form-group-gift mt-3">
                <label className="small-text font-bold">Recipient Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Robert Smith" 
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  style={{ marginBottom: '12px' }}
                />

                <label className="small-text font-bold">Your Custom Message</label>
                <textarea 
                  rows="3"
                  placeholder="Type your birthday wishes or custom note..."
                  value={cardMessage}
                  onChange={(e) => setCardMessage(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Builder Real-time Previews */}
          <div className="gift-builder-previews">
            <div className="sticky-preview-wrapper">
              
              {/* Bottle Engraving Preview */}
              <div className="preview-card-gift engraving-preview">
                <h4 className="preview-lbl">Live Engraving Preview</h4>
                <div className="bottle-mockup-frame">
                  <div className="bottle-nozzle"></div>
                  <div className="bottle-neck"></div>
                  <div className="bottle-body">
                    <div className="bottle-label">
                      <h5>Signature Cologne</h5>
                      <p className="engraving-text-serif">
                        {engravingName ? `"${engravingName}"` : '"Your Name Here"'}
                      </p>
                      <span className="bottle-label-bottom">UrbanGroom Premium</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Handwriting Gift Card Preview */}
              <div className="preview-card-gift card-preview mt-4">
                <h4 className="preview-lbl">Gift Card Note Preview</h4>
                <div className="card-mockup-paper">
                  <h5 className="recipient-script">Dear {recipientName || 'Grooming Connoisseur'},</h5>
                  <p className="message-script">{cardMessage || 'Enjoy this customized grooming collection of premium organic formulations. Happy styling!'}</p>
                  <span className="brand-watermark">UrbanGroom Studio</span>
                </div>
              </div>

              {/* Pricing Totals Box */}
              <div className="pricing-box-gift mt-4">
                {added ? (
                  <div className="gift-success-banner">
                    <FaCheck size={20} />
                    <div>
                      <strong>Bespoke Gift Hamper Added!</strong>
                      <p className="small-text" style={{ margin: 0 }}>Open your Cart to complete checkout.</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span className="small-text text-subtext" style={{ textTransform: 'uppercase' }}>Bespoke Package Total</span>
                        <h3 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text)' }}>₹ {totalPricing}</h3>
                      </div>
                      <button className="btn btn-primary" onClick={handleAddHamper}>
                        Add Hamper to Cart
                      </button>
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GiftStudio;
