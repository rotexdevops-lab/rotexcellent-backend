import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  // Animated style for the logo
  const logoStyle = {
    fontWeight: 900,
    fontSize: '2.2rem',
    letterSpacing: '2.5px',
    flex: '0 0 auto',
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
    height: '2.8rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(90deg, #FFD600 0%, #fffbe6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: '0 4px 24px #FFD600, 0 2px 8px #fffbe6',
    borderRadius: '8px',
  };

  return (
    <nav
      style={{
        background: '#FFD600',
        color: '#222',
        padding: '0.5rem 2vw',
        display: 'flex',
        flexWrap: 'wrap',
        flexDirection: 'column',
        boxShadow: '0 2px 8px #FFD600',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        minHeight: '64px',
      }}
    >
      <div style={logoStyle}>
        <span className="logo-move">ROTEXCELLENT NIG LTD</span>
      </div>
      <div
        style={{
          display: 'flex',
          gap: '2vw',
          fontWeight: 600,
          flex: '0 0 auto',
          fontSize: '1.15rem',
        }}
      >
        <Link to="/" style={navLinkStyle}>Home</Link>
        <Link to="/services" style={navLinkStyle}>Services</Link>
        <Link to="/locations" style={navLinkStyle}>Locations</Link>
        <Link to="/news" style={navLinkStyle}>News</Link>
        <Link to="/contact" style={navLinkStyle}>Contact</Link>
      </div>
    </nav>
  );
}

// Add keyframes for logo faded move effect
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `
.logo-move {
  display: inline-block;
  position: absolute;
  left: -40%;
  top: 0;
  font-weight: 900;
  font-size: 2.2rem;
  letter-spacing: 2.5px;
  background: linear-gradient(90deg, #FFD600 0%, #fffbe6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 4px 24px #FFD600, 0 2px 8px #fffbe6;
  border-radius: 8px;
  opacity: 0.2;
  animation: logoFadeMove 4s linear infinite;
}
@keyframes logoFadeMove {
  0% { left: -40%; opacity: 0.2; }
  10% { opacity: 0.5; }
  50% { left: 50%; opacity: 1; }
  90% { opacity: 0.5; }
  100% { left: 100%; opacity: 0.2; }
}
`;
document.head.appendChild(styleSheet);

const navLinkStyle = {
  color: '#222',
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '6px',
  transition: 'background 0.2s, color 0.2s',
  fontWeight: 600,
  fontSize: '1.08rem',
  margin: '0 0.2rem',
};

export default Navbar;
