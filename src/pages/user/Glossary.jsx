import React, { useState } from 'react';
import { FaShieldAlt, FaInfoCircle, FaSearch } from 'react-icons/fa';
import './Glossary.css';

function Glossary() {
  const [searchTerm, setSearchTerm] = useState('');

  const ingredientsList = [
    { name: 'Salicylic Acid', type: 'Beta Hydroxy Acid (BHA)', safety: 'Excellent (Dermal Grade)', benefit: 'Exfoliates interior pore linings to clear acne breakouts and regulate sebum flows.', products: 'Charcoal Face Wash, Exfoliating Scrub' },
    { name: 'Niacinamide', type: 'Vitamin B3', safety: 'Excellent (Dermal Grade)', benefit: 'Reduces redness, strengthens skin lipid barriers, and minimizes pore diameters.', products: 'Hydrating Face Cream' },
    { name: 'Golden Jojoba Oil', type: 'Natural Plant Lipid', safety: '100% Organic certified', benefit: 'Closely mimics human skin sebum parameters to hydrate facial hair without clogging pores.', products: 'Premium Beard Oil, Beard Balm' },
    { name: 'Activated Charcoal', type: 'Pore Cleanser', safety: '100% Organic certified', benefit: 'Acts like a microscopic magnet pulling toxins, dust, and excess lipids out of pores.', products: 'Charcoal Face Wash' },
    { name: 'Shea Butter', type: 'Natural Lipid Emollient', safety: '100% Organic certified', benefit: 'Provides intense barrier protection and deep cellular fatty acid hydration.', products: 'Hydrating Face Cream, Beard Balm' }
  ];

  const filtered = ingredientsList.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.benefit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glossary-page">
      <div className="glossary-hero">
        <h2>Active Ingredients Glossary</h2>
        <p>Alphabetical clinical directory of active organic compounds, safety indexes, and formulation benefits.</p>
      </div>

      <div className="container mt-4">
        {/* Search */}
        <div className="search-bar-wrapper mb-4" style={{ maxWidth: '400px', margin: '0 auto 24px auto', position: 'relative' }}>
          <FaSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input 
            type="text" 
            placeholder="Search active compounds..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '10px 10px 10px 36px', borderRadius: '8px', border: '1px solid var(--border)', outline: 'none' }}
          />
        </div>

        <div className="glossary-grid-layout">
          {filtered.map((item, idx) => (
            <div key={idx} className="glossary-card card-item-base">
              <div className="glossary-header-row">
                <h3 className="glossary-title">{item.name}</h3>
                <span className="glossary-type-badge">{item.type}</span>
              </div>

              <div className="safety-index-row mt-3">
                <FaShieldAlt style={{ color: 'var(--success)', marginRight: '6px' }} />
                <span>Safety Rating: <strong>{item.safety}</strong></span>
              </div>

              <p className="glossary-benefit-text mt-3">
                <FaInfoCircle style={{ color: 'var(--accent)', marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }} />
                {item.benefit}
              </p>

              <div className="glossary-matched-prods mt-4">
                <span>Found in Formulations:</span>
                <p><strong>{item.products}</strong></p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="small-text text-subtext" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px' }}>No active ingredients found matching your search term.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Glossary;
