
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
          <Route path="/CustomizeGiftPage" element={<CustomizeGiftPage/>} />
           <Route path="/CustomizeCatalog" element={<CustomizeCatalog/>} />

           </Routes>

           </main>

       <Footer/>
      
     
    </div>

  )
}

export default App;
