import React from "react";
import { Link, Links } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative w-full h-screen bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage:
          "url('/banners/banner.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 h-full flex flex-col justify-center text-center opacity-0 animate-fadeIn">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight drop-shadow-lg">
          Made by Hands.
          <br />
          Personalized by Heart.
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mt-6 leading-relaxed">
          Discover artisan-crafted treasures where every detail is touched by
          passion, culture, and creativity.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="FeaturedProductsPage">
          <button className="px-8 py-3 bg-pink-600 rounded-full text-white font-medium shadow-lg 
            transition-all duration-300 ease-in-out hover:bg-pink-700 hover:scale-105">
            Explore Collections
          </button></Link>

        <Link to ="CustomizeCatalog">
          <button className="px-8 py-3 bg-white/15 backdrop-blur-md border border-white/30 rounded-full 
            text-white font-medium shadow-lg transition-all duration-300 ease-in-out 
            hover:bg-white/25 hover:scale-105">
            Shop Personalized Gifts
          </button></Link>
        </div>
      </div>

      {/* Scroll Indicator
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-3xl animate-bounceSlow">
        ↓
      </div> */}
    </section>
  );
};

export default Hero;
