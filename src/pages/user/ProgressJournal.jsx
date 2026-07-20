import React, { useState } from 'react';
import { FaBook, FaCheckCircle, FaTrash } from 'react-icons/fa';
import './ProgressJournal.css';

function ProgressJournal() {
  const [entries, setEntries] = useState([
    { id: 1, date: 'July 15, 2026', note: 'Started using Premium Beard Oil. Beard feels slightly softer, less itching.', score: 5 },
    { id: 2, date: 'July 18, 2026', note: 'Added Charcoal Face Wash. Skin feels extremely fresh and clear, dry spots are gone.', score: 7 },
    { id: 3, date: 'July 20, 2026', note: 'Face cream lock completed. Skin hydration levels are excellent throughout the day.', score: 9 }
  ]);

  const [note, setNote] = useState('');
  const [score, setScore] = useState(8);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.trim()) return;

    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      note: note,
      score: Number(score)
    };

    setEntries([newEntry, ...entries]);
    setNote('');
    setScore(8);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = (id) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  return (
    <div className="journal-page">
      <div className="journal-hero">
        <h2>Skincare Progress Journal</h2>
        <p>Log daily skin notes, track hydration levels, and view your progress chart over time.</p>
      </div>

      <div className="container mt-4">
        <div className="journal-grid">
          
          {/* Form Col */}
          <div className="journal-form-block">
            <div className="journal-card card-item-base">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <FaBook style={{ color: 'var(--accent)' }} />
                <h3 className="card-title" style={{ margin: 0 }}>Add Journal Entry</h3>
              </div>

              {saved && (
                <div className="journal-success-alert mb-3">
                  <FaCheckCircle style={{ marginRight: '6px' }} /> Entry added to progress log!
                </div>
              )}

              <form onSubmit={handleSubmit} className="journal-form">
                <div className="form-group-journal">
                  <label>Daily Hydration Index (1 - 10)</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    value={score} 
                    onChange={(e) => setScore(e.target.value)}
                  />
                  <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '15px' }}>{score} / 10</div>
                </div>

                <div className="form-group-journal mt-3">
                  <label>Observations & Notes</label>
                  <textarea 
                    rows="4" 
                    placeholder="Describe how your beard or skin feels today..." 
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary mt-3" style={{ width: '100%' }}>
                  Log Daily Entry
                </button>
              </form>
            </div>
          </div>

          {/* Chart & History Col */}
          <div className="journal-history-block">
            
            {/* Visual hydration trend chart (SVG representation) */}
            <div className="journal-card card-item-base">
              <h3 className="card-title" style={{ fontSize: '15px', marginBottom: '16px' }}>Hydration Index Trend</h3>
              <div className="trend-svg-container">
                <svg viewBox="0 0 300 100" className="trend-svg-line">
                  {/* Mock grid lines */}
                  <line x1="0" y1="20" x2="300" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="50" x2="300" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="0" y1="80" x2="300" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                  
                  {/* Draw graph points and paths */}
                  <polyline
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="3"
                    points={entries.map((e, idx) => {
                      const x = (idx * (300 / Math.max(entries.length - 1, 1)));
                      const y = 100 - (e.score * 8); // scale 1-10 to SVG height
                      return `${x},${y}`;
                    }).join(' ')}
                  />
                </svg>
              </div>
            </div>

            {/* Logs List */}
            <div className="journal-logs-list mt-4">
              <h3 className="section-title">Past Entries ({entries.length})</h3>
              <div className="journal-entries-container mt-3">
                {entries.map(e => (
                  <div key={e.id} className="journal-entry-row card-item-base mt-2">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="entry-date">{e.date}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span className="entry-score-badge">Index: {e.score}/10</span>
                        <button className="action-btn-faq" onClick={() => handleDelete(e.id)} style={{ color: 'var(--error)' }}>
                          <FaTrash size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="small-text text-subtext mt-2" style={{ margin: 0 }}>"{e.note}"</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ProgressJournal;
