import React from 'react';
import bgImage from './assets/back groud.jpg';

function News() {
  return (
    <div style={{ minHeight: '100vh', minWidth: '100vw', width: '100vw', background: 'linear-gradient(120deg, #fffbe6 80%, #FFD600 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 0' }}>
      <div style={{ maxWidth: '700px', width: '100%', background: '#fff', borderRadius: '18px', boxShadow: '0 4px 32px #FFD600', padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ color: '#FFD600', fontSize: '2.2rem', fontWeight: 900, marginBottom: '1.5rem', textShadow: '0 2px 12px #FFD600' }}>Latest News</h2>
        <div style={{ fontSize: '1.18rem', color: '#222', lineHeight: '1.7', marginBottom: '2rem' }}>
          {/* Example news content, replace with dynamic news if available */}
          <p><strong>August 2025:</strong> Rotexcellent Nigeria Ltd expands LPG distribution network to new regions.</p>
          <p><strong>July 2025:</strong> New fleet of tanker trucks launched for improved logistics.</p>
          <p><strong>June 2025:</strong> Awarded "Best Energy Partner" by Nigerian Energy Association.</p>
        </div>
      </div>
    </div>
  );
}

export default News;
