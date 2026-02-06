import React from "react";

const WelcomeNote = () => {
    return (
        <section
            className="w-full h-[70vh] flex items-center justify-center bg-cover bg-center relative"
            style={{
                backgroundImage: "url('/assest/welcome note.png')",
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/70"></div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-[#c97a4a] text-3xl md:text-4xl font-medium mb-6">
                    Welcome to Local Face
                </h2>

                <p className="text-gray-200 text-md md:text-xl leading-relaxed">
                    Welcome to Local Face Perfumes, where the spirit of victory and triumph
                    come alive through scents that empower and inspire. Our curated
                    collection, aptly named "Victory Scented," is a celebration of success
                    and elegance, designed to unleash your victorious essence. Indulge in
                    the sweet taste of triumph with captivating fragrances that tell the
                    tale of your achievements. At Local Face, we believe that every victory
                    deserves a signature scent, and we are dedicated to providing
                    unforgettable fragrances that elevate your spirit and empower your
                    journey.
                </p>
            </div>
        </section>
    );
};

export default WelcomeNote;
