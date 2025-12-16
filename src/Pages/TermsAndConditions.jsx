import React from "react";
import { FileText, ShieldCheck, ShoppingBag, RefreshCcw, Scale } from "lucide-react";

export default function TermsAndConditions() {
  return (
    <div className="bg-white text-gray-800">

      {/* ================= HERO ================= */}
      <section className="bg-pink-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm">
            Legal Information
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold">
            Terms & Conditions
          </h1>

          <p className="mt-4 max-w-3xl mx-auto text-white/90">
            These terms govern the use of TGifts and our services. By accessing
            or purchasing from our platform, you agree to the terms outlined
            below.
          </p>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="max-w-6xl mx-auto px-6 py-24 space-y-14">

        {/* Intro Card */}
        <div className="bg-pink-50 border border-pink-100 p-8 rounded-3xl">
          <p className="text-gray-700 leading-relaxed">
            TGifts (OPC) Pvt Ltd operates a curated handmade gifting platform
            connecting customers with skilled Indian artisans. All products are
            handcrafted, personalized, and may vary slightly due to their
            handmade nature.
          </p>
          <p className="mt-4 text-sm text-gray-600">
            CIN: <strong>U47912PN2025OPC237247</strong>
          </p>
        </div>

        {/* Section Grid */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Use of Platform */}
          <div className="p-8 border rounded-3xl hover:shadow-lg transition">
            <FileText className="text-pink-600" size={32} />
            <h3 className="mt-4 text-2xl font-semibold">Use of Platform</h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              You agree to use TGifts only for lawful purposes. Any misuse,
              fraudulent activity, or attempt to harm artisans, users, or the
              platform may result in account suspension or legal action.
            </p>
          </div>

          {/* Product Information */}
          <div className="p-8 border rounded-3xl hover:shadow-lg transition">
            <ShoppingBag className="text-pink-600" size={32} />
            <h3 className="mt-4 text-2xl font-semibold">Products & Craftsmanship</h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              All products are handmade and may have natural variations in
              color, texture, or finish. Such variations are not considered
              defects but part of the product’s authenticity.
            </p>
          </div>

          {/* Payments */}
          <div className="p-8 border rounded-3xl hover:shadow-lg transition">
            <ShieldCheck className="text-pink-600" size={32} />
            <h3 className="mt-4 text-2xl font-semibold">Payments & Pricing</h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              Prices are listed in INR and are inclusive of applicable taxes
              unless stated otherwise. TGifts reserves the right to change
              prices, offers, or availability without prior notice.
            </p>
          </div>

          {/* Returns */}
          <div className="p-8 border rounded-3xl hover:shadow-lg transition">
            <RefreshCcw className="text-pink-600" size={32} />
            <h3 className="mt-4 text-2xl font-semibold">Returns & Cancellations</h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              Due to the personalized and handmade nature of our products,
              returns or cancellations may be limited. Please review product
              details carefully before placing an order.
            </p>
          </div>

        </div>

        {/* Legal Section */}
        <div className="p-8 bg-gray-50 rounded-3xl">
          <Scale className="text-pink-600" size={32} />
          <h3 className="mt-4 text-2xl font-semibold">Legal Disclaimer</h3>
          <p className="mt-3 text-gray-600 text-sm leading-relaxed">
            TGifts shall not be liable for any indirect, incidental, or
            consequential damages arising from the use of our platform or
            products. All disputes shall be subject to the jurisdiction of
            courts in India.
          </p>
        </div>

        {/* Acceptance */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-gray-600 text-sm">
            By using TGifts, you acknowledge that you have read, understood,
            and agreed to these Terms & Conditions. We encourage you to revisit
            this page periodically for updates.
          </p>
        </div>

      </section>
    </div>
  );
}
