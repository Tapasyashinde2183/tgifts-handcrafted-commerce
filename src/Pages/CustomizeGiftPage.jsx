import React, { useState } from "react";
import { Upload, Type, Palette, Gift, Image as ImageIcon, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function CustomizeGiftPage() {
  const [customText, setCustomText] = useState("");
  const [fontColor, setFontColor] = useState("#d63179");
  const [fontSize, setFontSize] = useState(18);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [giftWrap, setGiftWrap] = useState(false);
  const [greetingCard, setGreetingCard] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const basePrice = 1299;
  const customizationPrice = customText ? 199 : 0;
  const giftWrapPrice = giftWrap ? 99 : 0;
  const greetingCardPrice = greetingCard ? 49 : 0;

  const total =
    (basePrice + customizationPrice + giftWrapPrice + greetingCardPrice) *
    quantity;

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedImage(URL.createObjectURL(file));
  };

  return (
    <section className="py-16 px-6 bg-[#faf9f7]">
      <div className="max-w-7xl mt-10  mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Customize Your Gift
          </h1>
          <p className="text-lg text-gray-600 mt-4">
            Add your personal touch to make this gift truly special.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT — LIVE PREVIEW */}
          <div className="p-8 rounded-3xl bg-white shadow-lg space-y-6 h-[60%]">
            <h2 className="text-2xl font-semibold text-gray-800">
              Live Preview
            </h2>

            <div className="relative  md:h-[500px] h-[490px] md:flex items-center justify-center ">
              {/* Product Base */}
              <img
                src="https://dimestore.in/cdn/shop/products/41r7e7uqP6L.jpg"
                alt="Product"
                className="md:h-[80%]"
              />

              {/* Text Overlay */}
              {customText && (
                <p
                  className="absolute"
                  style={{
                    bottom: "40px",
                    fontSize: `${fontSize}px`,
                    color: fontColor,
                    fontWeight: "600",
                  }}
                >
                  {customText}
                </p>
              )}

              {/* Image Overlay */}
              {uploadedImage && (
                <img
                  src={uploadedImage}
                  alt="Custom"
                  className="absolute w-28 h-28 bottom-5 right-5 object-cover rounded-xl shadow-md"
                />
              )}
            </div>
          </div>

          {/* RIGHT — CUSTOMIZATION OPTIONS */}
          <div className="space-y-10">
            {/* Personalization Box */}
            <div className="bg-white p-8 rounded-3xl shadow-sm space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <Type className="w-6 h-6 text-pink-600" />
                Add Personal Text
              </h2>

              <input
                type="text"
                placeholder="Enter name or short message"
                value={customText}
                maxLength={20}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-pink-600 outline-none transition"
              />

              <div className="flex items-center gap-6">
                <div>
                  <label className="text-sm font-medium">Font Size</label>
                  <input
                    type="range"
                    min="12"
                    max="40"
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className="w-full mt-2"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Font Color</label>
                  <input
                    type="color"
                    value={fontColor}
                    onChange={(e) => setFontColor(e.target.value)}
                    className="w-10 h-10 rounded-full border ml-4"
                  />
                </div>
              </div>

              <p className="text-sm text-gray-500">+₹199 personalization fee</p>
            </div>

            {/* Upload Image */}
            <div className="bg-white p-8 rounded-3xl shadow-sm space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-1 flex items-center gap-2">
                <ImageIcon className="w-6 h-6 text-pink-600" />
                Add Your Image
              </h2>

              <label className="cursor-pointer w-full border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center py-10 hover:border-pink-500 transition">
                <Upload className="w-10 h-10 text-gray-500" />
                <p className="text-gray-600 mt-3">Click to upload image</p>
                <input type="file" accept="image/*" hidden onChange={handleUpload} />
              </label>
            </div>

            {/* Gift Wrapping & Greeting Card */}
            <div className="bg-white p-8 rounded-3xl shadow-sm space-y-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Gift className="w-6 h-6 text-pink-600" />
                Add-Ons
              </h2>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={() => setGiftWrap(!giftWrap)}
                />
                <span className="text-gray-700">Gift Wrapping (+₹99)</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={greetingCard}
                  onChange={() => setGreetingCard(!greetingCard)}
                />
                <span className="text-gray-700">Greeting Card (+₹49)</span>
              </label>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="bg-white p-8 rounded-3xl shadow-sm space-y-6">
              <h2 className="text-xl font-semibold">Purchase</h2>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 bg-gray-200 rounded-xl"
                >
                  -
                </button>

                <span className="px-6 font-semibold">{quantity}</span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 bg-gray-200 rounded-xl"
                >
                  +
                </button>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold">₹{total.toLocaleString()}</p>
                  <Link to="/cart" >
                <button className="px-6 py-4 bg-pink-600 text-white rounded-full font-medium flex items-center gap-2 hover:bg-pink-700 transition">
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </button></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
