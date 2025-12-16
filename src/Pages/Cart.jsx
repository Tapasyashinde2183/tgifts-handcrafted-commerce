import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Handcrafted Wooden Pen Stand",
      artisan: "Rajesh Kumar",
      price: 899,
      qty: 1,
      image: "/products/wooden-penstand.jpg",
    },
    {
      id: 2,
      name: "Personalized Fabric Tote Bag",
      artisan: "Priya Sharma",
      price: 1299,
      qty: 1,
      image: "/products/tote-bag.jpg",
    },
  ]);

  const updateQty = (id, type) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1),
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="bg-white text-gray-800">

      {/* ================= HERO ================= */}
      <section className="bg-pink-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <ShoppingBag className="mx-auto mb-4" size={36} />
          <h1 className="text-4xl font-bold">Your Cart</h1>
          <p className="mt-2 text-white/90">
            Handmade treasures selected with care
          </p>
        </div>
      </section>

      {/* ================= CART CONTENT ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-12">

        {/* LEFT – CART ITEMS */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-20 border rounded-3xl">
              <p className="text-gray-600 mb-6">
                Your cart is currently empty.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center px-6 py-3 bg-pink-600 text-white rounded-full"
              >
                Continue Shopping <ArrowRight className="ml-2" size={18} />
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row gap-6 p-6 border rounded-3xl hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded-2xl"
                />

                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    Crafted by {item.artisan}
                  </p>

                  <div className="mt-4 flex items-center gap-6">
                    {/* Quantity */}
                    <div className="flex items-center border rounded-full">
                      <button
                        onClick={() => updateQty(item.id, "dec")}
                        className="px-3 py-1"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-4 text-sm">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, "inc")}
                        className="px-3 py-1"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Price */}
                    <span className="font-semibold">
                      ₹{item.price * item.qty}
                    </span>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-pink-600 hover:text-pink-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT – SUMMARY */}
        <div className="bg-pink-50 p-8 rounded-3xl border border-pink-100 h-fit">
          <h3 className="text-2xl font-semibold mb-6">Order Summary</h3>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>

            <div className="flex justify-between">
              <span>Personalization</span>
              <span>Calculated at checkout</span>
            </div>

            <hr className="border-pink-200" />

            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>₹{subtotal}</span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="block text-center mt-8 px-6 py-3 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition"
          >
            Proceed to Checkout
          </Link>

          <p className="mt-4 text-xs text-gray-600 text-center">
            Secure checkout • Ethical sourcing • Made with love
          </p>
        </div>
      </section>
    </div>
  );
}
