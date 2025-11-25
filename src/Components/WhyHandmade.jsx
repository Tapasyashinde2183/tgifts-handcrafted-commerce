import React from "react";
import { Link } from "react-router-dom";

import {
  Leaf,
  Users,
  Palette,
  Package,
  Award,
} from "lucide-react";

const features = [
  {
    icon: <Leaf className="w-6 h-6 text-[#d63179] hover:text-white " />,
    title: "Eco-Friendly Materials",
    desc: "Sustainable materials sourced responsibly",
  },
  {
    icon: <Users className="w-6 h-6 text-[#d63179] hover:text-white" />,
    title: "Indian Artisans",
    desc: "Supporting local craftspeople and communities",
  },
  {
    icon: <Palette className="w-6 h-6 text-[#d63179] hover:text-white " />,
    title: "Fully Customizable",
    desc: "Personalize every detail to your liking",
  },
  {
    icon: <Package className="w-6 h-6 text-[#d63179]
    hover:text-white" />,
    title: "Luxury Eco Packaging",
    desc: "Beautiful, sustainable gift packaging",
  },
  {
    icon: <Award className="w-6 h-6 text-[#d63179]
    hover:text-white" />,
    title: "Authenticity Certified",
    desc: "Every piece is genuinely handcrafted",
  },
];

const WhyHandmade = () => {
  return (
    <section className="py-20 bg-[#faf7f5]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[#065266]">
          Why Handmade Matters
        </h2>

        <p className="mt-6 text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
          In a world full of mass-produced sameness, handmade gifts bring meaning
          back to every moment. Each creation is crafted with patience, intention,
          and artistry — infused with genuine human emotion.
        </p>

        {/* Features Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-2xl p-6 bg-white/60 backdrop-blur-md shadow-sm border border-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon Section */}
              <div className="w-14 h-14 mx-auto rounded-full bg-pink-50 hover:bg-Maincolor/60  flex items-center justify-center mb-4 group-hover:scale-110 transition">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-[#065266]">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
         <div className="mt-10 flex justify-center">

                <Link to="/SellerRegistration">
                  <button                    href="/collections"
                    className="px-10 py-3 rounded-full bg-[#065266] text-white flex items-center justify-center gap-2 hover:bg-[#043c47] transition shadow-lg text-lg"
                  >
                    Become Artisans
                    
                  </button></Link>
                </div>
      </div>
    </section>
  );
};

export default WhyHandmade;
