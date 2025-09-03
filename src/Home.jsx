import Testimonials from './Testimonials';
import { useEffect, useRef } from 'react';
import contactImg from './assets/contactus.jpg';
import gasImage from './assets/rotex gas pumps.jpg';
import tankerImage from './assets/are-tanker-trucks-.jpg';
import petroleumImage from './assets/petroleum product.jpeg';
import { Link } from 'react-router-dom';

// Flash effect CSS
const flashStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  pointerEvents: 'none',
  zIndex: 999,
  background: 'linear-gradient(120deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0.15) 100%)',
  animation: 'flashMove 2.5s linear infinite',
};

const styleSheet = document.createElement('style');
styleSheet.innerHTML = `@keyframes flashMove {
  0% { transform: translateX(-100vw); opacity: 0.2; }
  20% { opacity: 0.5; }
  50% { transform: translateX(100vw); opacity: 0.7; }
  80% { opacity: 0.5; }
  100% { transform: translateX(-100vw); opacity: 0.2; }
}`;
document.head.appendChild(styleSheet);

function Home() {
  const pageRef = useRef(null);
  useEffect(() => {
    if (pageRef.current) {
      pageRef.current.style.opacity = 0;
      pageRef.current.style.transform = 'translateY(40px)';
      setTimeout(() => {
        pageRef.current.style.transition = 'opacity 0.8s cubic-bezier(.4,0,.2,1), transform 0.8s cubic-bezier(.4,0,.2,1)';
        pageRef.current.style.opacity = 1;
        pageRef.current.style.transform = 'translateY(0)';
      }, 100);
    }
  }, []);
  return (
    <>
      <div style={flashStyle}></div>
      <div ref={pageRef} style={{ fontFamily: 'Segoe UI, Arial, sans-serif', background: '#fffbe6', minHeight: '100vh', minWidth: '100vw', width: '100vw', position: 'relative', overflowX: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0, transform: 'translateY(40px)' }}>
        {/* Zoho Mail Login Button - Top Right */}
        <div style={{ position: 'absolute', top: '1.5rem', right: '2rem', zIndex: 10 }}>
          <a href="https://mail.zoho.com" target="_blank" rel="noopener noreferrer" style={{ padding: '0.6rem 1.2rem', background: '#FFD600', color: '#222', border: 'none', borderRadius: '4px', fontWeight: 600, textDecoration: 'none', cursor: 'pointer', boxShadow: '0 2px 12px #FFD600' }}>Login</a>
        </div>
        {/* Hero Banner - World Class Design */}
        <div style={{ width: '100%', minHeight: '420px', background: 'linear-gradient(90deg, #FFD600 60%, #222 100%)', color: '#222', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}>
          <div style={{ width: '100%', maxWidth: '700px', textAlign: 'center', zIndex: 2, margin: '0 auto', padding: '3rem 1rem 2rem 1rem' }}>
            <h1 style={{ fontSize: '3.2rem', fontWeight: 900, marginBottom: '0.5rem', letterSpacing: '2px', color: '#222', textShadow: '0 2px 12px #FFD600' }}>Rotexcellent Nigeria Ltd</h1>
            <h2 style={{ fontSize: '1.7rem', fontWeight: 700, marginBottom: '2rem', color: '#333', letterSpacing: '1px', textShadow: '0 2px 8px #FFD600' }}>Your Trusted Petroleum & Gas Station</h2>
            <nav style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', marginBottom: '2rem' }}>
              <Link to="/" style={{ color: '#222', fontWeight: 600, fontSize: '1.2rem', textDecoration: 'none', padding: '0.5rem 1.2rem', borderRadius: '6px', background: '#fffbe6', boxShadow: '0 2px 12px #FFD600', transition: 'background 0.2s' }}>Home</Link>
              <Link to="/about" style={{ color: '#222', fontWeight: 600, fontSize: '1.2rem', textDecoration: 'none', padding: '0.5rem 1.2rem', borderRadius: '6px', background: '#fffbe6', boxShadow: '0 2px 12px #FFD600', transition: 'background 0.2s' }}>About</Link>
            </nav>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', zIndex: 2, marginBottom: '2rem' }}>
            <img src={petroleumImage} alt="Petroleum" style={{ width: '180px', height: '120px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 4px 16px #FFD600', transition: 'transform 0.4s', transform: 'scale(1.08)' }} />
            <img src={gasImage} alt="Gas Services" style={{ width: '180px', height: '120px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 4px 16px #FFD600', transition: 'transform 0.4s', transform: 'scale(1.08)' }} />
            <img src={tankerImage} alt="Transportation" style={{ width: '180px', height: '120px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 4px 16px #FFD600', transition: 'transform 0.4s', transform: 'scale(1.08)' }} />
          </div>
          {/* Animated Overlay */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1, background: 'linear-gradient(120deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0.08) 100%)', animation: 'flashMove 2.5s linear infinite' }}></div>
        </div>
        {/* Main Content - Premium Card Layout */}
        <div style={{ width: '100%', maxWidth: '1200px', padding: '2rem 2vw', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
          {/* About Section */}
          <section style={{ background: 'linear-gradient(120deg, #fffbe6 80%, #FFD600 100%)', borderRadius: '16px', boxShadow: '0 4px 24px #FFD600', padding: '2.5rem', gridColumn: '1 / span 2', marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#FFD600', fontSize: '1.6rem', marginBottom: '1rem', fontWeight: 800 }}>About Us</h3>
            <p style={{ fontSize: '1.12rem', color: '#222', lineHeight: '1.7' }}>
              Rotexcellent Nigeria Ltd is a registered petroleum and gas company (RC 1109806) operating since 2013. We deliver high-quality petroleum products, LPG, and reliable transportation services to homes, businesses, and industries across Nigeria. Our customer satisfaction and safety standards set us apart as a trusted energy partner.
            </p>
          </section>
          {/* Services Section - Grid */}
          <section style={{ background: 'linear-gradient(120deg, #fffbe6 80%, #FFD600 100%)', borderRadius: '16px', boxShadow: '0 4px 24px #FFD600', padding: '2.5rem', gridColumn: '1 / span 2', marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#FFD600', fontSize: '1.6rem', marginBottom: '1.5rem', fontWeight: 800 }}>Our Services</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', justifyItems: 'center' }}>
              <div style={{ background: '#222', borderRadius: '14px', boxShadow: '0 4px 16px #FFD600', padding: '2rem', width: '100%', textAlign: 'center', transition: 'box-shadow 0.2s' }}>
                <img src={petroleumImage} alt="Petroleum" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1rem', boxShadow: '0 2px 12px #FFD600' }} />
                <h4 style={{ color: '#FFD600', marginBottom: '0.5rem', fontWeight: 700 }}>Petroleum Product Supply</h4>
                <p style={{ fontSize: '1.08rem', color: '#fffbe6', lineHeight: '1.5' }}>Diesel, petrol, kerosene, and lubricants supply and distribution for all sectors.</p>
              </div>
              <div style={{ background: '#222', borderRadius: '14px', boxShadow: '0 4px 16px #FFD600', padding: '2rem', width: '100%', textAlign: 'center', transition: 'box-shadow 0.2s' }}>
                <img src={gasImage} alt="Gas Services" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1rem', boxShadow: '0 2px 12px #FFD600' }} />
                <h4 style={{ color: '#FFD600', marginBottom: '0.5rem', fontWeight: 700 }}>Gas Energy Solutions</h4>
                <p style={{ fontSize: '1.08rem', color: '#fffbe6', lineHeight: '1.5' }}>LPG supply, installation, and maintenance for homes, industries, and commercial clients.</p>
              </div>
              <div style={{ background: '#222', borderRadius: '14px', boxShadow: '0 4px 16px #FFD600', padding: '2rem', width: '100%', textAlign: 'center', transition: 'box-shadow 0.2s' }}>
                <img src={tankerImage} alt="Transportation" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1rem', boxShadow: '0 2px 12px #FFD600' }} />
                <h4 style={{ color: '#FFD600', marginBottom: '0.5rem', fontWeight: 700 }}>Transportation & Logistics</h4>
                <p style={{ fontSize: '1.08rem', color: '#fffbe6', lineHeight: '1.5' }}>Fleet of tanker trucks for safe, timely delivery of petroleum and gas products nationwide.</p>
              </div>
            </div>
          </section>
          {/* Testimonials Section */}
          <section style={{ gridColumn: '1 / span 2', marginBottom: '1.5rem' }}>
            <Testimonials />
          </section>
          {/* Contact Section - Side by Side */}
          <section style={{ background: 'linear-gradient(120deg, #fffbe6 80%, #FFD600 100%)', borderRadius: '16px', boxShadow: '0 4px 24px #FFD600', padding: '2.5rem', gridColumn: '1 / span 2' }}>
            <h3 style={{ color: '#FFD600', fontSize: '1.6rem', marginBottom: '1rem', fontWeight: 800 }}>Contact Us</h3>
            <p style={{ fontSize: '1.12rem', color: '#222', marginBottom: '1.5rem', lineHeight: '1.7' }}>
              Email: <a href="mailto:rotex@rotexcellent.com" style={{ color: '#FFD600', textDecoration: 'underline' }}>rotex@rotexcellent.com</a><br />
              Phone: <span style={{ color: '#FFD600' }}>+2348143711710 (WhatsApp)</span><br />
              Location: Nigeria<br />
              Website: <a href="https://www.rotexcellent.com" target="_blank" rel="noopener noreferrer" style={{ color: '#FFD600', textDecoration: 'underline' }}>www.rotexcellent.com</a>
            </p>
            <div style={{ display: 'flex', gap: '0', alignItems: 'stretch', flexWrap: 'wrap', minHeight: '320px' }}>
              <img src={contactImg} alt="Contact Us" style={{ width: '50%', height: '100%', objectFit: 'cover', borderRadius: '10px 0 0 10px', boxShadow: '0 4px 24px #FFD600', minHeight: '320px', maxHeight: '480px' }} />
              <form style={{ width: '50%', minWidth: '320px', padding: '2rem', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} onSubmit={async (e) => {
                e.preventDefault();
                const name = e.target.name.value;
                const email = e.target.email.value;
                const message = e.target.message.value;
                const res = await fetch('http://localhost:3001/send-email', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    to: 'rotex@rotexcellent.com',
                    subject: `Contact Form from ${name} (${email})`,
                    content: message,
                  }),
                });
                if (res.ok) {
                  alert('Your message has been sent!');
                  e.target.reset();
                } else {
                  alert('Failed to send message. Please try again later.');
                }
              }}>
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="name">Name:</label><br />
                  <input type="text" id="name" name="name" required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #FFD600' }} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="email">Email:</label><br />
                  <input type="email" id="email" name="email" required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #FFD600' }} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="message">Message:</label><br />
                  <textarea id="message" name="message" rows="4" required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #FFD600' }}></textarea>
                </div>
                <button type="submit" style={{ padding: '0.75rem 1.5rem', background: '#FFD600', color: '#222', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}>Send Email</button>
              </form>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default Home;
