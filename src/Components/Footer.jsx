import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube, MessageCircle, MapPin, Heart } from 'lucide-react';

export default function GiftsUnboundFooter() {
  return (
    <footer className="bg-pink-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
          
          {/* Logo + CIN */}
          <div className="col-span-2 md:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg">
                {/* Replace with your actual logo */}
                {/* <span className="text-pink-600 font-bold text-xl"></span> */}
              </div>
              <span className="text-2xl font-bold">GIFTSUNBOUND</span>
            </div>
            <p className="text-xs opacity-90">
              CIN: U47912PN2025OPC237247
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10  flex items-center justify-center transition">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 l flex items-center justify-center transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10  flex items-center justify-center  transition">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10  flex items-center justify-center  transition">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10  flex items-center justify-center  transition">
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-bold text-lg mb-5">Shop</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100 transition">Hot Deals</a></li>
              <li><a href="#" className="hover:opacity-100 transition">Categories</a></li>
              <li><a href="#" className="hover:opacity-100 transition">Brands</a></li>
              <li><a href="#" className="hover:opacity-100 transition">All Products</a></li>
            </ul>
          </div>

          {/* Partner */}
          <div>
            <h3 className="font-bold text-lg mb-5">Partner</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100 transition">Become a Merchant</a></li>
              <li><a href="#" className="hover:opacity-100 transition">Corporate Gifting</a></li>
              <li><a href="#" className="hover:opacity-100 transition">Affiliate Program</a></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold text-lg mb-5">Help</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100 transition">Contact Us</a></li>
              <li><a href="#" className="hover:opacity-100 transition">FAQ</a></li>
              <li><a href="#" className="hover:opacity-100 transition">Tutorials</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-5">Company</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li><a href="#" className="hover:opacity-100 transition">About Us</a></li>
              <li><a href="#" className="hover:opacity-100 transition">Services</a></li>
              <li><a href="#" className="hover:opacity-100 transition">Media</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="opacity-90">
            © 2025 GiftsUnbound (OPC) Pvt Ltd | Made with <Heart className="inline w-4 h-4 text-red-300" /> by NextDigit Software
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:opacity-100 transition opacity-90">Terms and Conditions</a>
            <a href="#" className="hover:opacity-100 transition opacity-90">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}