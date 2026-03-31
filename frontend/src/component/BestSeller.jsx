import React, { useState, useEffect } from "react";
import Card from "./Card";

function BestSeller({ products = [] }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  // Determine grid layout based on product count for larger cards, max 3 per row
  const getGridCols = (count) => {
    if (count <= 1) return "grid-cols-1";
    if (count <= 2) return "grid-cols-1 sm:grid-cols-2";
    return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  };

  return (
    <div className={`w-full transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      {/* Title Section */}
      <div className="text-center mb-12 px-4">
        <div className="inline-flex gap-2 items-center text-center mb-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="text-blue-100">BEST</span>
            <span className="text-cyan-400 ml-2">SELLERS</span>
          </h2>
        </div>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-4"></div>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Tried, Tested, Loved - discover our all time best sellers
        </p>
      </div>

      {/* Products Grid */}
      <div className="w-full px-4">
        {products.length > 0 ? (
          <div className={`grid ${getGridCols(products.length)} gap-8 sm:gap-10 justify-items-center max-w-7xl mx-auto`}>
            {products.map((item, index) => (
              <div
                key={item._id || index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <Card
                  name={item.name}
                  image={item.image1}
                  id={item._id}
                  price={item.price}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center h-64 text-gray-400 text-lg">
            <p>No best sellers available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BestSeller;