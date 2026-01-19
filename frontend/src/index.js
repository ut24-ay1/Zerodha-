import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import HomePage from "./landing_page/home/Homepage";
import Signup from "./landing_page/signup/Signup";
import AboutPage from "./landing_page/about/Aboutpage";
import ProductPage from "./landing_page/Products/Productpage";
import PricingPage from "./landing_page/Pricing/PricingPage";  
import SupportPage from "./landing_page/Support/SupportPage";
import Navbar from "./landing_page/Navbar";
import NotFound from "./landing_page/NotFound";
import Footer from "./landing_page/Footer";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/product" element={<ProductPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<SupportPage />} />
       <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </BrowserRouter>
);