import React, { useState, useEffect, useMemo } from "react";
import {
  FiHeart,
  FiChevronLeft,
  FiChevronRight,
  FiShoppingCart,
  FiStar,
} from "react-icons/fi";

// Import images directly
import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";
import product5 from "../assets/product5.jpg";
import product6 from "../assets/product6.jpg";
import product7 from "../assets/product7.jpg";
import product8 from "../assets/product8.jpg";

const Product = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [productPerPage, setProductPerPage] = useState(4);

  // Use imported images directly in the array
  const products = [
    { id: 101, name: "Eternal Bloom", price: 4200, rating: 4.8, image: product1, discount: 20 },
    { id: 102, name: "Desert Mirage", price: 3850, rating: 4.7, image: product2, discount: 0 },
    { id: 103, name: "Midnight Orchid", price: 4500, rating: 4.9, image: product3, discount: 20 },
    { id: 104, name: "Golden Saffron", price: 3990, rating: 4.6, image: product4, discount: 10 },
    { id: 105, name: "Velvet Petals", price: 4100, rating: 4.8, image: product5, discount: 10 },
    { id: 106, name: "Oud Mystique", price: 4800, rating: 5.0, image: product6, discount: 0 },
    { id: 107, name: "Serene Wood", price: 3500, rating: 4.7, image: product7, discount: 20 },
    { id: 108, name: "Crystal Musk", price: 4050, rating: 4.9, image: product8, discount: 20 },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setProductPerPage(1);
      else if (window.innerWidth < 768) setProductPerPage(2);
      else if (window.innerWidth < 1024) setProductPerPage(3);
      else setProductPerPage(4);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalSlides = Math.ceil(products.length / productPerPage);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));

  const visibleProducts = useMemo(() => {
    return products.slice(
      currentSlide * productPerPage,
      currentSlide * productPerPage + productPerPage
    );
  }, [currentSlide, productPerPage]);

  return (
    <section id="products" className="py-16 scroll-mt-20 bg-[#F8F5EF]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-extrabold text-[#5A4633] tracking-wide">
            Featured Collections
          </h2>
          <div className="space-x-3">
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="p-3 bg-white shadow-lg rounded-full border border-[#D4A759] hover:bg-[#FAF3DD] text-[#B68A2C] transition"
            >
              <FiChevronLeft size={22} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="p-3 bg-white shadow-lg rounded-full border border-[#D4A759] hover:bg-[#FAF3DD] text-[#B68A2C] transition"
            >
              <FiChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md border border-[#E6D8B1] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition relative"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={product.image}
                  alt={`Perfume - ${product.name}`}
                  className="w-full h-64 object-cover"
                />

                {product.discount > 0 && (
                  <span className="absolute top-3 right-3 bg-[#C19A40] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {product.discount}% OFF
                  </span>
                )}

                <button
                  aria-label="Add to Wishlist"
                  className="absolute top-3 left-3 p-2 bg-white/90 backdrop-blur rounded-full border border-[#EEDFA8] text-[#7A5C3A] hover:bg-[#FFF4D6] shadow"
                >
                  <FiHeart size={18} />
                </button>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="flex items-center mb-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      size={16}
                      className={
                        i < Math.round(product.rating)
                          ? "text-[#E3B23C]"
                          : "text-gray-300"
                      }
                    />
                  ))}
                  <span className="text-sm text-gray-500 ml-2">
                    ({product.rating})
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#4C3B2A] mb-2">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="mt-auto mb-4">
                  {product.discount > 0 ? (
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-[#B68A2C]">
                        LKR {(product.price * (1 - product.discount / 100)).toFixed(2)}
                      </span>
                      <span className="text-sm line-through text-gray-500">
                        LKR {product.price.toFixed(2)}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xl font-bold text-[#B68A2C]">
                      LKR {product.price.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Button */}
                <button className="w-full bg-[#B68A2C] text-white py-2 rounded-lg hover:bg-[#CDAA45] transition flex items-center justify-center gap-2 shadow-md">
                  <FiShoppingCart size={18} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-3 h-3 rounded-full transition ${
                currentSlide === i ? "bg-[#B68A2C]" : "bg-gray-300"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;