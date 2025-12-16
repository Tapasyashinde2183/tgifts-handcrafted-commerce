import React, { useState } from "react";
import { UploadCloud, Send, Building2, Phone, Mail, FileText } from "lucide-react";

export default function BulkQuote() {
  const [file, setFile] = useState(null);

  return (
    <section className="bg-[#faf9f7] min-h-screen py-16 px-6">
      <div className="max-w-5xl mt-10 mx-auto">

        {/* HERO */}
        <div className="text-center mb-12">
          <span className="px-6 py-2 bg-[#065266] text-white text-sm rounded-full">
            Corporate Inquiry
          </span>

          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-gray-800 mt-6">
            Request a Bulk Quote
          </h1>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Share your requirements, and our team will get back within 24 hours with pricing and customization options.
          </p>
        </div>

        {/* FORM CARD */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">

          {/* =========== FORM START =========== */}
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Company Name */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">Company Name</label>
              <div className="flex items-center bg-gray-50 border rounded-full px-4 py-3">
                <Building2 className="text-gray-500 w-5 h-5 mr-2" />
                <input
                  type="text"
                  placeholder="Enter your company name"
                  className="bg-transparent outline-none w-full"
                />
              </div>
            </div>

            {/* Contact Person */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">Contact Person</label>
              <input
                type="text"
                placeholder="Full Name"
                className="border bg-gray-50 rounded-full px-4 py-3 outline-none"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <div className="flex items-center bg-gray-50 border rounded-full px-4 py-3">
                <Mail className="text-gray-500 w-5 h-5 mr-2" />
                <input
                  type="email"
                  placeholder="email@company.com"
                  className="bg-transparent outline-none w-full"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">Phone Number</label>
              <div className="flex items-center bg-gray-50 border rounded-full px-4 py-3">
                <Phone className="text-gray-500 w-5 h-5 mr-2" />
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  className="bg-transparent outline-none w-full"
                />
              </div>
            </div>

            {/* Product Category */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-700">Product Category</label>
              <select className="border bg-gray-50 rounded-full px-4 py-3 outline-none">
                <option>Eco-friendly Gifts</option>
                <option>Festive Hampers</option>
                <option>Corporate Merchandise</option>
                <option>Desk Essentials</option>
                <option>Awards & Trophies</option>
                <option>Custom Apparel</option>
              </select>
            </div>

            {/* Quantity */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">Quantity</label>
              <input
                type="number"
                placeholder="e.g. 100 units"
                className="border bg-gray-50 rounded-full px-4 py-3 outline-none"
              />
            </div>

            {/* Budget */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">Estimated Budget</label>
              <input
                type="text"
                placeholder="e.g. ₹500 – ₹2000 per gift"
                className="border bg-gray-50 rounded-full px-4 py-3 outline-none"
              />
            </div>

            {/* Occasion */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-700">Occasion</label>
              <select className="border bg-gray-50 rounded-full px-4 py-3 outline-none">
                <option>Employee Welcome Kits</option>
                <option>Client Appreciation Gifts</option>
                <option>Festive Diwali Gifts</option>
                <option>Awards / Recognition</option>
                <option>Custom Branding</option>
              </select>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-700">Your Requirements</label>
              <textarea
                rows="4"
                placeholder="Describe customization needs, branding, personalization, packaging, delivery timeline…"
                className="border bg-gray-50 rounded-2xl px-4 py-3 outline-none"
              ></textarea>
            </div>

            {/* File Upload */}
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Upload Logo / Document (Optional)
              </label>

              <div className="border border-dashed border-gray-400 rounded-2xl p-6 text-center bg-gray-50">
                <UploadCloud className="w-10 h-10 text-gray-500 mx-auto mb-2" />

                <p className="text-sm text-gray-600 mb-2">
                  Upload PNG, JPG, PDF (max: 10MB)
                </p>

                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="hidden"
                  id="bulk-upload"
                />

                <label
                  htmlFor="bulk-upload"
                  className="px-6 py-2 bg-[#065266] text-white rounded-full text-sm cursor-pointer"
                >
                  {file ? file.name : "Choose File"}
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 flex justify-center">
              <button className="px-10 py-4 bg-pink-600 text-white rounded-full hover:bg-pink-700 flex items-center gap-2 shadow-md transition">
                <Send className="w-5 h-5" /> Submit Request
              </button>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}
