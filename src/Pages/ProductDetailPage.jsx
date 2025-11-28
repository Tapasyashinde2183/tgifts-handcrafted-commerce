import React, { useState } from 'react';
import { Heart, ShoppingBag, Star, Truck, RefreshCw, Shield,  } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);

  // ⭐ REAL IMAGES (including your uploaded file)
  const images = [
    "https://craftdeals.in/wp-content/uploads/2024/05/sqr-PXL_20240509_113204294.webp",
    "https://dimestore.in/cdn/shop/products/41r7e7uqP6L.jpg",
    "https://craftdeals.in/wp-content/uploads/2024/05/low-PXL_20240509_113334046-scaled.webp",
    "https://images.meesho.com/images/products/121347693/tkilf_512.webp?width=512"
  ];

  const reviews = [
    { name: "Priya Sharma", rating: 5, comment: "Absolutely stunning craftsmanship! Worth every penny.", date: "2 days ago" },
    { name: "Rahul Mehta", rating: 4, comment: "Beautiful piece. Delivery was on time and packaging was eco-friendly.", date: "1 week ago" }
  ];

  return (
    <section className="py-16 px-6 bg-[#faf9f7]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left: Images */}
          <div className="space-y-6">

            {/* Main Image */}
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg aspect-square">
              <img
                src={images[selectedImage]}
                alt="Product"
                className="w-full h-full object-cover"
              />

              {/* Wishlist Heart */}
              <button
                onClick={() => setWishlist(!wishlist)}
                className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-md hover:scale-110 transition"
              >
                <Heart className={`w-6 h-6 ${wishlist ? 'fill-pink-600 text-pink-600' : 'text-gray-600'}`} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-2xl overflow-hidden ring-2 ring-offset-4 ${selectedImage === i ? 'ring-pink-600' : 'ring-transparent'
                    } transition-all`}
                >
                  <img
                    src={img}
                    alt="Thumbnail"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                Handcrafted Wooden Jewelry Box Set
              </h1>
              <p className="text-lg text-gray-600 mt-2">by <span className="font-medium text-pink-600">Rajesh Kumar</span> • Rajasthan, India</p>

              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-600">(48 reviews)</span>
              </div>

              <div className="mt-6">
                <span className="text-4xl font-bold text-gray-900">₹1,299</span>
                <span className="text-lg text-gray-500 line-through ml-3">₹1,999</span>
                <span className="ml-3 px-3 py-1 bg-pink-100 text-pink-700 text-sm font-medium rounded-full">35% OFF</span>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed">
              Exquisite hand-carved wooden jewelry box set made from sustainable sheesham wood.
              Features intricate floral motifs inspired by Rajasthani heritage.
              Perfect for gifting or adding timeless elegance to your dressing table.
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-200">
              <div className="text-center">
                <Truck className="w-8 h-8 mx-auto text-pink-600 mb-2" />
                <p className="text-xs text-gray-600">Free Delivery</p>
              </div>
              <div className="text-center">
                <RefreshCw className="w-8 h-8 mx-auto text-pink-600 mb-2" />
                <p className="text-xs text-gray-600">7-Day Returns</p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 mx-auto text-pink-600 mb-2" />
                <p className="text-xs text-gray-600">Authenticity Guaranteed</p>
              </div>
            </div>

            {/* Customization & Quantity */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Personalization (Optional)</label>
                <input
                  type="text"
                  placeholder="Add name or short message (up to 15 characters)"
                  className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-pink-600 focus:border-transparent outline-none transition"
                />
                <p className="text-xs text-gray-500 mt-2">+₹199 • Takes 3 extra days</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center border border-gray-300 rounded-2xl">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-5 py-4 hover:bg-gray-50 transition">-</button>
                  <span className="px-8 font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-5 py-4 hover:bg-gray-50 transition">+</button>
                </div>
                <Link to="/cart" className="flex-1">
                  <button className="w-full py-5 bg-pink-600 text-white font-medium text-lg rounded-2xl hover:bg-pink-700 hover:shadow-xl transition-all flex items-center justify-center gap-3">
                    <ShoppingBag className="w-6 h-6" />
                    Add to Cart
                  </button>
                </Link>

                <button className="px-6 py-5 bg-white border-2 border-pink-600 text-pink-600 font-medium rounded-2xl hover:bg-pink-50 transition">
                  Buy Now
                </button>
              </div>
            </div>

            {/* Highlights */}
            <div className="bg-white rounded-3xl p-6 space-y-4">
              <h3 className="font-semibold text-gray-800">Product Highlights</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Handmade by master artisans from Rajasthan</li>
                <li>• Made from ethically sourced sheesham wood</li>
                <li>• Natural polish, no chemical lacquer</li>
                <li>• Includes velvet lining and brass lock</li>
                <li>• Supports rural artisan communities</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Customer Reviews</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-800">{review.name}</h4>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className={`w-5 h-5 ${j < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
