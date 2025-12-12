import React from 'react';
import hero from '../assets/hero.jpg';

export const Hero = () => {
  return (
    <section
      id="home"
      className="scroll-mt-20 py-20"
      style={{
        background: 'linear-gradient(to right, #D9A6C9, #EEC9A2, #FFF8F0)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="text-center lg:text-left max-w-xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#3E2138] leading-tight mb-6">
            Experience the Elegance of <span className="text-[#D9A6C9]">Flor de Reina</span>
          </h1>
          <p className="text-[#61684d] text-lg sm:text-xl mb-8">
            Discover our exclusive collection of luxurious perfumes crafted for every moment. 
            Immerse yourself in enchanting floral notes and golden elegance that captivate the senses.
          </p>
          
          {/* Call to Action Buttons */}
          <div className="flex justify-center lg:justify-start gap-5">
            <a
              href="/products"
              className="px-6 py-3 bg-gradient-to-r from-[#D9A6C9] to-[#9B5F8D] text-white font-semibold rounded-full shadow-lg hover:from-[#9B5F8D] hover:to-[#EEC9A2] transition"
            >
              Shop Now
            </a>
            <a
              href="/offers"
              className="px-6 py-3 border-2 border-[#EEC9A2] text-[#3E2138] font-semibold rounded-full shadow-lg hover:bg-[#EEC9A2]/30 transition"
            >
              View Offers
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={hero}
            alt="Luxurious Perfume"
            className="w-3/4 lg:w-full max-w-md mx-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;