import React from 'react';

function Locations() {
  return (
    <div style={{ minHeight: '100vh', minWidth: '100vw', width: '100vw', background: 'linear-gradient(120deg, #fffbe6 80%, #FFD600 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 0' }}>
      <div style={{ maxWidth: '900px', width: '100%', background: '#fff', borderRadius: '18px', boxShadow: '0 4px 32px #FFD600', padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ color: '#FFD600', fontSize: '2.2rem', fontWeight: 900, marginBottom: '2rem', textShadow: '0 2px 12px #FFD600' }}>Our Locations</h2>
        <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '320px', background: '#fffbe6', borderRadius: '14px', boxShadow: '0 2px 12px #FFD600', padding: '1.5rem', marginBottom: '2rem' }}>
            <h3 style={{ color: '#FFD600', fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem' }}>Benin City</h3>
            <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=5.597%2C6.338%2C5.617%2C6.358&amp;layer=mapnik" style={{ width: '100%', height: '220px', borderRadius: '10px', border: '2px solid #FFD600', boxShadow: '0 2px 8px #FFD600' }} title="Benin City Map"></iframe>
          </div>
          <div style={{ flex: 1, minWidth: '320px', background: '#fffbe6', borderRadius: '14px', boxShadow: '0 2px 12px #FFD600', padding: '1.5rem', marginBottom: '2rem' }}>
            <h3 style={{ color: '#FFD600', fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem' }}>Lagos</h3>
            <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=3.371%2C6.524%2C3.391%2C6.544&amp;layer=mapnik" style={{ width: '100%', height: '220px', borderRadius: '10px', border: '2px solid #FFD600', boxShadow: '0 2px 8px #FFD600' }} title="Lagos Map"></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Locations;
