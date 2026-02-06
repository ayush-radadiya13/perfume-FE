import React from "react";

const collections = [
    {
        id: 1,
        title: "Designer Delights Collection",
        image: "/assest/collection/1.png",
    },
    {
        id: 2,
        title: "Travel Essentials Collection",
        image: "/assest/collection/2.png",
    },
    {
        id: 3,
        title: "Special Occasions Collection",
        image: "/assest/collection/3.png",
    },
    {
        id: 4,
        title: "Seasonal Sensations Collection",
        image: "/assest/collection/4.png",
    },
    {
        id: 5,
        title: "Vintage Treasures Collection",
        image: "/assest/collection/5.png",
    },
    {
        id: 6,
        title: "Limited Edition Treasures",
        image: "/assest/collection/6.png",
    },
];

const OurCollections = () => {
    return (
        <section className="w-full bg-black py-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <h2 className="text-center text-3xl md:text-4xl font-medium text-[#c97a4a] mb-14">
                    Our Collections
                </h2>

                {/* Image based layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {collections.map((item) => (
                        <div
                            key={item.id}
                            className="relative overflow-hidden rounded-xl group"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                            {/* Text */}
                            <div className="absolute bottom-4 left-4 z-10">
                                <p className="text-white text-sm md:text-base font-medium">
                                    {item.title}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default OurCollections;
