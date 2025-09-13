
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Services from './Services';

const  App =() => {
  return (
    <Router>
     
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow bg-gray-900 pt-10 ">
          <Routes>
            <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/services" element={<Services />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
