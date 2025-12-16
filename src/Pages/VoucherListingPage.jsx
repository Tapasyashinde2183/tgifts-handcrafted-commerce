import React, { useState } from "react";
import { Search, Percent, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function VoucherListingPage() {
  const [search, setSearch] = useState("");

  const vouchers = [
    {
      id: 1,
      brand: "Taj Hotels",
      discount: "15% OFF",
      img: "https://www.nicepng.com/png/detail/262-2621209_your-name-logo-of-taj-hotel.png",
      category: "Luxury Stay",
      price: 2000,
    },
    {
      id: 2,
      brand: "Nykaa",
      discount: "₹300 OFF",
      img: "https://techstory.in/wp-content/uploads/2021/11/Nykaa.jpg",
      category: "Beauty & Wellness",
      price: 500,
    },
    {
      id: 3,
      brand: "Zara",
      discount: "10% OFF",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWgh8PXL6uXTIk01fWKJOJUJMRuaVNtVZzxw&s",
      category: "Fashion",
      price: 1000,
    },
    {
      id: 4,
      brand: "Tanishq",
      discount: "₹1000 OFF",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsQLLDcBOiByEA1oFeZmN99uhkE3P7FEuE3Q&s",
      category: "Jewellery",
      price: 3000,
    },
    {
      id: 5,
      brand: "Domino’s",
      discount: "20% OFF",
      img: "https://images.seeklogo.com/logo-png/25/1/dominos-pizza-logo-png_seeklogo-255785.png",
      category: "Food",
      price: 250,
    },
    {
      id: 6,
      brand: "Lifestyle",
      discount: "₹500 OFF",
      img: "https://upload.wikimedia.org/wikipedia/commons/c/c2/Lifestyle_Stores_-_New.jpg",
      category: "Fashion",
      price: 1000,
    },
  ];

  const filteredVouchers = vouchers.filter((v) =>
    v.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="bg-[#faf9f7] min-h-screen mt-10 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ---------- HEADER ---------- */}
        <div className="text-center mb-12">
          <span className="px-6 py-2 bg-[#065266] text-white rounded-full text-sm shadow-md">
            Digital Vouchers
          </span>

          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-gray-900 mt-6">
            Explore Partner Brand Vouchers
          </h1>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover exclusive digital vouchers from India’s top brands across luxury, food, fashion, beauty, and more.
          </p>
        </div>

        {/* ---------- SEARCH BAR ---------- */}
        <div className="flex justify-center mb-10">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search brand vouchers"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border rounded-full focus:ring-2 focus:ring-pink-200 outline-none"
            />
          </div>
        </div>

        {/* ---------- VOUCHER GRID (UPDATED UI) ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {filteredVouchers.map((voucher) => (
            <div
              key={voucher.id}
              className="bg-white rounded-3xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100"
            >
              {/* TOP IMAGE */}
              <div className="w-full h-44 bg-white flex items-center justify-center overflow-hidden">
                <img
                  src={voucher.img}
                  alt={voucher.brand}
                  className="h-full object-contain p-4"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5 bg-[#fef6f6]">

                {/* BRAND TAGS */}
                <div className="flex items-center justify-between">
                  <span className="bg-pink-100 text-pink-700 text-xs px-3 py-1 rounded-full font-medium">
                    {voucher.brand}
                  </span>

                  <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1">
                    <Percent className="w-3 h-3" />
                    {voucher.discount}
                  </span>
                </div>

                {/* TITLE */}
                <h3 className="text-lg font-semibold mt-4 text-gray-900">
                  {voucher.brand}
                </h3>

                <p className="text-sm text-gray-600">{voucher.category}</p>

                {/* PRICE */}
                <p className="text-xl font-bold text-gray-900 mt-4">
                  ₹{voucher.price}
                </p>

                {/* BUTTON */}
                <Link to={"VoucherDetailPage"}>
                  <button className="w-full mt-5 py-3 bg-gradient-to-r from-red-500 to-teal-800 text-white rounded-xl text-sm font-medium shadow-md hover:opacity-90 flex items-center justify-center gap-2 transition">
                    Buy Now <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
