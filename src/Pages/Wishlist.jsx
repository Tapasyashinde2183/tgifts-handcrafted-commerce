import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, ShoppingCart, ArrowRight } from "lucide-react";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: "Handcrafted Wooden Pen Stand",
      artisan: "Rajesh Kumar",
      price: 899,
      image: "https://nutcaseshop.com/cdn/shop/products/NC-CUS-ENGRVBOX-0014b.jpg?v=1669357967",
    },
    {
      id: 2,
      name: "Personalized Fabric Tote Bag",
      artisan: "Priya Sharma",
      price: 1299,
      image: "https://www.saaboo.com/cdn/shop/files/5_b33d3e19-8fbd-4d78-bb4c-3849fd39c3d4.jpg?v=1702977760",
    },
  ]);

  const removeItem = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="bg-white text-gray-800">

      {/* ================= HERO ================= */}
      <section className="bg-pink-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <Heart className="mx-auto mb-4" size={36} />
          <h1 className="text-4xl font-bold">Your Wishlist</h1>
          <p className="mt-2 text-white/90">
            Handpicked treasures you love
          </p>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        {wishlist.length === 0 ? (
          /* Empty State */
          <div className="text-center py-24 border rounded-3xl">
            <Heart className="mx-auto mb-6 text-pink-400" size={48} />
            <p className="text-gray-600 mb-6">
              Your wishlist is currently empty.
            </p>
            <Link
              to="/FeaturedProductsPage"
              className="inline-flex items-center px-6 py-3 bg-pink-600 text-white rounded-full"
            >
              Explore Handmade Gifts <ArrowRight className="ml-2" size={18} />
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="border rounded-3xl overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="font-semibold text-lg">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Crafted by {item.artisan}
                  </p>

                  <div className="mt-4 flex justify-between items-center">
                    <span className="font-semibold text-Maincolor">
                      ₹{item.price}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500"
                        title="Remove"
                      >
                        <Trash2 size={18} />
                      </button>

                      <Link
                        to="/cart"
                        className="flex items-center gap-1 text-sm text-pink-600 hover:underline"
                      >
                        <ShoppingCart size={16} /> Add to Cart
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </section>

      {/* ================= CTA ================= */}
      <section className="bg-pink-50 py-16 text-center">
        <h2 className="text-2xl font-semibold">
          Gifts That Feel Personal
        </h2>
        <p className="mt-3 text-gray-600">
          Save your favorites and make them truly yours.
        </p>
        <Link
          to="/FeaturedProductsPage"
          className="inline-block mt-6 px-8 py-3 bg-pink-600 text-white rounded-full"
        >
          Continue Shopping
        </Link>
      </section>

    </div>
  );
}
