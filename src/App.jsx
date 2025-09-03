import Testimonials from './Testimonials';

import Navbar from './Navbar';
import Services from './Services';
import Locations from './Locations';
import News from './News';
import Contact from './Contact';
import './App.css';
import gasImage from './assets/rotex gas pumps.jpg';
import tankerImage from './assets/are-tanker-trucks-.jpg';
import petroleumImage from './assets/petroleum product.jpeg';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import About from './About';
import Home from './Home';

// ...existing code...
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
