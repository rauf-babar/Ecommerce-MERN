import React, { useContext, useEffect, useState } from "react";
import { shopDataContext } from "../context/ShopContext";
import Card from "./Card";

function RelatedProduct({ category, subCategory, currentProductId }) {
  let { products } = useContext(shopDataContext);
  let [related, setRelated] = useState([]);
  let [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = products.slice();
      productsCopy = productsCopy.filter((item) => category === item.category);
      productsCopy = productsCopy.filter(
        (item) => subCategory === item.subCategory
      );
      productsCopy = productsCopy.filter(
        (item) => item._id !== currentProductId
      );
      setRelated(productsCopy.slice(0, 4));
    }
    
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, [products, category, subCategory, currentProductId]);

  if (related.length === 0) {
    return null; // Only render if there are related products
  }

  return (
    <div className="w-full space-y-8">
      {/* Section Header */}
      <div className={`text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Related <span className="text-white">Products</span>
          </h2>
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-500"></div>
        </div>
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mx-auto mb-4"></div>
        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
          Discover more products you might love from the same collection
        </p>
      </div>

      {/* Products Grid */}
      <div className={`transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {related.map((item, index) => (
            <div
              key={item._id}
              className={`transition-all duration-500 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100 + 400}ms` }}
            >
              <Card
                id={item._id}
                name={item.name}
                price={item.price}
                image={item.image1}
              />
            </div>
          ))}
        </div>
      </div>

      {/* View More Button */}
      {related.length >= 4 && (
        <div className={`text-center transition-all duration-1000 ease-out delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 hover:from-cyan-600/30 hover:to-blue-600/30 border border-cyan-400/50 text-cyan-400 hover:text-cyan-300 font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
            View More Similar Products
          </button>
        </div>
      )}

      {/* Decorative Elements */}
      <div className="relative">
        <div className="absolute -top-20 left-1/4 w-32 h-32 bg-cyan-400/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute -bottom-20 right-1/4 w-24 h-24 bg-blue-400/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>
    </div>
  );
}

export default RelatedProduct;

