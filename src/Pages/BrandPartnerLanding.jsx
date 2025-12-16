import React from "react";
import { ArrowRight, Gift, TrendingUp, Users, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function BrandPartnerLanding() {
  return (
    <section className="bg-[#faf9f7] min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER TAG */}
        <div className="text-center mt-10 mb-12">
          <span className="px-6 py-2 bg-[#065266] text-white text-sm rounded-full shadow-md">
            Brand Partnership
          </span>

          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-gray-900 mt-6">
            Partner with TGifts
          </h1>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            India’s fastest-growing digital gifting marketplace.  
            Join our premium digital gifting ecosystem and let your brand reach thousands of high-intent shoppers every day.
          </p>
        </div>

        {/* BENEFITS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: Gift,
              title: "Sell Digital Vouchers",
              desc: "Your brand vouchers directly integrated into our gifting flow.",
            },
            {
              icon: TrendingUp,
              title: "Boost Brand Visibility",
              desc: "Reach shoppers actively searching for premium gifting options.",
            },
            {
              icon: Users,
              title: "High-Intent Audience",
              desc: "Tap into festive, corporate, and premium consumer gifting.",
            },
            {
              icon: ShieldCheck,
              title: "Secure & Verified",
              desc: "We ensure smooth redemption and fraud-free transactions.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all flex flex-col items-start"
            >
              <item.icon className="w-10 h-10 text-pink-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA SECTION */}
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-800 mb-4">
            Become a Featured Partner
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            List your brand vouchers, unlock new revenue streams, and be part of India’s most design-led gifting journey.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {/* <Link to="/brand-partner/register">
              <button className="px-8 py-4 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition flex items-center gap-2 shadow-md">
                Get Started  
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link> */}

            <Link to="/VoucherListingPage">
              <button className="px-8 py-4 bg-white border border-[#065266] text-[#065266] rounded-full hover:bg-[#065266]/80 hover:text-white transition shadow-md">
                Explore Brand Vouchers
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
