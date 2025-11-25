import React, { useState } from "react";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function CorporateCatalog() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(10000);

  const corporateProducts = [
    {
      id: 101,
      title: "Premium Eco Office Kit",
      maker: "GreenRoots",
      price: 2499,
      img: "https://wudbox.in/wp-content/uploads/2025/02/IMG_5136-scaled.jpg",
      material: "Eco-friendly",
    },
    {
      id: 102,
      title: "Luxury Leather Diary Gift Set",
      maker: "CraftSmith",
      price: 1899,
      img: "https://m.media-amazon.com/images/I/81vs4vLx1yL.jpg",
      material: "Leather",
    },
    {
      id: 103,
      title: "Corporate Festive Gourmet Hamper",
      maker: "Urban Bites",
      price: 2999,
      img: "https://www.fnp.com/images/pr/l/v20250218165546/festive-bites-holi-hamper_1.jpg",
      material: "Food",
    },
    {
      id: 104,
      title: "Engraved Wooden Desk Organizer",
      maker: "WoodArt Studio",
      price: 1599,
      img: "https://5.imimg.com/data5/SELLER/Default/2022/9/SQ/GX/EL/138080693/handmade-wooden-desk-organizer-500x500.jpg",
      material: "Wood",
    },
    {
      id: 105,
      title: "Company-Branded Sweatshirt",
      maker: "FabricEdge",
      price: 999,
      img: "https://www.purplepalette.in/uploaded-files/thumb-cache/member_6/thumb---logo-sweatshirt_6651.jpg",
      material: "Fabric",
    },
    {
      id: 106,
      title: "Executive Metal Pen Set",
      maker: "InkMasters",
      price: 799,
      img: "https://www.pen-suppliers.com/wp-content/uploads/2023/09/Wholesale-fountain-pen-8-1.jpg",
      material: "Metal",
    },
  ];

  return (
    <section className="py-16 px-6 bg-[#faf9f7] min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* ======= HEADER ======= */}
        <div className="text-center mb-12">
          <span className="px-6 py-2 bg-[#065266] text-white text-sm rounded-full">
            Corporate Catalog
          </span>

          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-gray-800 mt-6">
            Elevate Your Corporate Gifting
          </h2>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover premium, customizable gifting options designed for clients, teams, and corporate events.
          </p>
        </div>

        {/* ======= MOBILE FILTER BUTTON ======= */}
        <div className="lg:hidden flex justify-end mb-6">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="px-4 py-3 bg-pink-600 text-white rounded-full flex items-center gap-2 shadow-md"
          >
            <SlidersHorizontal className="w-5 h-5" /> Filters
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* ======= FILTER SIDEBAR (Desktop) ======= */}
          <aside className="hidden lg:block bg-white p-6 rounded-3xl shadow-sm h-max">
            <Filters priceRange={priceRange} setPriceRange={setPriceRange} />
          </aside>

          {/* ======= PRODUCT GRID ======= */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
              {corporateProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

        </div>

        {/* ======= MOBILE FILTER DRAWER ======= */}
        {isFilterOpen && (
          <div className="fixed inset-0 bg-black/40 z-40 flex justify-end lg:hidden">
            <div className="w-72 bg-white h-full shadow-xl p-6 relative z-50">
              <button
                onClick={() => setIsFilterOpen(false)}
                className="absolute right-4 top-4"
              >
                <X className="w-6 h-6 text-gray-700" />
              </button>

              <h3 className="text-xl font-bold text-[#065266] mb-6">
                Filters
              </h3>

              <Filters priceRange={priceRange} setPriceRange={setPriceRange} />

              <button
                onClick={() => setIsFilterOpen(false)}
                className="w-full mt-6 py-3 bg-pink-600 text-white rounded-full"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

/* ============================================================
   FILTER COMPONENT
============================================================ */
function Filters({ priceRange, setPriceRange }) {
  return (
    <div>
      {/* Price */}
      <h4 className="font-semibold text-gray-800 mb-3">Max Budget: ₹{priceRange}</h4>
      <input
        type="range"
        min="500"
        max="10000"
        value={priceRange}
        onChange={(e) => setPriceRange(Number(e.target.value))}
        className="w-full"
      />

      <hr className="my-6" />

      {/* Material */}
      <h4 className="font-semibold text-gray-800 mb-3">Material</h4>
      {["Wood", "Fabric", "Metal", "Eco-friendly", "Food"].map((mat) => (
        <label key={mat} className="flex items-center gap-3 mb-2">
          <input type="checkbox" className="w-4 h-4 text-pink-600" />
          <span className="text-sm text-gray-700">{mat}</span>
        </label>
      ))}
    </div>
  );
}

/* ============================================================
   PRODUCT CARD
============================================================ */
function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer">
      <div className="aspect-square overflow-hidden">
        <img
          src={product.img}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      <div className="p-4">
        <h3 className="font-medium text-gray-800 text-sm truncate">
          {product.title}
        </h3>
        <p className="text-xs text-gray-500 mt-1 truncate">by {product.maker}</p>

        <div className="flex justify-between items-center mt-3">
          <p className="text-base font-bold text-gray-900">
            ₹{product.price.toLocaleString()}
          </p>

          <Link to="/CustomizeGiftPage">
            <button className="px-3 py-1.5 bg-pink-600 text-white text-xs rounded-full hover:bg-pink-700 transition flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" /> Customize
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
