import React from "react";
import Link from "next/link";


const Footer = () => {
    return (
        <footer className="w-full bg-black text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-16">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

                    {/* Newsletter */}
                    <div className="lg:col-span-2 space-y-4">
                        <h2 className="text-2xl font-bold text-[#c97a4a]">
                            Local Face
                        </h2>

                        <h3 className="text-lg font-medium text-white">
                            Subscribe to Our Newsletter:
                        </h3>

                        <p className="text-sm text-gray-400 max-w-sm">
                            Receive Updates on New Arrivals and <br />
                            Special Promotions!
                        </p>

                        <div className="flex items-center gap-3">
                            <input
                                type="email"
                                placeholder="Your email here"
                                className="bg-transparent border border-gray-600 px-4 py-2 rounded-full text-sm w-full max-w-xs focus:outline-none focus:border-[#c97a4a]"
                            />
                            <button className="bg-[#b86b3d] hover:bg-[#a55f36] transition px-5 py-2 rounded-full text-white text-sm">
                                Submit
                            </button>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-4 pt-4">
                            <img
                                src="/assest/footer/Twitter.png"
                                alt="Instagram"
                                className="w-8 h-8 cursor-pointer hover:scale-110 transition"
                            />
                            <img
                                src="/assest/footer/Facebook.png"
                                alt="Instagram"
                                className="w-8 h-8 cursor-pointer hover:scale-110 transition"
                            />
                            <img
                                src="/assest/footer/Linkedin.png"
                                alt="Instagram"
                                className="w-8 h-8 cursor-pointer hover:scale-110 transition"
                            />
                            <img
                                src="/assest/footer/Instagram.png"
                                alt="Instagram"
                                className="w-8 h-8 cursor-pointer hover:scale-110 transition"
                            />
                        </div>

                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-white font-medium mb-4">Categories</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/category/fashion" className="hover:text-[#c97a4a]">Fashion</Link></li>
                            <li><Link href="/category/jewelry" className="hover:text-[#c97a4a]">Jewelry</Link></li>
                            <li><Link href="/category/sports" className="hover:text-[#c97a4a]">Sports</Link></li>
                            <li><Link href="/category/electronics" className="hover:text-[#c97a4a]">Electronics</Link></li>
                            <li><Link href="/category/indoor" className="hover:text-[#c97a4a]">Indoor</Link></li>
                        </ul>
                    </div>


                    {/*<div>*/}
                    {/*    <h4 className="text-white font-medium mb-4">Shopping</h4>*/}
                    {/*    <ul className="space-y-2 text-sm">*/}
                    {/*        <li><Link href="/payments" className="hover:text-[#c97a4a]">Payments</Link></li>*/}
                    {/*        <li><Link href="/delivery-options" className="hover:text-[#c97a4a]">Delivery options</Link></li>*/}
                    {/*        <li><Link href="/buyer-protection" className="hover:text-[#c97a4a]">Buyer protection</Link></li>*/}
                    {/*    </ul>*/}
                    {/*</div>*/}


                    {/* Customer care */}
                    <div>
                        <h4 className="text-white font-medium mb-4">Customer care</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/help-center" className="hover:text-[#c97a4a]">Help center</Link></li>
                            <li><Link href="/terms-conditions" className="hover:text-[#c97a4a]">Terms & Conditions</Link></li>
                            <li><Link href="/privacy-policy" className="hover:text-[#c97a4a]">Privacy policy</Link></li>
                            <li><Link href="/returns-refund" className="hover:text-[#c97a4a]">Returns & refund</Link></li>
                            <li><Link href="/survey-feedback" className="hover:text-[#c97a4a]">Survey & feedback</Link></li>
                        </ul>
                    </div>


                    {/* Pages */}
                    <div>
                        <h4 className="text-white font-medium mb-4">Pages</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about-us" className="hover:text-[#c97a4a]">About Us</Link></li>
                            <li><Link href="/shop" className="hover:text-[#c97a4a]">Shop</Link></li>
                            <li><Link href="/contact-us" className="hover:text-[#c97a4a]">Contact Us</Link></li>
                            <li><Link href="/services" className="hover:text-[#c97a4a]">Services</Link></li>
                            <li><Link href="/blog" className="hover:text-[#c97a4a]">Blog</Link></li>
                        </ul>
                    </div>

                </div>

                {/* Divider */}
                <div className="border-t  mt-12 pt-6 text-center text-sm text-gray-400">
                    © 2023 Local Face Inc. All rights reserved
                </div>

            </div>
        </footer>
    );
};

export default Footer;
