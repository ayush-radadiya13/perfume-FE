import React from "react";

const CoreValues = () => {
    return (
        <section className="w-full bg-black py-20">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-14">

                {/* Left Image */}
                <div className="flex justify-center md:justify-start">
                    <img
                        src="/assest/corevalues.png"
                        alt="Core Values Perfume"
                        className="w-full max-w-md md:max-w-lg rounded-lg shadow-2xl"
                    />
                </div>

                {/* Right Content */}
                <div className="text-white">
                    <h2 className="text-3xl md:text-4xl font-medium mb-6">
                        Our Values
                    </h2>

                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                        At Local Face, our perfume retail store is built on a foundation of
                        passion and authenticity. We believe in celebrating the individuality
                        of every customer, providing a diverse collection of scents that
                        resonate with their unique personality and style. Our dedicated team
                        of fragrance enthusiasts is committed to creating a welcoming and
                        inclusive environment, where connections are forged, and inspiration
                        thrives.
                    </p>

                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                        Embracing sustainability and continuous learning, Local Face strives
                        to be more than just a shopping destination; we are a community that
                        inspires and empowers individuals on their fragrance journey.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default CoreValues;
