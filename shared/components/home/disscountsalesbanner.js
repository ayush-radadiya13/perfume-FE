import React from "react";

const DiscountSalesBanner = () => {
    return (
        <section
            className="w-full h-[80vh] bg-cover bg-center relative flex items-center"
            style={{
                backgroundImage: "url('/assest/salesbanner.png')",
            }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-xl text-white space-y-6">

                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                        Perfume Year-End Sale! <br />
                        <span className="font-bold">Up to 50% OFF</span>
                    </h1>

                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                        Discover an exquisite collection of premium perfumes at
                        unbelievable prices during our exclusive Perfume Sale!
                    </p>

                    <button className="bg-[#b86b3d] hover:bg-[#a55f36] transition px-6 py-3 rounded-full text-white text-sm font-medium">
                        Know More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default DiscountSalesBanner;
