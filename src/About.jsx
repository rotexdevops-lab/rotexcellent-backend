import './App.css';
import aboutBg from './assets/about us .jpg';

function About() {
  return (
    <div style={{ minHeight: '100vh', minWidth: '100vw', width: '100vw', background: 'linear-gradient(120deg, #fffbe6 80%, #FFD600 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 0' }}>
      <div style={{ maxWidth: '700px', width: '100%', background: '#fff', borderRadius: '18px', boxShadow: '0 4px 32px #FFD600', padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ color: '#FFD600', fontSize: '2.2rem', fontWeight: 900, marginBottom: '1.5rem', textShadow: '0 2px 12px #FFD600' }}>About Rotexcellent Nigeria Ltd</h2>
        <p style={{ fontSize: '1.18rem', color: '#222', lineHeight: '1.7', marginBottom: '2rem' }}>
          Rotexcellent Nigeria Ltd is a registered petroleum and gas company (RC 1109806) operating since 2013. We deliver high-quality petroleum products, LPG, and reliable transportation services to homes, businesses, and industries across Nigeria. Our customer satisfaction and safety standards set us apart as a trusted energy partner.
        </p>
        <div style={{ fontSize: '1.08rem', color: '#333', marginBottom: '1.5rem' }}>
          <strong>Vision:</strong> To be Nigeria's most trusted energy provider.<br />
          <strong>Mission:</strong> Delivering excellence, safety, and reliability in every drop.<br />
          <strong>Values:</strong> Integrity, innovation, customer focus.
        </div>
      </div>
    </div>
  );
}

export default About;
