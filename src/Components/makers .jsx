import React from 'react';
import { ArrowRight } from "lucide-react";
import { Link } from 'react-router-dom';
const makers = [
  {
    name: "Priya Sharma",
    craft: "Traditional Embroidery",
    location: "Rajasthan, India",
    image: "/Artist/em.jpg",
    quote: "Every stitch carries a story passed down through generations.",
  },
  {
    name: "Rajesh Kumar",
    craft: "Woodcarving & Joinery",
    location: "Karnataka, India",
    image: "https://cdn.pixabay.com/photo/2024/03/04/08/06/ai-generated-8612012_1280.png",
    quote: "Wood whispers its secrets only to patient hands.",
  },
  {
    name: "Anita Devi",
    craft: "Block Printing",
    location: "Gujarat, India",
    image: "/Artist/block making.jpg",
    quote: "Each block tells a tale of color, rhythm, and heritage.",
  },
  {
    name: "Vikram Singh",
    craft: "Brass & Copper Craft",
    location: "Uttar Pradesh, India",
    image: "https://cdn.shopify.com/s/files/1/0912/9966/files/20250710_1638_Rajasthani_Artisans_Hammering_Copper_remix_01jzt0aa1zew1vgt5z82d1x6xw_1.png?v=1757759487",
    quote: "Fire and hammer shape metal — love shapes legacy.",
  },
];

export default function MeetTheMakers() {
  return (
    <section className="py-10 px-6 bg-[#faf9f7] md:py-14">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[#065266] mb-4">
          Meet the Makers
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12 md:mb-16">
          Every gift begins with a story. Discover the skilled hands keeping India's craft heritage alive.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {makers.map((maker) => (
            <div
              key={maker.name}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              {/* Image Container */}
              <div className="aspect-w-3 aspect-h-4 relative overflow-hidden">
                <img
                  src={maker.image}
                  alt={maker.name}
                  className=" md:h-96 w-full h-50 md:96 object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-10">
                  <p className="text-white text-lg md:text-xl font-light italic text-center px-6 leading-relaxed tracking-wide">
                    “{maker.quote}”
                  </p>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 text-left bg-white">
                <h3 className="text-xl font-semibold text-gray-800">
                  {maker.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{maker.craft}</p>
                <p className="text-xs text-gray-500 mt-2">Location: {maker.location}</p>
                <Link to="MakerDetailPage">
                <button className="mt-6 w-full py-3 bg-white border border-gray-200 rounded-full text-pink-600 font-medium text-sm hover:bg-pink-50 hover:border-pink-300 transition-all duration-300">
                  Read Story
                </button></Link>
              </div>
            </div>
          ))}
          {/* EXPLORE MORE BUTTON */}
        <div className="mt-10 flex justify-center">
          <a
            href="/MakerDetailPage"
            className="px-10 py-3 rounded-full bg-[#065266] text-white flex items-center justify-center gap-2 hover:bg-[#043c47] transition shadow-lg text-lg"
          >
            Know more stories
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}