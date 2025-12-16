import React, { useState } from "react";
import { MapPin, Mail, Phone, MessageCircle, Heart } from "lucide-react";

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // API / email integration here
    console.log(form);
  };

  return (
    <div className="bg-white text-gray-800">

      {/* ================= HERO ================= */}
      <section className="bg-pink-600 text-white">
        <div className="max-w-6xl mx-auto mt-10 px-6 py-20 text-center">
          <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm">
            We’d love to hear from you
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-bold">
            Contact TGifts
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-white/90">
            Whether you’re a customer, artisan, or corporate partner —
            reach out and let’s create something meaningful together.
          </p>
        </div>
      </section>

      {/* ================= CONTACT CONTENT ================= */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16">

        {/* LEFT INFO */}
        <div>
          <h2 className="text-3xl font-semibold">
            Let’s Start a Conversation
          </h2>

          <p className="mt-4 text-gray-600 max-w-md">
            Every message matters to us. Our team will respond as soon as
            possible with care and attention.
          </p>

          <div className="mt-10 space-y-6 text-sm">

            <div className="flex items-center gap-4">
              <Mail className="text-pink-600" />
              <span>support@tgifts.in</span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-pink-600" />
              <span>+91 90000 00000</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-pink-600" />
              <span>Pune, Maharashtra, India</span>
            </div>

            <div className="flex items-center gap-4">
              <MessageCircle className="text-pink-600" />
              <span>WhatsApp Support Available</span>
            </div>

          </div>

          <div className="mt-12 p-6 bg-pink-50 rounded-2xl border border-pink-100">
            <p className="text-sm text-gray-700">
              <strong>CIN:</strong> 00000000000000
            </p>
            <p className="mt-2 text-sm text-gray-600">
              TGifts (OPC) Pvt Ltd
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border">

          <h3 className="text-2xl font-semibold mb-6">
            Send Us a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm font-medium mb-1">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                required
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="Tell us how we can help"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition"
            >
              Send Message
            </button>

          </form>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-pink-50 py-16 text-center">
        <h2 className="text-2xl font-semibold">
          Made with Care. Shared with Love.
        </h2>
        <p className="mt-3 text-gray-600">
          Thank you for supporting handmade and ethical gifting.
        </p>
        <p className="mt-4 text-sm text-gray-500 flex justify-center items-center gap-1">
          Made with <Heart className="w-4 h-4 text-pink-600" /> by TGifts
        </p>
      </section>

    </div>
  );
}
