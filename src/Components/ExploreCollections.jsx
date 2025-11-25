import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const img = "/mnt/data/5671002a-a45a-4f8f-ab82-13d0aaac998f.png";

const collections = [
  { id: 1, title: "Home & Living", 
    desc: "Handmade charm crafted to elevate every corner", 
    img:"https://cdn.moolwan.com/0a0ca083-4c34-43c1-b558-7fb6f59754a4.webp" },
  { id: 2, title: "Fashion & Accessories",
     desc: "Wear art. Celebrate heritage.",
      img:"https://metiisto-fashion.com/wp-content/uploads/2021/03/General-Image-2-3-optimized.jpg" },
  { id: 3, title: "Gourmet & Hampers", 
    desc: "Curated edible delights, crafted with love", 
    img: "https://shakkr.in/cdn/shop/files/Shakkr_Diwali_Hamper_Range_5.jpg?v=1727864397&width=2048" },
  { id: 4, title: "Art & Decor", 
    desc: "Bring culture & craft into your space", 
    img :"https://srejonee.com/wp-content/uploads/2023/11/Handicrafts-Gifts.jpg"},
  { id: 5, title: "Personalized Keepsakes",
     desc: "Your story, handmade into reality",
      img :"https://res.cloudinary.com/purnesh/image/upload/w_540,f_auto/untitled-11616061781484.jpg"},
  { id: 6, title: "Corporate Gifting",
     desc: "Sustainable luxury designed to impress",
      img :"https://i0.wp.com/www.giftanaindia.com/wp-content/uploads/2025/05/corporate-gifts-giftana-india.jpeg"},
];

const ExploreCollections = () => {
  return (
    <section className="py-20 bg-[#faf7f5]">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[#065266]">
          Explore Collections
        </h2>
        <p className="mt-3 text-gray-600 text-lg">
          Handcrafted treasures for every occasion and recipient
        </p>

        {/* PROPER GRID (NO MORE BROKEN LAYOUT) */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {collections.map((item) => (
            <div
              key={item.id}
              className="relative rounded-3xl overflow-hidden shadow-lg group"
            >
              {/* IMAGE */}
              <div className="h-64 w-full">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

              {/* TEXT */}
              <div className="absolute bottom-6 left-6 text-left">
                <h3 className="text-2xl font-serif text-white font-semibold">
                  {item.title}
                </h3>
                <p className="text-white/90 text-sm max-w-xs mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* EXPLORE MORE BUTTON */}
        <div className="mt-14 flex justify-center">
            <Link to="FeaturedProductsPage">
          <button
            href="/collections"
            className="px-10 py-3 rounded-full bg-[#065266] text-white flex items-center gap-2 hover:bg-[#043c47] transition shadow-lg text-lg"
          >
            Explore More
            <ArrowRight className="w-5 h-5" />
          </button></Link>
        </div>
      </div>
    </section>
  );
};

export default ExploreCollections;
