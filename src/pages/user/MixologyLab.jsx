import React, { useState, useMemo } from 'react';
import { FaFlask, FaCheckCircle, FaTrash } from 'react-icons/fa';
import useCart from '../../hooks/useCart';
import './MixologyLab.css';

function MixologyLab() {
  const { addToCart } = useCart();
  const [blendName, setBlendName] = useState('');
  
  // Carrier Oils (percentages)
  const [argan, setArgan] = useState(40);
  const [jojoba, setJojoba] = useState(30);
  const [almond, setAlmond] = useState(30);

  // Fragrances (drops)
  const [cedarwood, setCedarwood] = useState(5);
  const [oud, setOud] = useState(5);
  const [citrus, setCitrus] = useState(5);

  const [added, setAdded] = useState(false);

  // Adjust carrier ratios dynamically to sum to 100%
  const handleCarrierChange = (type, val) => {
    const value = Number(val);
    if (type === 'argan') {
      setArgan(value);
      const remaining = 100 - value;
      const ratio = jojoba + almond === 0 ? 0.5 : jojoba / (jojoba + almond);
      setJojoba(Math.round(remaining * ratio));
      setAlmond(Math.round(remaining * (1 - ratio)));
    } else if (type === 'jojoba') {
      setJojoba(value);
      const remaining = 100 - value;
      const ratio = argan + almond === 0 ? 0.5 : argan / (gan + almond);
      setArgan(Math.round(remaining * ratio));
      setAlmond(Math.round(remaining * (1 - ratio)));
    } else {
      setAlmond(value);
      const remaining = 100 - value;
      const ratio = argan + jojoba === 0 ? 0.5 : argan / (argan + jojoba);
      setArgan(Math.round(remaining * ratio));
      setJojoba(Math.round(remaining * (1 - ratio)));
    }
  };

  // Compute pricing
  const totalPrice = useMemo(() => {
    const base = 399; // Base bottle and packaging
    const scentCost = (cedarwood + oud + citrus) * 5; // ₹5 per drop
    return base + scentCost;
  }, [cedarwood, oud, citrus]);

  // Compute live fluid color based on carrier oil ratios
  const fluidColor = useMemo(() => {
    // Jojoba: pale yellow (240, 230, 140)
    // Argan: deep amber (218, 145, 0)
    // Almond: near clear (255, 250, 240)
    const r = Math.round((argan * 218 + jojoba * 240 + almond * 255) / 100);
    const g = Math.round((argan * 145 + jojoba * 230 + almond * 250) / 100);
    const b = Math.round((argan * 0 + jojoba * 140 + almond * 240) / 100);
    return `rgba(${r}, ${g}, ${b}, 0.8)`;
  }, [argan, jojoba, almond]);

  const handleAddBlend = () => {
    const customProduct = {
      name: `Custom Formula: ${blendName || 'My Bespoke Blend'}`,
      price: totalPrice,
      image: 'https://images.unsplash.com/photo-1608248593842-8021f11c505f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    };

    const details = {
      carrierRatios: { argan, jojoba, almond },
      scentsDrops: { cedarwood, oud, citrus },
      fluidColor
    };

    addToCart(customProduct, 1, {
      isHamper: true, // Treat as unique item to bypass standard merger
      hamperDetails: {
        packaging: 'Glass Dropper Bottle',
        ribbon: 'None',
        engraving: blendName || 'My Bespoke Blend',
        recipient: 'Self',
        message: `Argan: ${argan}%, Jojoba: ${jojoba}%, Almond: ${almond}% | Cedar: ${cedarwood}d, Oud: ${oud}d, Citrus: ${citrus}d`,
        items: [{ name: 'Custom Mix Formulation', price: totalPrice }]
      }
    });

    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setBlendName('');
    }, 3000);
  };

  return (
    <div className="mixology-page">
      <div className="mixology-hero">
        <h2>Dermal Mixology Lab</h2>
        <p>Formulate your own organic beard oil or serum. Slide ratios and watch the bottle fluid transform.</p>
      </div>

      <div className="container mt-4">
        <div className="mixology-grid">
          {/* Controls Column */}
          <div className="mixology-controls">
            
            {/* Blend Identity */}
            <div className="mixology-card">
              <h3 className="section-title">1. Name Your Formulation</h3>
              <div className="form-group-mixology mt-3">
                <input 
                  type="text" 
                  maxLength="20"
                  placeholder="e.g. Cedarwood Gold"
                  value={blendName}
                  onChange={(e) => setBlendName(e.target.value)}
                />
              </div>
            </div>

            {/* Carrier Oils */}
            <div className="mixology-card mt-4">
              <h3 className="section-title">2. Carrier Oil Ratios (Total: 100%)</h3>
              
              <div className="slider-group mt-3">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label>Organic Argan Oil</label>
                  <strong>{argan}%</strong>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="80" 
                  value={argan} 
                  onChange={(e) => handleCarrierChange('argan', e.target.value)}
                />
              </div>

              <div className="slider-group mt-3">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label>Golden Jojoba Oil</label>
                  <strong>{jojoba}%</strong>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="80" 
                  value={jojoba} 
                  onChange={(e) => handleCarrierChange('jojoba', e.target.value)}
                />
              </div>

              <div className="slider-group mt-3">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label>Sweet Almond Oil</label>
                  <strong>{almond}%</strong>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="80" 
                  value={almond} 
                  onChange={(e) => handleCarrierChange('almond', e.target.value)}
                />
              </div>
            </div>

            {/* Scent Drops */}
            <div className="mixology-card mt-4">
              <h3 className="section-title">3. Fragrance Essential Oils (Drops)</h3>
              
              <div className="slider-group mt-3">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label>Texas Cedarwood</label>
                  <strong>{cedarwood} Drops</strong>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="15" 
                  value={cedarwood} 
                  onChange={(e) => setCedarwood(Number(e.target.value))}
                />
              </div>

              <div className="slider-group mt-3">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label>Luxury Oud Wood</label>
                  <strong>{oud} Drops</strong>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="15" 
                  value={oud} 
                  onChange={(e) => setOud(Number(e.target.value))}
                />
              </div>

              <div className="slider-group mt-3">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label>Mediterranean Citrus</label>
                  <strong>{citrus} Drops</strong>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="15" 
                  value={citrus} 
                  onChange={(e) => setCitrus(Number(e.target.value))}
                />
              </div>
            </div>

          </div>

          {/* Interactive Preview Column */}
          <div className="mixology-preview">
            <div className="sticky-preview-mix">
              <div className="mix-bottle-card">
                <h4 className="preview-lbl">Dynamic Blend Mockup</h4>
                
                <div className="dropper-bottle">
                  <div className="dropper-cap"></div>
                  <div className="dropper-collar"></div>
                  <div className="dropper-neck"></div>
                  <div className="dropper-body">
                    {/* Dynamic fluid coloring */}
                    <div className="dropper-fluid" style={{ backgroundColor: fluidColor, height: '110px' }}></div>
                    <div className="dropper-label">
                      <FaFlask size={14} style={{ color: '#fff', marginBottom: '4px' }} />
                      <h5 style={{ fontSize: '9px', textTransform: 'uppercase', color: '#cbd5e1' }}>Bespoke Dropper</h5>
                      <p className="mix-label-name">{blendName || 'My Custom Blend'}</p>
                      <span style={{ fontSize: '7px', color: '#94a3b8' }}>UrbanGroom Lab</span>
                    </div>
                  </div>
                </div>

                <div className="mix-totals mt-4">
                  {added ? (
                    <div className="mix-success">
                      <FaCheckCircle size={20} />
                      <div>
                        <strong>Custom Blend Added!</strong>
                        <p className="small-text" style={{ margin: 0 }}>Checkout inside your shopping cart.</p>
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span className="small-text text-subtext">Estimated Unit Cost</span>
                        <h3 style={{ fontSize: '22px', fontWeight: 700 }}>₹ {totalPrice}</h3>
                      </div>
                      <button className="btn btn-primary" onClick={handleAddBlend}>
                        Add Formulation
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default MixologyLab;
