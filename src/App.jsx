
import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Navbar from "./Components/Navbar";
import Footer from './Components/Footer';
import FeaturedProductsPage from './Pages/FeaturedProductsPage';
import ProductDetailPage from './Pages/ProductDetailPage';
import MakerDetailPage from './Pages/MakerDetailPage';
import CustomizeGiftPage from './Pages/CustomizeGiftPage';
import CustomizeCatalog from './Pages/CustomizeCatalog';
import CorporateCatalog from './Pages/CorporateCatalog';
import BulkQuote from './Pages/BulkQuote';
import SellerRegistration from './Pages/SellerRegistration';
import AddToCart from "./Pages/AddToCart";
import BrandPartnerLanding from './Pages/BrandPartnerLanding';
import VoucherListingPage from './Pages/VoucherListingPage';
import VoucherDetailPage from './Pages/VoucherDetailPage';
import AboutUs from "./Pages/AboutUs";
import ContactUs from './Pages/ContactUs';
import TermsAndConditions from "./Pages/TermsAndConditions";
import Cart from './Pages/Cart';
import Wishlist from "./Pages/Wishlist";
import OrderHistory from "./Pages/OrderHistory";
import Settings from "./Pages/Settings";


import './App.css'

function App() {

  return (
   <div >
      <Navbar />
       <main >
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/FeaturedProductsPage" element={<FeaturedProductsPage/>} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/MakerDetailPage" element={<MakerDetailPage/>} />
            <Route path="/CustomizeGiftPage" element={<CustomizeGiftPage />} />
            <Route path="/CustomizeCatalog" element={<CustomizeCatalog/>} />
            <Route path="/CorporateCatalog" element={<CorporateCatalog/>} />
            <Route path="/BulkQuote" element={<BulkQuote/>} />
            <Route path="/SellerRegistration" element={<SellerRegistration/>} />
            <Route path="/cart" element={<AddToCart />} />
            <Route path="/BrandPartnerLanding" element={<BrandPartnerLanding />} />
            <Route path="/VoucherListingPage" element={<VoucherListingPage />} />
            <Route path="/voucher/:brand" element={<VoucherDetailPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/profile/settings" element={<Settings />} />


           </Routes>

           </main>

       <Footer/>
      
     
    </div>

  )
}

export default App;
