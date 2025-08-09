import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddProduct from './pages/AddProduct';
import ViewProduct from './pages/ViewProduct';
import AddCart from './pages/AddCart';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="app-background">
        <container>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/view-product/:id" element={<ViewProduct />} />
            <Route path="/cart" element={<AddCart />} />
            <Route path="/" element={<ProductList/>} />
          </Routes>
        </container>
      </div>
    </Router>
  );
}

export default App;