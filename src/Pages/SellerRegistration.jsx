import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  UploadCloud,
  Store,
  Send,
  Package,
} from "lucide-react";

export default function SellerRegistration() {
  const [file, setFile] = useState(null);

  return (
    <section className="bg-gradient-to-b from-[#faf9f7] to-white min-h-screen mt-10 py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* ---------- HEADER ---------- */}
        <div className="text-center mb-16">
          <span className="px-7 py-2 bg-white/70 backdrop-blur-md shadow-sm text-[#065266] font-medium text-sm rounded-full border border-[#065266]/10">
            Become a Verified Seller
          </span>

          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-gray-900 mt-6 tracking-tight">
            Seller / Artisan Registration
          </h1>

          <p className="mt-4 text-[17px] text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Join our curated marketplace and showcase your handcrafted creations
            to thousands of customers & corporate buyers.
          </p>
        </div>

        {/* ---------- FORM CONTAINER ---------- */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-gray-100 p-8 md:p-12 transition hover:shadow-2xl">

          <form className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* FULL NAME */}
            <FormInput label="Full Name" icon={<User />} placeholder="Your full name" />

            {/* EMAIL */}
            <FormInput label="Email" icon={<Mail />} placeholder="you@example.com" type="email" />

            {/* PHONE */}
            <FormInput label="Phone Number" icon={<Phone />} placeholder="Your contact number" type="tel" />

            {/* CITY */}
            <FormInput label="City" icon={<MapPin />} placeholder="City / Town" />

            {/* SHOP NAME */}
            <div className="md:col-span-2">
              <FormInput
                label="Shop / Brand Name"
                icon={<Store />}
                placeholder="Your shop or brand name"
              />
            </div>

            {/* CATEGORY */}
            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">Product Category</label>
              <select className="border bg-gray-50 rounded-xl px-4 py-3 outline-none shadow-sm">
                <option>Handmade Gifts</option>
                <option>Corporate Gift Items</option>
                <option>Decor & Crafts</option>
                <option>Eco-friendly Products</option>
                <option>Food & Gourmet Products</option>
                <option>Clothing & Fabric Art</option>
              </select>
            </div>

            {/* PRODUCT RANGE */}
            <FormTextarea
              label="Product Range Offered"
              placeholder="Describe your product offerings, specialties, or unique styles…"
            />

            {/* MOQ */}
            <FormInput
              label="Minimum Order Quantity"
              icon={<Package />}
              placeholder="e.g., 10 pcs"
              type="number"
            />

            {/* DOCUMENT UPLOAD */}
            <div className="md:col-span-2">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Upload Business Document (GST / Artisan ID / Logo)
              </label>

              <div className="border border-dashed border-gray-300 rounded-2xl p-7 text-center bg-white/70 shadow-inner">
                <UploadCloud className="w-12 h-12 text-gray-500 mx-auto mb-3" />

                <p className="text-sm text-gray-600 mb-3">
                  PNG, JPG, PDF (Max 10MB)
                </p>

                <input
                  type="file"
                  id="upload-file"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files[0])}
                />

                <label
                  htmlFor="upload-file"
                  className="px-6 py-2 bg-[#065266] hover:bg-[#053743] text-white rounded-full text-sm cursor-pointer shadow transition"
                >
                  {file ? file.name : "Choose File"}
                </label>
              </div>
            </div>

            {/* ABOUT SECTION */}
            <FormTextarea
              label="Tell us about yourself / your craft"
              rows={4}
              placeholder="Share your story, experience, craftsmanship…"
              className="md:col-span-2"
            />

            {/* SUBMIT BUTTON */}
            <div className="md:col-span-2 flex justify-center mt-4">
              <button className="px-10 py-4 bg-gradient-to-r from-pink-600 to-[#065266] text-white rounded-full hover:shadow-xl hover:scale-[1.02] active:scale-95 transition flex items-center gap-2 text-lg font-medium">
                <Send className="w-5 h-5" /> Submit Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------
   REUSABLE FORM INPUT COMPONENT
----------------------------------- */

function FormInput({ label, icon, placeholder, type = "text" }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-pink-200 transition">
        <span className="text-gray-500 mr-3">{icon}</span>
        <input
          type={type}
          placeholder={placeholder}
          className="bg-transparent outline-none w-full text-gray-700"
        />
      </div>
    </div>
  );
}

function FormTextarea({ label, placeholder, rows = 3 }) {
  return (
    <div className="flex flex-col gap-2 md:col-span-2">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <textarea
        rows={rows}
        placeholder={placeholder}
        className="border bg-gray-50 rounded-2xl px-4 py-3 outline-none shadow-sm"
      ></textarea>
    </div>
  );
}
