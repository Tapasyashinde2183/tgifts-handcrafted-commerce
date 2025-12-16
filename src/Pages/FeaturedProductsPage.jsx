import React, { useState } from "react";
import { Heart, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeaturedProductsPage() {
  const [priceRange, setPriceRange] = useState(5000);
  const [wishlist, setWishlist] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const products = [
    {
      id: 1,
      title: "Wooden Box Set",
      maker: "Rajesh Kumar",
      price: 1299,
      img: "https://dimestore.in/cdn/shop/products/41r7e7uqP6L.jpg",
    },
    {
      id: 2,
      title: "Traditional Silver Jewelry",
      maker: "Priya Sharma",
      price: 499,
      img: "https://khushbujewellers.com/cdn/shop/collections/Dhaga-Payal-04-03-24-2_400x400_crop_center.jpg?v=1759907483",
    },
    {
      id: 3,
      title: "Artisan Chocolate Hamper",
      maker: "Vikram Patel",
      price: 1799,
      img: "https://www.fnp.com/images/pr/usa/x/v20241017121653/artisanal-assortment-treats-hamper_1.jpg",
    },
    {
      id: 4,
      title: "Madhubani Wall Art",
      maker: "Sita Devi",
      price: 1299,
      img: "https://www.ritualistic.in/cdn/shop/files/decorative-plates-madhubani-wall-plates-set-of-5-ritualistic-madhubani-iron-wall-art-multicolor-set-of-5-home-decor-painting-divine-intricate-designs-6161139389160-29181639688290.jpg?v=1746967709",
    },
    {
      id: 5,
      title: "Personalized Photo Frame",
      maker: "Amit Singh",
      price: 899,
      img: "https://vignettestore.in/wp-content/uploads/2024/12/family-frame.jpg",
    },
    {
      id: 6,
      title: "Premium Eco Gift Set",
      maker: "Meera Reddy",
      price: 2999,
      img: "https://promotionalwears.com/image/catalog/data/eco-friendly/corporate-gift-set/sustainable-corporate-gift-set-with-logo.jpg",
    },
    {
      id: 7,
      title: "Hand-painted Ceramic Vases",
      maker: "Arjun Krishnan",
      price: 1599,
      img: "https://i.etsystatic.com/21738858/r/il/06f22e/5032021389/il_570xN.5032021389_2afa.jpg",
    },
    {
      id: 8,
      title: "Embroidered Silk Scarf",
      maker: "Lakshmi Iyer",
      price: 999,
      img: "https://www.yangtzestore.com/cdn/shop/products/yangtze-store-luxurious-extra-heavy-charmeuse-silk-scarf-with-hand-embroidery-ivory-emb003-5726355914817.jpg",
    }
  ];

  return (
    <section className=" pt-4 py-6 px-6 bg-[#faf9f7] relative">
      <div className="max-w-7xl mx-auto pt-10">

        {/* ==== MOBILE FILTER BUTTON ==== */}
        <div className="lg:hidden flex mt-10 justify-between mb-6">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="px-4 py- bg-pink-600 text-white rounded-full flex items-center gap-2 shadow-md"
          >
            <SlidersHorizontal className=" py w-5 h-5" /> Filters
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Featured Products
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Discover our curated selection of handmade treasures
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* ================= FILTER SIDEBAR (DESKTOP) ================= */}
          <aside className="space-y-8 hidden lg:block">
            <FilterBox
              priceRange={priceRange}
              setPriceRange={setPriceRange}
            />
          </aside>

          {/* ================= FILTER DRAWER (MOBILE) ================= */}
          <div
            className={`fixed top-0 left-0 h-full w-72  bg-white shadow-2xl z-50 p-6 transform transition-transform duration-300 lg:hidden
              ${isFilterOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Filters</h3>
              <button onClick={() => setIsFilterOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <FilterBox
              priceRange={priceRange}
              setPriceRange={setPriceRange}
            />

            {/* APPLY BUTTON */}
            <button
              onClick={() => setIsFilterOpen(false)}
              className="w-full py-3 mt-6 bg-pink-600 text-white rounded-full font-medium"
            >
              Apply Filters
            </button>
          </div>

          {/* Dark Overlay when drawer is open */}
          {isFilterOpen && (
            <div
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            />
          )}

          {/* ================= PRODUCT GRID ================= */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wishlist={wishlist}
                  toggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ======== FILTER COMPONENT ======== */
function FilterBox({ priceRange, setPriceRange }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">
      <h3 className="font-semibold text-gray-800 mb-4 text-lg">Filters</h3>

      {/* Occasion */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Occasion</h4>
        {["Wedding", "Birthday", "Anniversary", "Festival", "Corporate"].map(
          (item) => (
            <label
              key={item}
              className="flex items-center gap-3 mb-2 cursor-pointer"
            >
              <input type="checkbox" className="w-4 h-4 text-pink-600" />
              <span className="text-gray-600 text-sm">{item}</span>
            </label>
          )
        )}
      </div>

      {/* Price */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Price Range</h4>

        <input
          type="range"
          min="0"
          max="10000"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg cursor-pointer"
        />

        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>₹0</span>
          <span>₹{priceRange.toLocaleString()}</span>
        </div>
      </div>

      {/* Material */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Material</h4>
        {["Wood", "Ceramic", "Fabric", "Metal", "Paper"].map((item) => (
          <label key={item} className="flex items-center gap-3 mb-2">
            <input type="checkbox" className="w-4 h-4 text-pink-600" />
            <span className="text-gray-600 text-sm">{item}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ======== IMPROVED RESPONSIVE PRODUCT CARD ======== */
function ProductCard({ product, wishlist, toggleWishlist }) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 flex flex-col h-full">

      {/* IMAGE */}
      <div className="relative w-full aspect-square overflow-hidden">
        <img
          src={product.img}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />

        {/* WISHLIST ICON */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 w-9 h-9 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:scale-110 transition"
        >
          <Heart
            className={`w-4 h-4 ${
              wishlist.includes(product.id)
                ? "fill-pink-600 text-pink-600"
                : "text-gray-600"
            }`}
          />
        </button>
      </div>

      {/* DETAILS */}
      <div className="p-4 flex flex-col justify-between flex-1">

        {/* TITLE + MAKER */}
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-800 text-sm truncate">
            {product.title}
          </h3>
          <p className="text-xs text-gray-500 truncate">by {product.maker}</p>
        </div>

        {/* PRICE + ADD BUTTON */}
        <div className="flex items-center justify-between mt-3 w-full">
          <p className="text-base font-bold text-gray-900 whitespace-nowrap">
            ₹{product.price.toLocaleString()}
          </p>

          <Link to={`/product/${product.id}`} className="flex-shrink-0">
            <button className="px-3 py-1.5 bg-pink-600 text-white text-xs rounded-full hover:bg-pink-700 transition flex items-center gap-1 whitespace-nowrap">
              <ShoppingBag className="w-3 h-3" /> Add
            </button>
          </Link>
        </div>
      </div>

    </div>
  );
}

