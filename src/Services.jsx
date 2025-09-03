import React from 'react';
import petroleumImg1 from './assets/services/Petroleum Product .jpg';
import petroleumImg2 from './assets/services/petroleum product.jpg';
import gasStationImg from './assets/services/gas station.jpg';
import gasPumpImg from './assets/services/gaspump.jpg';
import tankerImg1 from './assets/services/tank packed.jpg';
import tankerImg2 from './assets/services/Transportation .jpg';
import consultingImg from './assets/services/Energy Consulting & Advisory.jpg';
import supportImg from './assets/services/support page.jpg';
import './Services.css';

function Services() {
  const imageStyle = { width: '90%', height: '140px', objectFit: 'cover', borderRadius: '14px', display: 'block', margin: '0.5rem auto', boxShadow: '0 4px 16px #FFD600' };
  return (
    <div style={{ minHeight: '100vh', minWidth: '100vw', width: '100vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(120deg, #fffbe6 80%, #FFD600 100%)', overflowX: 'hidden', padding: '3rem 0' }}>
      <div style={{ maxWidth: '1200px', width: '100%', padding: '2.5rem', background: '#fff', borderRadius: '18px', boxShadow: '0 4px 32px #FFD600', margin: '2rem 0' }}>
        <h2 style={{ color: '#FFD600', fontSize: '2.2rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 900, textShadow: '0 2px 12px #FFD600' }}>Our Services</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5rem', justifyContent: 'center' }}>
          <div style={{ width: '240px', textAlign: 'center', background: '#fffbe6', borderRadius: '16px', boxShadow: '0 4px 16px #FFD600', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'box-shadow 0.2s' }}>
            <img src={petroleumImg1} alt="Petroleum Product 1" className="service-flash" style={imageStyle} />
            <img src={petroleumImg2} alt="Petroleum Product 2" className="service-flash" style={imageStyle} />
            <div style={{ marginTop: '1rem', fontWeight: 700, color: '#FFD600', fontSize: '1.18rem' }}>Petroleum Product Supply & Distribution</div>
            <div style={{ fontSize: '1rem', color: '#222', lineHeight: '1.5' }}>Diesel, petrol, kerosene, and lubricants for all sectors.</div>
          </div>
          <div style={{ width: '240px', textAlign: 'center', background: '#fffbe6', borderRadius: '16px', boxShadow: '0 4px 16px #FFD600', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'box-shadow 0.2s' }}>
            <img src={gasStationImg} alt="Gas Station" className="service-flash" style={imageStyle} />
            <img src={gasPumpImg} alt="Gas Pump" className="service-flash" style={imageStyle} />
            <div style={{ marginTop: '1rem', fontWeight: 700, color: '#FFD600', fontSize: '1.18rem' }}>Gas Energy Solutions</div>
            <div style={{ fontSize: '1rem', color: '#222', lineHeight: '1.5' }}>LPG supply, installation, and maintenance for homes, industries, and commercial clients.</div>
          </div>
          <div style={{ width: '240px', textAlign: 'center', background: '#fffbe6', borderRadius: '16px', boxShadow: '0 4px 16px #FFD600', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'box-shadow 0.2s' }}>
            <img src={tankerImg1} alt="Tank Packed" className="service-flash" style={imageStyle} />
            <img src={tankerImg2} alt="Transportation" className="service-flash" style={imageStyle} />
            <div style={{ marginTop: '1rem', fontWeight: 700, color: '#FFD600', fontSize: '1.18rem' }}>Transportation & Logistics</div>
            <div style={{ fontSize: '1rem', color: '#222', lineHeight: '1.5' }}>Fleet of tanker trucks for safe, timely delivery nationwide.</div>
          </div>
          <div style={{ width: '240px', textAlign: 'center', background: '#fffbe6', borderRadius: '16px', boxShadow: '0 4px 16px #FFD600', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'box-shadow 0.2s' }}>
            <img src={consultingImg} alt="Energy Consulting & Advisory" className="service-flash" style={imageStyle} />
            <div style={{ marginTop: '1rem', fontWeight: 700, color: '#FFD600', fontSize: '1.18rem' }}>Energy Consulting & Advisory</div>
            <div style={{ fontSize: '1rem', color: '#222', lineHeight: '1.5' }}>Expert advice on energy management and regulatory compliance.</div>
          </div>
          <div style={{ width: '240px', textAlign: 'center', background: '#fffbe6', borderRadius: '16px', boxShadow: '0 4px 16px #FFD600', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'box-shadow 0.2s' }}>
            <img src={supportImg} alt="Support Services" className="service-flash" style={imageStyle} />
            <div style={{ marginTop: '1rem', fontWeight: 700, color: '#FFD600', fontSize: '1.18rem' }}>Support Services</div>
            <div style={{ fontSize: '1rem', color: '#222', lineHeight: '1.5' }}>Technical support, equipment leasing, and emergency response.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
