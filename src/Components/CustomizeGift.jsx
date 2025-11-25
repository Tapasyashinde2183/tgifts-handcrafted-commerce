import React from 'react';
import { Sparkles, Palette, Type, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CustomizeGift() {
  return (
    <section className="py-16 px-6 bg-white md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[#065266] mb-4">
            Make It Truly Yours
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Add a personal touch with custom names, special messages, or hand-embroidered initials — 
            because the most meaningful gifts carry your story.
          </p>
        </div>

        {/* Customization Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {/* Option 1: Personalization */}
          <div className="group text-center">
            <div className="mb-8 relative inline-block">
              <div className="w-28 h-28 mx-auto bg-pink-50 rounded-full flex items-center justify-center group-hover:bg-pink-100 transition-colors duration-300">
                <Type className="w-12 h-12 text-pink-600" />
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Sparkles className="w-6 h-6 text-pink-600" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Add a Name or Message</h3>
            <p className="text-gray-600 leading-relaxed">
              Personalize with elegant embroidery, engraving, or hand-lettered tags — up to 15 characters.
            </p>
          </div>

          {/* Option 2: Color Choice */}
          <div className="group text-center">
            <div className="mb-8 relative inline-block">
              <div className="w-28 h-28 mx-auto bg-amber-50 rounded-full flex items-center justify-center group-hover:bg-amber-100 transition-colors duration-300">
                <Palette className="w-12 h-12 text-amber-600" />
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Sparkles className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Choose Your Colors</h3>
            <p className="text-gray-600 leading-relaxed">
              Select from our curated palette of natural dyes and threads inspired by Indian heritage.
            </p>
          </div>

          {/* Option 3: Gift Packaging */}
          <div className="group text-center">
            <div className="mb-8 relative inline-block">
              <div className="w-28 h-28 mx-auto bg-emerald-50 rounded-full flex items-center justify-center group-hover:bg-emerald-100 transition-colors duration-300">
                <Gift className="w-12 h-12 text-emerald-600" />
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Sparkles className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Premium Gift Wrap</h3>
            <p className="text-gray-600 leading-relaxed">
              Handwrapped in lokta paper with dried flowers, twine, and a wax seal — ready to gift.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
            <Link to="CustomizeCatalog">
          <button className="inline-flex items-center gap-3 px-4 py-3 md:px-10 md:py-5 bg-pink-600 text-white  font-bold md:font-medium text-xs md:text-lg rounded-full hover:bg-pink-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <Sparkles className="w-6 h-6" />
            Start Customizing
          </button></Link>
          <p className="mt-6 text-sm text-gray-500">
            Extra charges for personalization • Takes 3–5 extra days • Made with love
          </p>
        </div>
      </div>
    </section>
  );
}