import React from 'react';
import { ArrowLeft, MapPin, Heart, Instagram, Globe } from 'lucide-react';

export default function MakerDetailPage() {
    const maker = {
        name: "Priya Sharma",
        craft: "Traditional Embroidery",
        location: "Rajasthan, India",
        story: `For over 15 years, Priya has been breathing life into threads, turning simple fabric into stories of celebration, love, and tradition. 
      
    Trained by her grandmother in the delicate art of Rajasthani 'Gota Patti' and 'Zardozi' embroidery, Priya's hands move with the quiet confidence of someone who grew up surrounded by color, laughter, and the soft hum of women stitching together — not just cloth, but memories.
    
    "Every stitch I make carries the blessings of my ancestors," she says with a gentle smile. "When someone wears my work, they carry a piece of our village, our joy, and our heritage with them."`,
        philosophy: "I believe beauty lies in patience. A single motif can take hours — but that time is love made visible.",
        products: [
            { 
                name: "Hand-embroidered Dupatta",
                price: 2899,
                img: "https://www.vivarang.com/cdn/shop/files/Kanthadupattaredrose.jpg?v=1692688720"
            },
            { 
                name: "Zardozi Cushion Cover Set",
                price: 3599,
                img: "https://5.imimg.com/data5/ANDROID/Default/2025/5/511702804/MP/VS/SR/117957074/product-jpeg-500x500.jpg"
            },
            { 
                name: "Personalized Wedding Saree Pallu",
                price: 8499,
                img: "https://i.pinimg.com/736x/a3/d8/c1/a3d8c1e1e9fb11d5271db146cea20ba4.jpg"
            },
            { 
                name: "Floral Toran (Door Hanging)",
                price: 1799,
                img: "https://5.imimg.com/data5/SELLER/Default/2023/12/370477823/VM/PY/RZ/73746638/indian-handmade-toran.png"
            },
        ],
        stats: {
            years: "15+",
            families: "8",
            women: "23",
            countries: "12"
        }
    };

    return (
        <section className="py-26 px-6 bg-[#faf9f7] ">
            <div className="max-w-7xl mx-auto">

                {/* Back Button */}
                {/* <button className="flex items-center gap-2 text-gray-600 hover:text-pink-600 transition mb-8">
                    <ArrowLeft className="w-5 h-5" />
                    <span className="text-sm font-medium">Back to Makers</span>
                </button> */}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Left: Portrait + Quote */}
                    <div className="space-y-8">
                        
                        {/* Portrait */}
                        <div className="relative rounded-3xl overflow-hidden shadow-xl">
                            <div className="w-full h-[510px] bg-gradient-to-br from-pink-100 to-amber-50 flex items-center justify-center rounded-3xl overflow-hidden">
                                
                                {/* ▼ REPLACED placeholder box with real image */}
                                <img 
                                    src="/Artist/em.jpg"
                                    className="w-80 h-96 object-cover rounded-xl"
                                />
                            </div>

                            {/* Quote Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8 text-white">
                                <p className="text-xl md:text-2xl font-light italic leading-relaxed">
                                    “{maker.philosophy}”
                                </p>
                            </div>

                            {/* Wishlist Heart */}
                            <button className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition">
                                <Heart className="w-6 h-6 text-gray-700 hover:fill-pink-600 hover:text-pink-600 transition" />
                            </button>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-4">
                            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg hover:bg-pink-50 transition">
                                <Instagram className="w-6 h-6 text-gray-700" />
                            </a>
                            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg hover:bg-pink-50 transition">
                                <Globe className="w-6 h-6 text-gray-700" />
                            </a>
                        </div>
                    </div>

                    {/* Right: Story & Details */}
                    <div className="space-y-10">

                        {/* Header */}
                        <div>
                            <h1 className="text-5xl md:text-6xl font-serif font-bold text-Secondcolor">
                                {maker.name}
                            </h1>

                            <div className="flex items-center gap-2 mt-3 font-serif text-pink-600">
                                <MapPin className="w-5 h-5" />
                                <span className="text-xl font-medium">{maker.location}</span>
                            </div>

                            <div className="mt-2 inline-block px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">
                                {maker.craft}
                            </div>
                        </div>

                        {/* Story */}
                        <div className="prose prose-lg text-gray-700 leading-relaxed space-y-6">
                            {maker.story.split('\n\n').map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-gray-200 font-serif">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-pink-600">{maker.stats.years}</div>
                                <p className="text-sm text-gray-600 mt-1">Years Crafting</p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-pink-600">{maker.stats.families}</div>
                                <p className="text-sm text-gray-600 mt-1">Generations</p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-pink-600">{maker.stats.women}</div>
                                <p className="text-sm text-gray-600 mt-1">Women Empowered</p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-pink-600">{maker.stats.countries}</div>
                                <p className="text-sm text-gray-600 mt-1">Countries Reached</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* ▼ Handcrafted Grid BELOW main content */}
            <div className="mt-10">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 font-serif">
                    Handcrafted by {maker.name.split(' ')[0]}
                </h3>

                <div className="grid grid-cols-2 md:grid md:grid-cols-4 gap-5">
                    {maker.products.map((product, i) => (
                        <div
                            key={i}
                            className="bg-Maincolor/10 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer h-[260px] md:h-[360px] flex flex-col justify-between "
                        >
                            {/* Product Image */}
                            <img
                                src={product.img}
                                className="w-full h-[120px]  md:h-[220px] object-cover rounded-xl mb-4 "
                            />

                            {/* Product Name */}
                            <p className="font-medium text-gray-800 text-sm line-clamp-2">{product.name}</p>

                            {/* Price */}
                            <p className="text-lg font-bold text-gray-900 mt-1">₹{product.price.toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 py-6">
                <button className="md:px-5 md:py-4 px-3 bg-pink-600 text-white font-medium text-lg rounded-full hover:bg-pink-700 hover:shadow-xl transition-all flex items-center gap-3">
                    Shop {maker.name.split(' ')[0]}'s Collection
                </button>

                <button className="md:px-5 md:py-4 px-3 py-2 bg-white border-2 border-pink-600 text-pink-600 font-medium text-lg rounded-full hover:bg-pink-50 transition">
                    Contact Maker
                </button>
            </div>

        </section>
    );
}
