import React from 'react';
import product9 from '../assets/product9.jpg';
import product10 from '../assets/product10.jpg';
import product11 from '../assets/product11.jpg';
import product12 from '../assets/product12.jpg';
import product13 from '../assets/product13.jpg';
import product14 from '../assets/product14.jpg';

const categories = [
  { img: product9, alt: "Men's Perfumes", title: "Men's Collection", description: "Bold, timeless scents crafted for confidence." },
  { img: product10, alt: "Women's Perfumes", title: "Women's Collection", description: "Elegant fragrances designed for beauty and grace." },
  { img: product11, alt: "Luxury Perfumes", title: "Luxury Editions", description: "Premium blends for a truly royal experience." },
  { img: product12, alt: "Unisex Perfumes", title: "Unisex Editions", description: "Modern fragrances meant for everyone." },
  { img: product13, alt: "Arabic Oud", title: "Arabic Oud", description: "Deep, rich oud scents inspired by Arabian luxury." },
  { img: product14, alt: "Gift Sets", title: "Gift Packages", description: "Perfect gift boxes curated for every occasion." },
];

const Categories = () => {
  return (
    <section id="categories" className="py-20 scroll-mt-20 bg-gradient-to-b from-yellow-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-amber-900 mb-3 tracking-wide drop-shadow">
            Explore Our Fragrance Collections
          </h2>
          <p className="text-lg text-gray-800 max-w-2xl mx-auto">
            Discover our premium fragrance categories crafted with elegance, luxury, and captivating aromas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((category, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-amber-200"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={category.img}
                  alt={category.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-2xl font-semibold text-white mb-2 drop-shadow-md">
                  {category.title}
                </h3>
                <p className="text-white opacity-90 text-sm max-w-xs drop-shadow-md">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
