import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaCamera, FaSpinner, FaRegCheckCircle, FaRobot } from 'react-icons/fa';
import './ARScanner.css';

function ARScanner() {
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scanResult, setScanResult] = useState(null);
  const videoRef = useRef(null);

  const startScan = () => {
    setScanning(true);
    setProgress(0);
    setScanResult(null);

    // Try starting camera stream
    navigator.mediaDevices?.getUserMedia({ video: true })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch(err => {
        console.warn("Camera access denied or unavailable, showing animated placeholder mockup.");
      });
  };

  // Simulates scanning progression
  useEffect(() => {
    if (scanning && progress < 100) {
      const timer = setTimeout(() => {
        setProgress(p => p + 5);
      }, 150);
      return () => clearTimeout(timer);
    } else if (scanning && progress === 100) {
      setScanning(false);
      setScanResult({
        sebumIndex: '42% (Balanced)',
        hydrationScore: '68% (Needs Moisture)',
        beardDensity: 'Thick/Coarse',
        recs: [
          { id: 101, name: 'Premium Beard Oil', price: '₹ 499' },
          { id: 103, name: 'Hydrating Face Cream', price: '₹ 399' }
        ]
      });

      // Stop camera stream
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [scanning, progress]);

  return (
    <div className="ar-scanner-page">
      <div className="ar-hero">
        <h2>Dermal AR Scanner</h2>
        <p>Analyze skin dryness, pore levels, and beard parameters in real-time using clinical facial recognition mock overlays.</p>
      </div>

      <div className="container mt-4">
        <div className="ar-scanner-workspace">
          
          {/* Camera Scan Window */}
          <div className="camera-viewport-card">
            {scanning ? (
              <div className="viewport-stream-box scanning">
                <video ref={videoRef} autoPlay playsInline muted className="live-video-element" />
                <div className="face-target-sight"></div>
                <div className="laser-scanning-line"></div>
                
                <div className="scan-progress-box">
                  <div className="progress-fill-bar" style={{ width: `${progress}%` }}></div>
                  <span>Analyzing Pore Ratios: {progress}%</span>
                </div>
              </div>
            ) : scanResult ? (
              <div className="viewport-stream-box success">
                <FaRegCheckCircle size={50} style={{ color: 'var(--success)' }} />
                <h3 className="mt-3">Scan Complete!</h3>
                <p className="small-text text-subtext">Clinical analysis matches successfully compiled below.</p>
                <button className="btn btn-outline mt-3 btn-sm" onClick={startScan}>Retake Scan</button>
              </div>
            ) : (
              <div className="viewport-stream-box idle">
                <FaCamera size={48} style={{ color: '#94a3b8', marginBottom: '16px' }} />
                <h3>No Active Camera Stream</h3>
                <p className="small-text text-subtext" style={{ padding: '0 20px' }}>Click start to activate camera stream and begin facial texture diagnosis.</p>
                <button className="btn btn-primary mt-4" onClick={startScan}>Start Dermal Scan</button>
              </div>
            )}
          </div>

          {/* Diagnosis results sidebar */}
          {scanResult && (
            <div className="ar-diagnose-results">
              <div className="ar-results-card card-item-base">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaRobot style={{ color: 'var(--accent)' }} />
                  <h3 className="card-title" style={{ margin: 0 }}>AI Diagnostics</h3>
                </div>

                <div className="results-specs-list mt-4">
                  <div className="results-spec-row">
                    <span>Sebum Pore Index</span>
                    <strong>{scanResult.sebumIndex}</strong>
                  </div>
                  <div className="results-spec-row">
                    <span>Skin Hydration</span>
                    <strong style={{ color: '#d97706' }}>{scanResult.hydrationScore}</strong>
                  </div>
                  <div className="results-spec-row">
                    <span>Beard Follicle Type</span>
                    <strong>{scanResult.beardDensity}</strong>
                  </div>
                </div>

                <div className="matched-products-box mt-4">
                  <h4 style={{ fontSize: '13.5px', fontWeight: 700, marginBottom: '10px' }}>Matching Formulations:</h4>
                  <div className="matched-prods-list">
                    {scanResult.recs.map(prod => (
                      <div key={prod.id} className="matched-prod-row">
                        <div>
                          <strong>{prod.name}</strong>
                          <p className="small-text text-subtext" style={{ margin: 0 }}>{prod.price}</p>
                        </div>
                        <Link to={`/user/product/${prod.id}`} className="btn btn-outline btn-sm" style={{ width: 'auto', padding: '4px 10px', fontSize: '12px' }}>
                          View Product
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default ARScanner;
