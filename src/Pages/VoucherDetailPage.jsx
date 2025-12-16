import React from "react";
import { Plus, HelpCircle, Info, ShoppingBag } from "lucide-react";
import { useParams } from "react-router-dom";

export default function VoucherDetailPage() {
  const { brand } = useParams();

  // FAKE DATA (you can connect backend later)
  const voucher = {
    img: "https://via.placeholder.com/450x250",
    brand: brand.replace(/-/g, " "),
    price: 50,
    category: "Electronics",
    expiry: "2030-08-12",
    description:
      "This is a Discount offer. The offer provides a percentage discount of 10.",
    conditions: [
      "Valid for all users",
      "Offer is combinable with other offers",
      "Voucher is transferable",
      "Redeemable at: physical, website, app",
      "No minimum cart value required",
      "Applicable on all products",
    ],
    validity: [
      "Offer valid until 2030-08-12",
      "Usage multiple times until expiry",
      "Applicable on all categories and brands",
    ],
    seller: "Shinde",
  };

  return (
    <section className="bg-[#e8f1fb] min-h-screen py-12 px-6 relative overflow-hidden">

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none opacity-30 bg-[url('https://www.transparenttextures.com/patterns/snow.png')]"></div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* LEFT – IMAGE + PRICE + ADD TO CART */}
        <div>
          <div className="bg-white rounded-3xl overflow-hidden shadow-md">
            <img
              src={voucher.img}
              alt={voucher.brand}
              className="w-full object-cover"
            />
          </div>

          {/* PRICE */}
          <p className="text-3xl font-bold text-gray-900 mt-5">₹ {voucher.price}.00</p>

          {/* ADD TO CART BUTTON */}
          <button
            className="w-full mt-5 py-4 bg-[#065266] text-white font-medium text-lg rounded-2xl hover:bg-[#053d4f] flex items-center justify-center gap-3 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add to Cart
          </button>

          {/* BASIC INFO */}
          <div className="mt-6 text-sm text-gray-700 space-y-2">
            <p>
              <strong>Category:</strong> {voucher.category}
            </p>
            <p>
              <strong>Brand:</strong> {voucher.brand}
            </p>
            <p>
              <strong>Expiry Date:</strong> {voucher.expiry}
            </p>
          </div>

          <hr className="my-6" />

          {/* HOW TO REDEEM + INSTRUCTIONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button className="border rounded-xl py-4 flex items-center justify-center gap-2 text-gray-700 hover:bg-gray-100 transition">
              <HelpCircle className="w-5 h-5" />
              How to redeem
            </button>

            <button className="border rounded-xl py-4 flex items-center justify-center gap-2 text-gray-700 hover:bg-gray-100 transition">
              <Info className="w-5 h-5" />
              Use instructions
            </button>
          </div>

          {/* SELLER INFO */}
          <div className="mt-8 bg-white rounded-2xl shadow-md p-4 flex items-center gap-4">
            <img
              src="https://via.placeholder.com/60"
              className="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <p className="text-sm text-gray-500">Sold By:</p>
              <p className="font-semibold text-gray-800">{voucher.seller}</p>
            </div>
          </div>
        </div>

        {/* RIGHT – DESCRIPTION SECTION */}
        <div>
          <h1 className="text-4xl font-serif font-semibold text-[#b01818] mb-4">
            {voucher.brand}
          </h1>

          <h2 className="text-xl font-bold text-gray-900 mb-3">Description:</h2>
          <p className="text-gray-700 leading-relaxed mb-6">{voucher.description}</p>

          {/* CONDITIONS */}
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Eligibility & Conditions:
          </h3>
          <ul className="list-disc ml-5 text-gray-700 space-y-1 mb-6">
            {voucher.conditions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* VALIDITY */}
          <h3 className="text-lg font-bold text-gray-900 mb-2">Validity:</h3>
          <ul className="list-disc ml-5 text-gray-700 space-y-1">
            {voucher.validity.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
