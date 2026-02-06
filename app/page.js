import React from "react";
import Navbar from "@/shared/components/home/header";
import WelcomeNote from "@/shared/components/home/welocmenote";
import CoreValues from "@/shared/components/home/corevalues";
import BestSellingProducts from "@/shared/components/home/bestsellingprod";
import OurCollections from "@/shared/components/home/ourcollection";
import DiscountSalesBanner from "@/shared/components/home/disscountsalesbanner";
import Footer from "@/shared/components/home/footer";
import Link from "next/link";


const PerfumeDashboard = () => {
    return (
        <div>
        <Navbar/>
        <section className="w-full min-h-screen bg-black flex items-center">
            <div className="max-w-8xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-10">

                {/* Left Content */}
                <div className="text-white space-y-6">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight">
                        Elevate Your Spirit with <br />
                        <span className="font-medium">Victory Scented Fragrances!</span>
                    </h1>

                    <p className="text-gray-300 text-base md:text-lg max-w-md">
                        Shop now and embrace the sweet smell of victory <br />
                        with Local Face.
                    </p>

                    <Link href="/shop">
                        <button className="bg-[#b86b3d] hover:bg-[#a55f36] transition px-6 py-3 rounded-full text-white text-sm font-medium">
                            Shop Now
                        </button>
                    </Link>

                </div>

                {/* Right Image */}
                <div className="flex justify-center md:justify-end">
                    <img
                        src="/assest/dashbaord_perfume.png"
                        alt="Perfume Bottle"
                        className="max-w-xs md:max-w-md lg:max-w-lg drop-shadow-2xl"
                    />
                </div>

            </div>
        </section>
            <WelcomeNote/>
            <CoreValues/>
            <BestSellingProducts/>
            <OurCollections/>
            <DiscountSalesBanner/>
            <Footer/>
        </div>

    );
};

export default PerfumeDashboard;
