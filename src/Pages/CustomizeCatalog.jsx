import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Sliders,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function CustomizeCatalog() {
  const initialProducts = [
    {
      id: 1,
      title: "Handcrafted Wooden Box Set",
      maker: "Rajesh Kumar",
      price: 1299,
      img: "https://nutcaseshop.com/cdn/shop/products/NC-CUS-ENGRVBOX-0014b.jpg?v=1669357967",
      occasions: ["Wedding", "Corporate"],
      material: "Wood",
      popularity: 95,
    },
    {
      id: 2,
      title: "Personalized Gift Hamper",
      maker: "Meera Reddy",
      price: 2499,
      img: "https://static-assets-prod.fnp.com/images/pr/m/v300/personalised-office-essentials-gift-combo.jpg",
      occasions: ["Birthday", "Festival"],
      material: "Mixed",
      popularity: 78,
    },
    {
      id: 3,
      title: "Artisan Decorative Plate (Madhubani)",
      maker: "Sita Devi",
      price: 1799,
      img: "https://i.etsystatic.com/25338777/r/il/d61e46/6053065237/il_1080xN.6053065237_ic9b.jpg",
      occasions: ["Festival", "Anniversary"],
      material: "Ceramic",
      popularity: 83,
    },
    {
      id: 4,
      title: "Eco Corporate Gift Set",
      maker: "Corporate",
      price: 3999,
      img: "https://regalcorporategift.com/wp-content/uploads/2024/06/bamboo-gifts-img.jpg",
      occasions: ["Corporate"],
      material: "Eco",
      popularity: 88,
    },
    {
      id: 5,
      title: "Handmade Jewelry Box",
      maker: "Priya Sharma",
      price: 999,
      img: "https://apkamart.com/cdn/shop/files/20230807_190707.jpg?v=1691485460",
      occasions: ["Anniversary", "Wedding"],
      material: "Wood",
      popularity: 91,
    },
    {
      id: 6,
      title: "Gourmet Hampers (Assorted)",
      maker: "Vendors",
      price: 2199,
      img: "https://khoyamithai.com/cdn/shop/files/05_0295f8d8-c2d6-4304-997a-071043a3e300.jpg?v=1758863577&width=3000",
      occasions: ["Birthday", "Festival"],
      material: "Food",
      popularity: 76,
    },
    {
      id: 7,
      title: "Personalized Photo Frame",
      maker: "Amit Singh",
      price: 899,
      img: "https://vignettestore.in/wp-content/uploads/2024/12/family-frame.jpg",
      occasions: ["Birthday", "Anniversary"],
      material: "Wood",
      popularity: 80,
    },
    {
      id: 8,
      title: "Silk Scarf (Embroidered)",
      maker: "Lakshmi Iyer",
      price: 1999,
      img: "https://sinocultural.com/cdn/shop/files/Su_Embroidery_Handmade_Wind_Chime_Silk_Scarf_155_35_-_SinoCultural-2484070.jpg?v=1744195179&width=700",
      occasions: ["Festival", "Wedding"],
      material: "Fabric",
      popularity: 70,
    },
  ];

  const [products] = useState(initialProducts);

  const [search, setSearch] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [selectedMaterial, setSelectedMaterial] = useState("All");
  const [priceRange, setPriceRange] = useState(5000);
  const [sortBy, setSortBy] = useState("popular");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [page, setPage] = useState(1);
  const perPage = 8;

  const occasions = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.occasions))),
    [products]
  );

  const materials = useMemo(
    () => Array.from(new Set(products.map((p) => p.material))),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= priceRange);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.maker.toLowerCase().includes(q)
      );
    }

    if (selectedOccasion !== "All") {
      list = list.filter((p) => p.occasions.includes(selectedOccasion));
    }

    if (selectedMaterial !== "All") {
      list = list.filter((p) => p.material === selectedMaterial);
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.popularity - a.popularity);

    return list;
  }, [products, search, selectedOccasion, selectedMaterial, priceRange, sortBy]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  const FilterSidebar = (
    <aside className="w-72 bg-white h-full p-6 overflow-y-auto">
      {/* Occasion */}
      <h4 className="font-semibold text-gray-800 mb-3">Occasion</h4>
      <div className="flex flex-col gap-2 mb-4">
        <button
          onClick={() => {
            setSelectedOccasion("All");
            setPage(1);
          }}
          className={`text-sm text-left px-3 py-2 rounded-lg ${
            selectedOccasion === "All"
              ? "bg-pink-50 text-pink-700"
              : "hover:bg-gray-50"
          }`}
        >
          All
        </button>
        {occasions.map((o) => (
          <button
            key={o}
            onClick={() => {
              setSelectedOccasion(o);
              setPage(1);
            }}
            className={`text-sm text-left px-3 py-2 rounded-lg ${
              selectedOccasion === o
                ? "bg-pink-50 text-pink-700"
                : "hover:bg-gray-50"
            }`}
          >
            {o}
          </button>
        ))}
      </div>

      {/* Material */}
      <h4 className="font-semibold text-gray-800 mb-3">Material</h4>
      <div className="flex flex-col gap-2 mb-4">
        <button
          onClick={() => {
            setSelectedMaterial("All");
            setPage(1);
          }}
          className={`text-sm text-left px-3 py-2 rounded-lg ${
            selectedMaterial === "All"
              ? "bg-pink-50 text-pink-700"
              : "hover:bg-gray-50"
          }`}
        >
          All
        </button>
        {materials.map((m) => (
          <button
            key={m}
            onClick={() => {
              setSelectedMaterial(m);
              setPage(1);
            }}
            className={`text-sm text-left px-3 py-2 rounded-lg ${
              selectedMaterial === m
                ? "bg-pink-50 text-pink-700"
                : "hover:bg-gray-50"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Price Slider */}
      <h4 className="font-semibold text-gray-800 mb-3">
        Max Price: ₹{priceRange}
      </h4>
      <input
        type="range"
        min={500}
        max={10000}
        step={100}
        value={priceRange}
        onChange={(e) => {
          setPriceRange(Number(e.target.value));
          setPage(1);
        }}
        className="w-full"
      />

      <div className="mt-6 flex gap-2">
        <button
          onClick={() => {
            setSelectedOccasion("All");
            setSelectedMaterial("All");
            setPriceRange(10000);
            setSearch("");
            setSortBy("popular");
            setPage(1);
          }}
          className="px-4 py-2 bg-white border rounded-full text-sm"
        >
          Reset
        </button>

        <button
          onClick={() => setIsFilterOpen(false)}
          className="px-4 py-2 bg-pink-600 text-white rounded-full text-sm"
        >
          Apply
        </button>
      </div>
    </aside>
  );

  return (
    <section className="py-12 px-4 bg-[#faf9f7] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-semibold text-[#065266]">
              Customize Gifts — Catalog
            </h1>
            <p className="text-gray-600 mt-1">
              Browse customizable handcrafted gifts. Click "Customize" to personalize.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by product or maker"
                className="pl-10 pr-4 py-2 rounded-full border border-gray-200 w-60 md:w-72"
              />
            </div>

            {/* Mobile filter */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="md:hidden px-4 py-2 bg-white border rounded-full flex items-center gap-2"
            >
              <Filter size={16} />
              Filters
            </button>

            {/* Desktop indicator */}
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
              <Filter size={16} />
              <span>Filters</span>
            </div>
          </div>
        </div>

        {/* Layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop sidebar */}
          <div className="hidden lg:block bg-white rounded-3xl p-6 shadow-sm h-max">
            {FilterSidebar}
          </div>

          {/* Product grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {visible.map((p) => (
                <div
                  key={p.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/80 px-3 py-1 text-xs rounded-full">
                      {p.material}
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                      {p.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">by {p.maker}</p>

                    <div className="mt-3 h-10 text-sm text-gray-600">
                      <span className="text-pink-600 font-medium">Personalize:</span>{" "}
                      Add name, choose color & wrap
                    </div>

                    {/* Customize button */}
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold text-gray-900">
                          ₹{p.price}
                        </p>
                        <p className="text-xs text-gray-500">
                          Free shipping over ₹2,000
                        </p>
                      </div>

                      {/* 🔥 FIXED LINK */}
                      <Link to="/CustomizeGiftPage">
                        <button className="px-4 py-2 bg-pink-600 text-white rounded-full text-sm flex items-center gap-2">
                          <Sliders className="w-4 h-4" />
                          Customize
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}

              {visible.length === 0 && (
                <div className="col-span-3 bg-white p-8 rounded-3xl text-center text-gray-600">
                  No items match your filters.
                </div>
              )}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600">
                Showing {(page - 1) * perPage + 1}–
                {Math.min(page * perPage, filtered.length)} of {filtered.length} items
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-2 rounded-full bg-white border disabled:opacity-50"
                >
                  <ChevronLeft />
                </button>

                <div className="px-3 py-2 bg-white border rounded-full text-sm">
                  {page} / {pages}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(pages, p + 1))}
                  disabled={page === pages}
                  className="px-3 py-2 rounded-full bg-white border disabled:opacity-50"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE FILTER DRAWER */}
        {isFilterOpen && (
          <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
            <div className="w-72 bg-white h-full shadow-xl p-6 relative">
              <button
                className="absolute right-4 top-4 text-gray-700"
                onClick={() => setIsFilterOpen(false)}
              >
                <X size={22} />
              </button>

              <h2 className="text-xl font-semibold mb-6 text-[#065266]">Filters</h2>

              {FilterSidebar}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
