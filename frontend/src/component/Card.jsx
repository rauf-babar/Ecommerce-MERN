import React from 'react';
import { useNavigate } from 'react-router-dom';

function Card({ name, image, id, price }) {
  let navigate = useNavigate()
  return (
    <div className="relative w-full sm:w-72 md:w-80 lg:w-80 xl:w-96 h-auto min-h-[400px] flex flex-col bg-gray-900/70 border border-gray-700/50 backdrop-blur-md rounded-xl shadow-lg shadow-black/30 transition-all duration-300 group animate-fade-in overflow-hidden" onClick={() => navigate(`/productdetail/${id}`)}>
      {/* Product Image - prominent at the top */}
      <div className="relative w-full h-64 sm:h-72 flex items-center justify-center overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-75"
        />
        {/* Subtle gradient overlay on image for visual depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
      </div>

      {/* Product Details - below the image */}
      <div className="flex-1 lg:p-6 p-8 flex flex-col justify-between items-center text-center relative z-10">
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">
          {name}
        </h3>
        
        <div className="relative w-full overflow-visible">
          <p className="text-cyan-400 text-2xl sm:text-3xl font-extrabold transition-transform duration-300 transform group-hover:-translate-x-full group-hover:opacity-0">
            Rs {price}
          </p>
          {/* View Details Button - appears on hover */}
          <button className="absolute top-0 left-0 w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold transition-all duration-300 shadow-md shadow-blue-500/30 opacity-0 group-hover:opacity-100 transform translate-x-full group-hover:translate-x-0 cursor-pointer">
            View Details
          </button>
        </div>
      </div>

      {/* Subtle border on hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-500/50 rounded-xl transition-all duration-300 pointer-events-none"></div>
    </div>
  );
}

export default Card;