import React from 'react';
import { Palette, Package, Truck, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CorporateGifting() {
  const categories = [
    { 
      title: "Eco Gift Hampers",
      subtitle: "Sustainable luxury sets",
      img: "https://upcycleluxe.com/cdn/shop/files/TTF07854-2_600x.jpg?v=1758184309"
    },
    { 
      title: "Desk Accessories",
      subtitle: "Handcrafted office decor",
      img: "https://redbutler.in/cdn/shop/files/red-butler-office-decor-office-table-accessory-redbutler-oaot00w14y16a1-otw14a1-35053276135562.webp?v=1718787959&width=2048" 
    },
    { 
      title: "Festive Collections",
      subtitle: "Celebration ready gifts",
      img: "https://www.adornscustomgifts.com/wp-content/uploads/2024/10/IMG-20241005-WA0164.jpg"
    },
    { 
      title: "Custom Awards",
      subtitle: "Artisan trophies",
      img: "https://i.etsystatic.com/23602426/r/il/79b735/4089598632/il_fullxfull.4089598632_bcn4.jpg"
    },
  ];

  const benefits = [
    { icon: Palette, title: "Custom Branding", desc: "Add your company logo and colors" },
    { icon: Package, title: "Bulk Pricing", desc: "Special rates for large orders" },
    { icon: HeartHandshake, title: "Premium Quality", desc: "Handcrafted luxury pieces" },
    { icon: Truck, title: "Timely Delivery", desc: "On-schedule nationwide shipping" },
  ];

  return (
    <section className="py-14 px-4 sm:px-6 bg-[#faf9f7] md:py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-start">

        {/* Left Side - Text & CTA */}
        <div className="space-y-10">
          <div>
            <span className="inline-block px-5 py-2 bg-Maincolor text-white text-sm font-medium rounded-full">
              For Businesses
            </span>

            <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-gray-800 leading-tight">
              Handmade Corporate Gifts<br className="hidden sm:block" />
              That Impress with Intent
            </h2>

            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-600 leading-relaxed">
              Make a lasting impression with sustainable, handcrafted corporate gifts.
              Perfect for festivals, employee onboarding, client appreciation, and special events.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    i === 0 ? 'bg-pink-100' :
                    i === 1 ? 'bg-rose-100' :
                    i === 2 ? 'bg-purple-100' :
                    'bg-teal-100'
                  }`}
                >
                  <item.icon
                    className={`w-6 h-6 ${
                      i === 0 ? 'text-pink-600' :
                      i === 1 ? 'text-rose-600' :
                      i === 2 ? 'text-purple-600' :
                      'text-teal-600'
                    }`}
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/BulkQuote">
            <button className="w-full sm:w-auto px-8 py-4 bg-[#065266] text-white font-medium rounded-full hover:bg-[#065266]/85 hover:shadow-lg transition-all duration-300">
              Request Bulk Quote
            </button></Link>

            <Link to="/CorporateCatalog">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-[#065266] font-medium rounded-full border border-[#065266] hover:bg-[#065266] hover:text-white transition-all duration-300">
              View Corporate Catalog
            </button></Link>
          </div>
        </div>

        {/* Right Side - Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              {/* Image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Text */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800">{cat.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{cat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
