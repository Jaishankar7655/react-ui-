import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black text-white py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">MONOCHROME.</h3>
                        <p className="text-grey-400 text-sm leading-relaxed">
                            Premium minimalist apparel for the modern individual. Designed for comfort, styled for life.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-base font-semibold mb-6">Shop</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-grey-400 text-sm hover:text-white transition-colors">All Products</a></li>
                            <li><a href="#" className="text-grey-400 text-sm hover:text-white transition-colors">New Arrivals</a></li>
                            <li><a href="#" className="text-grey-400 text-sm hover:text-white transition-colors">Accessories</a></li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div>
                        <h4 className="text-base font-semibold mb-6">Help</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-grey-400 text-sm hover:text-white transition-colors">FAQ</a></li>
                            <li><a href="#" className="text-grey-400 text-sm hover:text-white transition-colors">Shipping & Returns</a></li>
                            <li><a href="#" className="text-grey-400 text-sm hover:text-white transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-base font-semibold mb-6">Stay in the loop</h4>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="p-3 bg-grey-900 border border-grey-800 text-white rounded w-full focus:outline-none focus:border-grey-600 transition-colors"
                            />
                            <button className="px-4 py-3 bg-white text-black font-semibold rounded hover:bg-grey-200 transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-grey-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-grey-500 text-xs">
                        © 2024 Monochrome Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Instagram size={20} className="text-grey-400 hover:text-white transition-colors cursor-pointer" />
                        <Twitter size={20} className="text-grey-400 hover:text-white transition-colors cursor-pointer" />
                        <Facebook size={20} className="text-grey-400 hover:text-white transition-colors cursor-pointer" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
