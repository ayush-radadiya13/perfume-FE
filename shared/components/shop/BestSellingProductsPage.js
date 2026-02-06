"use client";

import React, { useState } from "react";

const products = [
    { id: 1, name: "Luxurious Elixir Rough", price: 220, rating: 4, reviews: 60, size: "100ml", image: "/assest/shop/1.png" },
    { id: 2, name: "The Golden Legacy", price: 160, rating: 5, reviews: 103, size: "100ml", image: "/assest/shop/2.png" },
    { id: 3, name: "Luxurious Elixir", price: 250, rating: 4, reviews: 90, size: "100ml", image: "/assest/shop/3.png" },
    { id: 4, name: "Luxurious Essence", price: 260, rating: 5, reviews: 212, size: "100ml", image: "/assest/shop/4.png" },
    { id: 5, name: "Aurum Aura", price: 200, rating: 4, reviews: 103, size: "100ml", image: "/assest/shop/5.png" },
    { id: 6, name: "Gleaming Gilt", price: 160, rating: 5, reviews: 103, size: "100ml", image: "/assest/shop/6.png" },
    { id: 7, name: "Gilded Elixir Rough", price: 170, rating: 4, reviews: 103, size: "100ml", image: "/assest/shop/7.png" },
    { id: 8, name: "Golden Luminary", price: 120, rating: 5, reviews: 103, size: "100ml", image: "/assest/shop/8.png" },
];

const BestSellingProductsPage = () => {
    const [sortBy, setSortBy] = useState("");

    return (
        <section className="w-full bg-black text-white py-16">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <h1 className="text-center text-3xl md:text-4xl font-medium text-[#c97a4a] mb-6">
                    Best Selling Products
                </h1>

                {/* Divider */}
                <div className="border-b border-[#c97a4a] mb-6"></div>

                {/* Filters */}
                <div className="flex flex-wrap items-center justify-between gap-6 mb-12 text-sm">

                    {/* Left Filters */}
                    <div className="flex flex-wrap gap-6 items-center">
                        <span className="text-gray-400">Filter by</span>

                        <select className="bg-black border border-gray-600 px-3 py-2 rounded">
                            <option>Collections</option>
                        </select>

                        <select className="bg-black border border-gray-600 px-3 py-2 rounded">
                            <option>Fragrance Families</option>
                        </select>

                        <select className="bg-black border border-gray-600 px-3 py-2 rounded">
                            <option>Gender</option>
                        </select>

                        <select className="bg-black border border-gray-600 px-3 py-2 rounded">
                            <option>Occasions</option>
                        </select>
                    </div>

                    {/* Right Sort */}
                    <div className="flex items-center gap-3">
                        <span className="text-gray-400">Sort by</span>
                        <select
                            className="bg-black border border-gray-600 px-3 py-2 rounded"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="">Featured</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {products.map((p) => (
                        <div
                            key={p.id}
                            className="bg-[#2f2f2f] rounded-xl p-6 hover:scale-105 transition"
                        >
                            <img
                                src={p.image}
                                alt={p.name}
                                className="w-full h-64 object-contain mb-4"
                            />

                            <h3 className="text-white text-base font-medium mb-2">
                                {p.name}
                            </h3>

                            {/* Rating */}
                            <div className="flex items-center gap-1 text-[#c97a4a] text-sm mb-2">
                                {"★".repeat(p.rating)}
                                {"☆".repeat(5 - p.rating)}
                                <span className="text-gray-400 ml-1">({p.reviews})</span>
                            </div>

                            {/* Price */}
                            <div className="flex items-center gap-3 text-sm">
                <span className="text-[#c97a4a] font-semibold">
                  ${p.price}.00
                </span>
                                <span className="text-gray-400">{p.size}</span>
                            </div>
                        </div>
                    ))}

                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-6 text-gray-400 mt-16">
                    <button className="text-xl">‹</button>
                    <span>Page 1 of 4</span>
                    <button className="text-xl">›</button>
                </div>

            </div>
        </section>
    );
};

export default BestSellingProductsPage;
