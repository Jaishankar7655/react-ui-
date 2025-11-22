import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/hero.png"
                    alt="Hero Background"
                    className="w-full h-full object-cover filter grayscale brightness-75"
                />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10 text-center text-white">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6 tracking-tight">
                    ESSENTIAL.<br />TIMELESS.<br />YOURS.
                </h1>
                <p className="text-base md:text-xl text-grey-200 max-w-xl mx-auto mb-10">
                    Elevate your everyday wardrobe with our premium collection of monochrome essentials.
                </p>
                <button className="btn bg-white text-black hover:bg-grey-100 px-10 py-4 text-lg">
                    Shop Collection <ArrowRight size={20} className="ml-2" />
                </button>
            </div>
        </section>
    );
};

export default Hero;
