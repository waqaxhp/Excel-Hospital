import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Departments from './pages/Departments';
import EyeServices from './pages/EyeServices';
import Gynecology from './pages/Gynecology';
import Infertility from './pages/Infertility';
import Pharmacy from './pages/Pharmacy';
import Contact from './pages/Contact';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/eye-services" element={<EyeServices />} />
            <Route path="/gynecology" element={<Gynecology />} />
            <Route path="/infertility" element={<Infertility />} />
            <Route path="/pharmacy" element={<Pharmacy />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
