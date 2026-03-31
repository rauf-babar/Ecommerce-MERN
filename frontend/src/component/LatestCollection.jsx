import React, { useState, useEffect } from "react";
import Card from "./Card";

function LatestCollection({ products = [] }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`w-full transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      {/* Title Section */}
      <div className="text-center mb-12 px-4">
        <div className="inline-flex gap-2 items-center text-center mb-6 lg:mt-15 md:mt-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="text-blue-100">LATEST</span>
            <span className="text-cyan-400 ml-2">COLLECTIONS</span>
          </h2>
        </div>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-4"></div>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Step into Style - New Collection dropping this Season
        </p>
      </div>

      {/* Products Grid */}
      <div className="w-full px-4">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 justify-items-center max-w-7xl mx-auto">
            {products.map((item, index) => (
              <div
                key={item._id || index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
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
            <p>No products available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LatestCollection;
