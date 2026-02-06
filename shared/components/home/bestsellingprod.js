"use client"
import React, { useRef } from "react";

const products = [
    { id: 1, name: "Luxurious Elixir Rough", price: "$ 220.00", size: "100ml", image: "/assest/bestproduct/best_1.png" },
    { id: 2, name: "The Golden Legacy", price: "$ 160.00", size: "100ml", image: "/assest/bestproduct/best_2.png" },
    { id: 3, name: "Luxurious Elixir", price: "$ 250.00", size: "100ml", image: "/assest/bestproduct/best_3.png" },
    { id: 4, name: "Luxurious Essence", price: "$ 260.00", size: "100ml", image: "/assest/bestproduct/best_4.png" },
    { id: 5, name: "Royal Oud", price: "$ 280.00", size: "100ml", image: "/assest/bestproduct/best_1.png" },
    { id: 6, name: "Midnight Gold", price: "$ 300.00", size: "100ml", image: "/assest/bestproduct/best_2.png" },
];

const BestSellingProducts = () => {
    const scrollRef = useRef(null);

    const scroll = (dir) => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({
            left: dir === "left" ? -320 : 320,
            behavior: "smooth",
        });
    };

    return (
        <section className="w-full bg-black py-20 relative">
            <div className="max-w-7xl mx-auto px-6 relative">

                {/* Heading */}
                <h2 className="text-center text-3xl md:text-4xl font-medium text-[#c97a4a] mb-12">
                    Best selling products
                </h2>

                {/* Left Arrow */}
                <button
                    onClick={() => scroll("left")}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hover:scale-110 transition"
                >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <button
                    onClick={() => scroll("right")}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hover:scale-110 transition"
                >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M9 6l6 6-6 6" />
                    </svg>
                </button>


                {/* Scroll Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-8 overflow-x-auto scroll-smooth no-scrollbar px-10"
                >
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="min-w-[270px] bg-[#2f2f2f] rounded-xl p-6 text-center hover:scale-105 transition duration-300"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-72 object-contain mb-6"
                            />

                            <h3 className="text-white text-lg font-medium mb-2">
                                {product.name}
                            </h3>

                            <div className="flex items-center justify-center gap-3 text-sm">
                <span className="text-[#c97a4a] font-semibold">
                  {product.price}
                </span>
                                <span className="text-gray-300">{product.size}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default BestSellingProducts;
