import React from 'react';
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SignupPage from "../Components/SignupPage";
import LoginPage from "../Components/LoginPage";
import ProductsPage from "../Components/ProductsPage";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/" element={<LoginPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
