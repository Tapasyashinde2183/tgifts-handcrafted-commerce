import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Home,
  ShoppingBag,
  Grid,
  Info,
  Menu,
  X,
  Search,
  Heart,
  User,
  Settings,
  LogOut,
  Package,
} from "lucide-react";

export default function ResponsiveNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [cartCount] = useState(3);
  const [wishlistCount] = useState(2);

  const profileRef = useRef(null);

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Products", path: "/FeaturedProductsPage", icon: ShoppingBag },
    { name: "About", path: "/about", icon: Grid },
    { name: "Brand partner", path: "/BrandPartnerLanding", icon: Info },
  ];

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const close = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <>
      {/* ================= Desktop Navbar ================= */}
      <nav className="hidden md:block bg-white shadow-sm sticky top-0 z-50 w-full">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">

            {/* Logo */}
            <Link to="/">
              <img
                src="/banners/TGifts logo.jpg"
                alt="logo"
                className="h-16 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-Secondcolor hover:text-Maincolor font-medium transition"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop Search */}
            <div className="hidden lg:flex items-center border rounded-full px-3 py-1">
              <Search size={16} className="text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search handmade gifts"
                className="ml-2 text-sm outline-none w-40"
              />
            </div>

            {/* Desktop Icons */}
            <div className="flex items-center gap-4 relative">

              {/* Wishlist */}
              <Link to="/wishlist" className="relative">
                <Heart size={22} />
                {wishlistCount > 0 && (
                  <span className="badge">{wishlistCount}</span>
                )}
              </Link>

              {/* Cart */}
              <Link to="/cart" className="relative">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="badge">{cartCount}</span>
                )}
              </Link>

              {/* Profile (Desktop Only) */}
              <div ref={profileRef} className="relative">
                <button onClick={() => setIsProfileOpen(!isProfileOpen)}>
                  <User size={22} />
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-3 w-48 bg-white border rounded-xl shadow-lg overflow-hidden z-50">
                    <Link to="/profile/settings" className="menu-item">
                      <Settings size={16} /> Settings
                    </Link>
                    <Link to="/orders" className="menu-item">
                      <Package size={16} /> Order History
                    </Link>
                    <button className="menu-item text-red-500">
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </nav>

      {/* ================= Mobile Top Bar ================= */}
      <div className="md:hidden bg-white shadow fixed top-0 inset-x-0 z-50">
        <div className="flex items-center justify-between px-4 h-16">
          <Link to="/">
            <img
              src="/banners/TGifts logo.jpg"
              alt="logo"
              className="h-10 w-auto"
            />
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/wishlist" className="relative">
              <Heart size={22} />
              {wishlistCount > 0 && (
                <span className="badge">{wishlistCount}</span>
              )}
            </Link>

            <Link to="/cart" className="relative">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="badge">{cartCount}</span>
              )}
            </Link>

            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="px-4 pb-3">
          <div className="flex items-center border rounded-full px-3 py-2">
            <Search size={16} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search handmade gifts"
              className="ml-2 text-sm outline-none w-full"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="px-4 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 text-Secondcolor"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* ================= Mobile Bottom Navbar ================= */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t shadow z-50">
        <div className="flex justify-around py-2">
          {navLinks.slice(0, 3).map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.name} to={link.path} className="mobile-nav-item">
                <Icon size={22} />
                <span>{link.name}</span>
              </Link>
            );
          })}

          {/* Brand Partner (Mobile Only) */}
          <Link to="/BrandPartnerLanding" className="mobile-nav-item">
            <Info size={22} />
            <span> Brand Partner</span>
          </Link>
        </div>
      </nav>

      {/* ================= Utility Styles ================= */}
      <style jsx="true">{`
        .badge {
          position: absolute;
          top: -6px;
          right: -6px;
          background: #d63179;
          color: white;
          font-size: 10px;
          height: 18px;
          width: 18px;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .menu-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          font-size: 14px;
        }
        .menu-item:hover {
          background: #f9fafb;
        }
        .mobile-nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          font-size: 11px;
          color: #6b7280;
        }
        .mobile-nav-item:hover {
          color: #d63179;
        }
      `}</style>
    </>
  );
}
