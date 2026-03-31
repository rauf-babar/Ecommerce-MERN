import React, { useState, useEffect, useRef } from "react";
import { FaCircle, FaChevronLeft, FaChevronRight } from "react-icons/fa";

function Hero({ heroData, heroCount, setHeroCount }) {
  const [isVisible, setIsVisible] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const startAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setHeroCount((prev) => (prev + 1) % 4);
    }, 5000);
  };

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(intervalRef.current);
  }, [setHeroCount]);

  const handleDotClick = (index) => {
    setHeroCount(index);
    startAutoSlide();
  };

  const handlePrevious = () => {
    setHeroCount((prev) => (prev - 1 + 4) % 4);
    startAutoSlide();
  };

  const handleNext = () => {
    setHeroCount((prev) => (prev + 1) % 4);
    startAutoSlide();
  };

  return (
    <div className="w-full md:w-1/2 min-w-[320px] h-auto md:h-full relative flex items-center justify-center p-4 lg:p-8">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-400/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-teal-400/5 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>

      <div
        className={`relative w-full max-w-2xl h-auto min-h-[400px] lg:min-h-[600px]
        bg-gradient-to-l from-[#0c2025] to-[#141414]
        border border-gray-700/30 backdrop-blur-xl rounded-3xl p-8 lg:p-10 
        shadow-2xl shadow-black/40 transition-all duration-1000 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent rounded-t-3xl"></div>
        <div className="absolute -top-px left-1/2 transform -translate-x-1/2 w-20 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

        <button
          onClick={handlePrevious}
          className="absolute -left-2 lg:-left-6 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-gray-800/40 hover:bg-gray-700/60 border border-gray-600/30 rounded-full flex items-center justify-center transition-all duration-300 group z-10 cursor-pointer"
        >
          <FaChevronLeft className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors duration-300" />
        </button>

        <button
          onClick={handleNext}
          className="absolute -right-2 lg:-right-6 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-gray-800/40 hover:bg-gray-700/60 border border-gray-600/30 rounded-full flex items-center justify-center transition-all duration-300 group z-10 cursor-pointer"
        >
          <FaChevronRight className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors duration-300" />
        </button>

        <div className="flex flex-col justify-between h-full min-h-[300px] lg:min-h-[500px]">
          <div className="flex-1 flex items-center justify-center py-4 sm:py-8">
            <div className="text-center space-y-4 sm:space-y-6 w-full px-2 sm:px-4">
              <h1 className={`text-3xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl 
                font-extrabold tracking-tight leading-tight transition-all duration-700 ease-out
                bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: '200ms' }}
              >
                {heroData?.text1 || "Welcome to Our Platform"}
              </h1>

              <p className={`text-base sm:text-base md:text-lg lg:text-xl 
                font-medium leading-relaxed tracking-wide max-w-2xl mx-auto
                transition-all duration-700 ease-out
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: '400ms' }}
              >
                {heroData?.text2 || "Discover amazing features and possibilities"}
              </p>

              <p className={`text-xs sm:text-sm md:text-lg 
                italic leading-relaxed tracking-wide max-w-xl mx-auto
                transition-all duration-700 ease-out
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: '600ms' }}
              >
                {heroData?.text3 || "Experience the future of digital innovation"}
              </p>
            </div>
          </div>

          <div className={`flex justify-center items-center space-x-3 sm:space-x-4 py-4 sm:py-6
            transition-all duration-700 ease-out
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '800ms' }}
          >
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                onClick={() => handleDotClick(i)}
                className={`relative group transition-all duration-300 ease-out
                  ${heroCount === i ? 'scale-110' : 'hover:scale-105'}`}
              >
                <FaCircle
                  className={`w-2 h-2 sm:w-3 sm:h-3 transition-all duration-300 ease-out cursor-pointer
                    ${heroCount === i 
                      ? 'text-orange-400 drop-shadow-lg' 
                      : 'text-gray-500 hover:text-gray-300'
                    }`}
                />
                {heroCount === i && (
                  <div className="absolute inset-0 w-2 h-2 sm:w-3 sm:h-3 border-2 border-orange-400/50 rounded-full animate-ping"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;


