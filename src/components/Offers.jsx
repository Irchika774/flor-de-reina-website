import React from 'react';
import { FiPercent, FiClock } from 'react-icons/fi';

function Offers() {
  const currentOffers = [
    {
      id: 1,
      title: "Summer Sale",
      description: "Get up to 50% off on selected items.",
      validTill: "2024-08-31",
      code: "SUMMER30",
      bgColor: "bg-amber-100",
      textColor: "text-amber-800",
    },
    {
      id: 2,
      title: "Free Perfume Offer",
      description: "Buy 1 Get 1 Free on premium selections.",
      validTill: "2024-09-10",
      code: "FREEGIFT",
      bgColor: "bg-amber-100",
      textColor: "text-amber-800",
    },
    {
      id: 3,
      title: "Luxury Sale",
      description: "Save 40% on Luxury Fragrance Editions.",
      validTill: "2024-10-05",
      code: "LUX40",
      bgColor: "bg-amber-100",
      textColor: "text-amber-800",
    },
  ];

  return (
    <section id="offers" className="container scroll-mt-20 mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold text-center mb-3 text-amber-900 tracking-wide">
        Special Offers
      </h2>
      <p className="text-center text-gray-700 mb-12">
        Take advantage of these limited-time fragrance deals
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {currentOffers.map((offer) => (
          <div
            key={offer.id}
            className={`relative p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-amber-300 bg-gradient-to-b from-white to-amber-50`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-2xl font-semibold ${offer.textColor}`}>{offer.title}</h3>
              <span className="bg-white rounded-full p-3 shadow-md border border-amber-300">
                <FiPercent className={`${offer.textColor} text-2xl`} />
              </span>
            </div>

            <p className="text-gray-700 mb-4">{offer.description}</p>

            <div className="flex items-center text-gray-600 mb-4">
              <FiClock className="mr-2" />
              <span>Ends on {offer.validTill}</span>
            </div>

            <div className="bg-white border border-amber-300 rounded-xl p-4 mb-4">
              <p className="text-sm text-gray-500 mb-1">Use Code</p>
              <p className="font-mono font-bold text-lg text-amber-900">{offer.code}</p>
            </div>

            <button
              className={`w-full py-3 rounded-xl text-lg font-semibold border border-amber-800 text-amber-900 hover:bg-amber-900 hover:text-white transition`}
            >
              Claim Offer
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Offers;