import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  ShoppingCart,
  Home,
  ShoppingBag,
  Grid,
  Info,
  Menu,
  X,
} from "lucide-react";

export default function ResponsiveNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(3);

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Products", path: "/shop", icon: ShoppingBag },
    { name: "Categories", path: "/categories", icon: Grid },
    { name: "About", path: "/about", icon: Info },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:block bg-white shadow-sm sticky top-0 left-0 right-0 z-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="text-2xl font-bold text-Maincolor">
                <img src="/logo.png" alt="logo" className="w-auto h-18" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-Secondcolor hover:text-Maincolor transition-colors duration-200 font-medium"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Cart Icon */}
            <div className="relative">
              <button className="p-2 text-Secondcolor hover:text-Maincolor transition-colors duration-200">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-Maincolor text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Tablet Navbar */}
      <nav className="hidden sm:block md:hidden bg-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="text-xl font-bold text-Maincolor">
               <img src="/logo.png" alt="logo" className="w-auto h-18" />
              </Link>
            </div>

            {/* Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-Secondcolor"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="pb-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 text-Secondcolor hover:bg-blue-50 hover:text-Maincolor rounded transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Top Bar */}
      <div className="sm:hidden bg-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="px-4">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="text-xl font-bold text-Maincolor">
              <img src="/logo.png" alt="logo" className="w-auto h-15" />
            </Link>

            <div className="relative">
              <button className="p-2 text-Secondcolor">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-Maincolor text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navbar */}
      <nav className="sm:hidden bg-white shadow-lg fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200">
        <div className="flex justify-around items-center h-18">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.path}
                className="flex flex-col items-center justify-center flex-1 text-gray-600 hover:text-Maincolor transition-colors duration-200"
              >
                <Icon size={24} />
                <span className="text-xs mt-1">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
