import React from "react";

const SpecialOffers = () => {
    return (
        <section className="w-full bg-black py-6">
            <div className="max-w-7xl mx-auto px-6 space-y-20">

                {/* Heading */}
                <h2 className="text-center text-3xl md:text-4xl font-medium text-white">
                    Special Offers
                </h2>

                {/* Offer 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">



                    {/* Image */}
                    <div>
                        <img
                            src="/assest/shop/discountimage1.png"
                            alt="Aqua Serenity"
                            className="w-full "
                        />
                    </div>


                    {/* Content */}
                    <div className="text-white space-y-6">
                        <h3 className="text-xl md:text-2xl">
                            Limited Time Offer: <span className="font-semibold">20% OFF</span><br />
                            on Aqua Serenity Perfume!
                        </h3>

                        <h4 className="text-2xl md:text-3xl font-semibold">
                            Aqua Serenity
                        </h4>

                        <p className="text-[#4fd1c5] text-lg font-medium">
                            Embrace the Tranquil Tides
                        </p>

                        <p className="text-gray-300 text-sm leading-relaxed max-w-md">
                            Immerse yourself in the calming embrace of Aqua Serenity, a
                            captivating fragrance that evokes the essence of water.
                        </p>

                        <button className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition">
                            Know More
                        </button>
                    </div>
                </div>

                {/* Offer 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

                    {/* Content */}
                    <div className="text-white space-y-6 order-2 md:order-1">
                        <h3 className="text-xl md:text-2xl">
                            Limited Time Offer: <span className="font-semibold">25% OFF</span><br />
                            on Golden Angel Perfume!
                        </h3>

                        <h4 className="text-2xl md:text-3xl font-semibold">
                            Golden Angel
                        </h4>

                        <p className="text-[#f6ad55] text-lg font-medium">
                            Unleash Your Divine Glow
                        </p>

                        <p className="text-gray-300 text-sm leading-relaxed max-w-md">
                            Indulge in the divine allure of Golden Angel, a fragrance that
                            embodies celestial elegance and radiance.
                        </p>

                        <button className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition">
                            Know More
                        </button>
                    </div>

                    {/* Image */}
                    <div className="order-1 md:order-2">
                        <img
                            src="/assest/shop/discountimage2.png"
                            alt="Golden Angel"
                            className="w-full "
                        />
                    </div>

                </div>

            </div>
        </section>
    );
};

export default SpecialOffers;
