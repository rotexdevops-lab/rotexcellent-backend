import React from 'react';
import contactImg from './assets/contactus.jpg';

function Contact() {
  return (
    <div style={{ minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#fffbe6' }}>
      <div style={{ maxWidth: '1200px', width: '100%', padding: '2rem', background: '#fff', borderRadius: '12px', boxShadow: '0 2px 12px #FFD600', margin: '2rem 0' }}>
        <h2 style={{ color: '#FFD600', fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>Contact Us</h2>
        <div style={{ display: 'flex', gap: '0', alignItems: 'stretch', flexWrap: 'wrap', minHeight: '320px' }}>
          <img src={contactImg} alt="Contact Us" style={{ width: '50%', height: '100%', objectFit: 'cover', borderRadius: '10px 0 0 10px', boxShadow: '0 2px 12px #FFD600', minHeight: '320px', maxHeight: '480px' }} />
          <form style={{ width: '50%', minWidth: '320px', padding: '2rem', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} action="mailto:rotex@rotexcellent.com" method="POST" encType="text/plain">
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
        <div style={{ marginTop: '2rem', color: '#222', textAlign: 'center' }}>
          <strong>Head Office:</strong> Lagos, Nigeria<br />
          <strong>Phone:</strong> +2348143711710<br />
          <strong>Email:</strong> rotex@rotexcellent.com
        </div>
      </div>
    </div>
  );
}

export default Contact;
