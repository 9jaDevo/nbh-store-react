import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import './App.css';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/about" element={<Home />} />
                <Route path="/shop" element={<Home />} />
                <Route path="/contact" element={<Home />} />
            </Routes>
        </Router>
    );
}

export default App;
