import React, { useState } from "react";
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function AddToCart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: "Handcrafted Wooden Box Set",
      price: 1299,
      img: "https://dimestore.in/cdn/shop/products/41r7e7uqP6L.jpg",
      qty: 1,
    },
    {
      id: 2,
      title: "Personalized Gift Hamper",
      price: 2499,
      img: "https://static-assets-prod.fnp.com/images/pr/m/v300/personalised-office-essentials-gift-combo.jpg",
      qty: 1,
    },
  ]);

  const updateQty = (id, diff) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(1, item.qty + diff) } : item
        )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 2000 ? 0 : 149;
  const total = subtotal + shipping;

  return (
    <section className="bg-[#faf9f7] min-h-screen py-26 md:py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* ---------- HEADER ---------- */}
        <div className="flex items-center gap-3 mb-10">
          <span className="px-6 py-2 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-full text-[#065266] text-sm shadow-sm">
            Cart
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900">
            Your Shopping Cart
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT: CART ITEMS */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.length === 0 ? (
              <div className="bg-white p-10 rounded-3xl shadow text-center text-gray-600">
                Your cart is empty.
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-lg transition flex gap-5"
                >
                  {/* IMAGE */}
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-28 h-28 rounded-2xl object-cover"
                  />

                  {/* DETAILS */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm md:text-base">
                        {item.title}
                      </h3>

                      <p className="text-pink-600 font-bold mt-1 text-lg">
                        ₹{item.price}
                      </p>
                    </div>

                    {/* QUANTITY + REMOVE */}
                    <div className="flex items-center justify-between mt-3">
                      {/* Qty Buttons */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full"
                        >
                          <Minus className="w-4 h-4 text-gray-500" />
                        </button>

                        <span className="font-semibold text-gray-700">{item.qty}</span>

                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full"
                        >
                          <Plus className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}

            <Link
              to="/FeaturedProductsPage"
              className="flex items-center gap-2 text-[#065266] mt-4 hover:underline font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>

          {/* RIGHT: PRICE SUMMARY */}
          <div className="bg-white rounded-3xl shadow p-6 h-max sticky top-24">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-3 mb-4">
              Order Summary
            </h2>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
              </div>

              <div className="flex justify-between font-semibold text-gray-900 pt-3 border-t">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            {/* COUPON */}
            <div className="mt-6">
              <input
                type="text"
                placeholder="Enter coupon code"
                className="w-full px-4 py-3 rounded-xl border bg-gray-50 outline-none"
              />
              <button className="mt-3 w-full bg-[#065266] text-white py-3 rounded-full hover:bg-[#043f4a] transition">
                Apply Coupon
              </button>
            </div>

            {/* CHECKOUT */}
            <button className="mt-6 w-full py-4 bg-pink-600 text-white rounded-full text-lg font-medium hover:bg-pink-700 flex items-center justify-center gap-2 transition">
              <ShoppingBag className="w-5 h-5" />
              Checkout Securely
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
