import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Leaf,
  Users,
  Target,
  Eye,
  ArrowRight,
} from "lucide-react";

export default function AboutUs() {
  return (
    <div className="bg-white text-gray-800">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#fff1f6] to-white" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">

          <span className="inline-block px-4 py-1 rounded-full text-sm bg-Maincolor/10 text-Maincolor">
            Handmade • Ethical • Personal
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold ">
            Made by Hands.
            <br />
            <span className="text-Maincolor">Personalized by Heart.</span>
          </h1>

          <p className="mt-6  mx-auto text-gray-600 text-lg">
           We are building a thoughtful marketplace where Indian craftsmanship meets modern gifting. Every creation is made by skilled artisans who pour tradition, care, and intention into each detail. Our platform celebrates authenticity over mass production, offering gifts that are meaningful, sustainable, and deeply personal. By choosing handmade, you support ethical practices, eco-conscious materials, and the livelihoods of Indian craftspeople. Each product tells a story of heritage, creativity, and human connection—designed not just to be given, but to be felt. We believe the most memorable gifts are those made by hands and personalized by heart.
          </p>

          {/* <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Link
              to="/shop"
              className="px-6 py-3 bg-Maincolor text-white rounded-full"
            >
              Explore Gifts
            </Link>
            <Link
              to="/about"
              className="px-6 py-3 border border-Maincolor text-Maincolor rounded-full hover:bg-Maincolor hover:text-white transition"
            >
              Our Story
            </Link>
          </div> */}
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 rounded-3xl border hover:shadow-lg transition">
            <Heart className="mx-auto text-Maincolor" size={36} />
            <h3 className="mt-4 text-xl font-semibold">Craft with Emotion</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Every product is made slowly, intentionally, and with genuine
              human touch.
            </p>
          </div>

          <div className="p-8 rounded-3xl border hover:shadow-lg transition">
            <Leaf className="mx-auto text-Maincolor" size={36} />
            <h3 className="mt-4 text-xl font-semibold">Sustainable by Design</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Eco-friendly materials and responsible packaging guide every
              decision we make.
            </p>
          </div>

          <div className="p-8 rounded-3xl border hover:shadow-lg transition">
            <Users className="mx-auto text-Maincolor" size={36} />
            <h3 className="mt-4 text-xl font-semibold">Artisan First</h3>
            <p className="mt-2 text-gray-600 text-sm">
              We exist to empower Indian artisans and preserve cultural
              craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* ================= MISSION / VISION ================= */}
      <section className="bg-[#fafafa] py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">

          <div className="p-8 bg-white rounded-3xl shadow-sm">
            <Target className="text-Maincolor" size={32} />
            <h3 className="mt-4 text-2xl font-semibold">Our Mission</h3>
            <p className="mt-3 text-gray-600">
              To create a trusted platform where handcrafted gifts replace
              mass-produced products, while ensuring artisans earn fair value
              for their work.
            </p>
          </div>

          <div className="p-8 bg-white rounded-3xl shadow-sm">
            <Eye className="text-Maincolor" size={32} />
            <h3 className="mt-4 text-2xl font-semibold">Our Vision</h3>
            <p className="mt-3 text-gray-600">
              To become India’s most loved destination for sustainable,
              personalized gifting — globally recognized for authenticity and
              craftsmanship.
            </p>
          </div>

        </div>
      </section>

      {/* ================= GOALS ================= */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold text-center">Our Goals</h2>

        <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
          {[
            "Support 10,000+ Indian artisans",
            "Promote eco-conscious gifting",
            "Deliver personalized gifts at scale",
          ].map((goal, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border hover:shadow-lg transition"
            >
              <p className="font-medium">{goal}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="bg-[#fff1f6] py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-semibold">Our Team</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We are designers, technologists, and craft lovers working together
            to bring India’s handmade heritage into modern homes.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { name: "Tapasya Shinde", role: "Founder & Product Lead" },
              { name: "Design Team", role: "Brand & Experience" },
              { name: "Tech Team", role: "Platform & Innovation" },
            ].map((member, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-sm"
              >
                <h4 className="font-semibold">{member.name}</h4>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-3xl font-semibold">
          Thoughtful Gifts Begin with Purpose
        </h2>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          When you choose handmade, you support people, planet, and stories that
          matter.
        </p>

        <Link
          to="/customize"
          className="inline-block mt-8 px-8 py-3 bg-Maincolor text-white rounded-full"
        >
          Start Personalizing
        </Link>
      </section>

    </div>
  );
}
