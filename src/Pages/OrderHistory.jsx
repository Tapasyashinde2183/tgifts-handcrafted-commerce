import React from "react";
import { Link } from "react-router-dom";
import {
  Package,
  CheckCircle,
  Clock,
  Truck,
  ArrowRight,
} from "lucide-react";

export default function OrderHistory() {
  const orders = [
    {
      id: "TG-10245",
      date: "12 Aug 2025",
      status: "Delivered",
      statusIcon: CheckCircle,
      statusColor: "bg-green-100 text-green-700",
      total: 2198,
      items: [
        {
          name: "Handcrafted Wooden Pen Stand",
          artisan: "Rajesh Kumar",
          price: 899,
          image: "https://nutcaseshop.com/cdn/shop/products/NC-CUS-ENGRVBOX-0014b.jpg?v=1669357967",
        },
        {
          name: "Personalized Fabric Tote Bag",
          artisan: "Priya Sharma",
          price: 1299,
          image: "https://www.saaboo.com/cdn/shop/files/5_b33d3e19-8fbd-4d78-bb4c-3849fd39c3d4.jpg?v=1702977760",
        },
      ],
    },
    {
      id: "TG-10218",
      date: "02 Aug 2025",
      status: "In Transit",
      statusIcon: Truck,
      statusColor: "bg-blue-100 text-blue-700",
      total: 1299,
      items: [
        {
          name: "Block Printed Cushion Cover",
          artisan: "Anita Devi",
          price: 1299,
          image: "https://sumaavi.in/cdn/shop/files/HandBlockprintedCushionCover-Blue-Lotusdesign_1_1.webp?v=1693905676",
        },
      ],
    },
    {
      id: "TG-10192",
      date: "21 Jul 2025",
      status: "Processing",
      statusIcon: Clock,
      statusColor: "bg-yellow-100 text-yellow-700",
      total: 799,
      items: [
        {
          name: "Handmade Ceramic Mug",
          artisan: "Vikram Singh",
          price: 799,
          image: "https://m.media-amazon.com/images/I/61CA4OtLmGL._AC_UF350,350_QL80_.jpg",
        },
      ],
    },
  ];

  return (
    <div className="bg-white text-gray-800">

      {/* HERO */}
      <section className="bg-pink-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <Package className="mx-auto mb-4" size={36} />
          <h1 className="text-4xl font-bold">Your Orders</h1>
          <p className="mt-2 text-white/90">
            Every order tells a handmade story
          </p>
        </div>
      </section>

      {/* ORDERS */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-12">

        {orders.map((order) => {
          const StatusIcon = order.statusIcon;

          return (
            <div
              key={order.id}
              className="relative bg-white border rounded-3xl overflow-hidden hover:shadow-xl transition"
            >
              {/* Status Strip */}
              <div className={`absolute left-0 top-0 h-full w-2 ${order.statusColor.split(" ")[0]}`} />

              <div className="p-6 pl-8 space-y-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Order ID</p>
                    <p className="font-semibold">{order.id}</p>
                    <p className="text-sm text-gray-500">{order.date}</p>
                  </div>

                  <div className={`inline-flex items-center gap-2 px-4 py-1 rounded-full text-sm font-medium ${order.statusColor}`}>
                    <StatusIcon size={16} />
                    {order.status}
                  </div>

                  <div className="text-lg font-semibold text-Maincolor">
                    ₹{order.total}
                  </div>
                </div>

                {/* Items Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-4 bg-gray-50 rounded-2xl"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium leading-snug">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          Crafted by {item.artisan}
                        </p>
                        <p className="mt-1 font-medium">
                          ₹{item.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap justify-end gap-4 pt-4 border-t">
                  <Link
                    to="/cart"
                    className="px-6 py-2 text-sm border border-pink-600 text-pink-600 rounded-full hover:bg-pink-600 hover:text-white transition"
                  >
                    Reorder
                  </Link>
                  <Link
                    to={`/orders/${order.id}`}
                    className="px-6 py-2 text-sm bg-pink-600 text-white rounded-full flex items-center gap-1"
                  >
                    View Details <ArrowRight size={14} />
                  </Link>
                </div>

              </div>
            </div>
          );
        })}

      </section>

      {/* CTA */}
      <section className="bg-pink-50 py-16 text-center">
        <h2 className="text-2xl font-semibold">
          Handmade Moments, Delivered
        </h2>
        <p className="mt-3 text-gray-600">
          Thank you for supporting Indian artisans.
        </p>
        <Link
          to="/FeaturedProductsPage"
          className="inline-block mt-6 px-8 py-3 bg-pink-600 text-white rounded-full"
        >
          Explore More Gifts
        </Link>
      </section>

    </div>
  );
}
