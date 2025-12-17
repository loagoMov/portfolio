import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LightRays from './components/LightRays';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import YourWearProject from './pages/YourWearProject';
import KayaProject from './pages/KayaProject';

// Placeholder pages for now
const Placeholder = ({ title }) => (
  <div style={{ padding: '5rem 2rem', textAlign: 'center' }}>
    <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{title}</h1>
    <p>Coming Soon...</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app-layout">
        <LightRays
          raysOrigin="top-center"
          raysColor="#3b82f6" /* Blue-500 from theme */
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
        />
        <Navbar />
        <main style={{ position: 'relative', zIndex: 1 }}> {/* Ensure content is above rays */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/projects/yourwear" element={<YourWearProject />} />
            <Route path="/projects/kaya" element={<KayaProject />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
