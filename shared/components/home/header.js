import React from "react";

const Navbar = () => {
    return (
        <header className="w-full bg-black text-white">
            <div className="max-w-8xl mx-auto px-6 py-4 flex items-center justify-between">

                <div className="text-3xl font-bold text-[#c97a4a]">
                    Local Face
                </div>

                {/* Nav Links */}
                <nav className="hidden md:flex items-center gap-10 text-xl font-medium">
                    <a href="/" className="hover:text-gray-300 transition">Home</a>
                    <a href="/shop" className="hover:text-gray-300 transition">Shop</a>
                    <a href="/about" className="hover:text-gray-300 transition">About us</a>
                    <a href="/services" className="hover:text-gray-300 transition">Services</a>
                    <a href="/blog" className="hover:text-gray-300 transition">Blog</a>
                </nav>

                <div className="flex items-center gap-5">
                    <img
                        src="/assest/MagnifyingGlass.png"
                        alt="Search"
                        className="w-8 h-8 cursor-pointer"
                    />

                    <img
                        src="/assest/User.png"
                        alt="Search"
                        className="w-8 h-8 cursor-pointer"
                    />

                    <img
                        src="/assest/Heart.png"
                        alt="Search"
                        className="w-8 h-8 cursor-pointer"
                    />

                    <img
                        src="/assest/Handbag.png"
                        alt="Search"
                        className="w-8 h-8 cursor-pointer"
                    />
                </div>
            </div>
        </header>
    );
};

export default Navbar;
